import crypto from "node:crypto";
import type { Ficha } from "./cadastro-regras";
import { comandoRedis, paresDeHash, redisConfigurado } from "./redis";

/**
 * Cadastro de pacientes — criptografia e armazenamento.
 *
 * Aqui trafega o dado mais sensível do site inteiro: nome completo, CPF, data
 * de nascimento, telefone e e-mail. Duas defesas, e as duas importam:
 *
 * 1. **Nada é gravado em texto claro.** Cada ficha é cifrada com AES-256-GCM
 *    antes de sair daqui. Quem abrir o banco de dados — inclusive o próprio
 *    provedor — vê blocos ilegíveis. A chave mora só nas variáveis de
 *    ambiente, e sem ela nem o site consegue ler o que gravou.
 * 2. **GCM não só embaralha, autentica.** Se alguém alterar um byte do
 *    registro, a decifragem falha em vez de devolver dado adulterado.
 *
 * Só a data de criação fica fora da cifra, porque é o que permite ordenar a
 * lista sem ter de decifrar tudo — e ela não diz nada sobre ninguém.
 */

const CHAVE_REDIS = "cadastros";

export type FichaGravada = Ficha & { id: string; criadoEm: string };

/** A validação mora em `lib/cadastro-regras.ts`, que o formulário também usa. */
export { validarFicha } from "./cadastro-regras";

// -------------------------------------------------------------- criptografia

function chave(): Buffer | null {
  const bruta = process.env.CADASTRO_CHAVE;
  if (!bruta) return null;
  // aceita hex (64 caracteres) ou base64; qualquer outro formato vira hash,
  // para uma chave curta demais não virar uma chave fraca em silêncio
  if (/^[0-9a-f]{64}$/i.test(bruta)) return Buffer.from(bruta, "hex");
  const b64 = Buffer.from(bruta, "base64");
  if (b64.length === 32) return b64;
  return crypto.createHash("sha256").update(bruta).digest();
}

export const cadastroConfigurado = () => chave() !== null;

export function cifrar(dados: unknown): string | null {
  const k = chave();
  if (!k) return null;
  const iv = crypto.randomBytes(12);
  const cifra = crypto.createCipheriv("aes-256-gcm", k, iv);
  const corpo = Buffer.concat([cifra.update(JSON.stringify(dados), "utf8"), cifra.final()]);
  return [iv.toString("base64"), cifra.getAuthTag().toString("base64"), corpo.toString("base64")].join(".");
}

export function decifrar<T>(pacote: string): T | null {
  const k = chave();
  if (!k) return null;
  try {
    const [iv, tag, corpo] = pacote.split(".");
    const decifra = crypto.createDecipheriv("aes-256-gcm", k, Buffer.from(iv, "base64"));
    decifra.setAuthTag(Buffer.from(tag, "base64"));
    const texto = Buffer.concat([
      decifra.update(Buffer.from(corpo, "base64")),
      decifra.final(),
    ]).toString("utf8");
    return JSON.parse(texto) as T;
  } catch {
    // chave errada ou registro adulterado — em nenhum dos casos devolvemos algo
    return null;
  }
}

// ------------------------------------------------------------ armazenamento

export const armazenamentoConfigurado = redisConfigurado;

/** Grava a ficha cifrada. O campo é a data seguida de um sufixo aleatório: ordena sozinho e não colide. */
export async function gravarFicha(ficha: Ficha): Promise<boolean> {
  const criadoEm = new Date().toISOString();
  const id = `${criadoEm}#${crypto.randomBytes(4).toString("hex")}`;
  const pacote = cifrar({ ...ficha, criadoEm });
  if (!pacote) return false;
  return (await comandoRedis("HSET", CHAVE_REDIS, id, pacote)) !== null;
}

/** Todas as fichas, decifradas e da mais recente para a mais antiga. */
export async function lerFichas(): Promise<FichaGravada[]> {
  const bruto = await comandoRedis<Record<string, string> | string[]>("HGETALL", CHAVE_REDIS);
  if (!bruto) return [];

  const pares = paresDeHash(bruto);

  const fichas: FichaGravada[] = [];
  for (const [id, pacote] of pares) {
    const ficha = decifrar<Ficha & { criadoEm: string }>(pacote);
    if (ficha) fichas.push({ ...ficha, id });
  }
  return fichas.sort((a, b) => b.criadoEm.localeCompare(a.criadoEm));
}

export async function apagarFicha(id: string): Promise<boolean> {
  return (await comandoRedis("HDEL", CHAVE_REDIS, id)) !== null;
}

export async function contarFichas(): Promise<number> {
  return (await comandoRedis<number>("HLEN", CHAVE_REDIS)) ?? 0;
}
