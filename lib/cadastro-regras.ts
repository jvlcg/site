/**
 * As regras do cadastro de pacientes, sem nada de servidor.
 *
 * Moram fora de `lib/cadastro.ts` porque aquele arquivo cifra as fichas com
 * `node:crypto`, que não existe no navegador. Aqui o formulário confere os
 * campos com as mesmas regras e as mesmas frases do servidor. A conferência
 * que vale continua sendo a de lá: qualquer coisa checada só no navegador pode
 * ser contornada por quem quiser.
 */

export type Ficha = {
  nome: string;
  email: string;
  telefone: string;
  cpf: string;
  nascimento: string;
  cidade: string;
  origem: string;
  /** Observação livre, opcional. */
  observacao?: string;
  /**
   * O e-mail foi confirmado pelo Google, e não só digitado.
   *
   * Só fica `true` quando o servidor verificou a assinatura do token de
   * identidade **e** o endereço bate com o que veio no formulário. Ausente
   * significa "não sabemos", nunca "é falso": todo cadastro anterior a este
   * campo, e todo cadastro preenchido à mão, chega sem ele.
   */
  emailVerificado?: boolean;
};

const soDigitos = (s: string) => s.replace(/\D/g, "");

/**
 * Os dígitos do telefone, sem o zero da operadora e sem o 55 do Brasil. O
 * preenchimento automático do celular manda "+55 62 9…", e o corte em onze
 * dígitos transformava isso num número errado sem avisar ninguém.
 *
 * O 55 só sai quando sobram dez ou onze dígitos: ele também é o DDD de Santa
 * Maria.
 */
export const digitosDoTelefone = (telefone: string) =>
  soDigitos(telefone)
    .replace(/^0+/, "")
    .replace(/^55(?=\d{10,11}$)/, "");

/**
 * Confere os dois dígitos verificadores do CPF.
 *
 * Não prova que o CPF existe — prova que não é um número digitado errado, que é
 * o erro que realmente acontece num formulário.
 */
export function cpfValido(entrada: string): boolean {
  const cpf = soDigitos(entrada);
  if (cpf.length !== 11) return false;
  // 111.111.111-11 e afins passam na conta, mas nunca são CPF de verdade
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  for (const [ate, posicao] of [
    [9, 10],
    [10, 11],
  ] as const) {
    let soma = 0;
    for (let i = 0; i < ate; i++) soma += Number(cpf[i]) * (posicao - i);
    const resto = (soma * 10) % 11 % 10;
    if (resto !== Number(cpf[ate])) return false;
  }
  return true;
}

const emailValido = (e: string) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e.trim());

/** Aceita fixo (10) e celular (11), com ou sem máscara. */
const telefoneValido = (t: string) => [10, 11].includes(digitosDoTelefone(t).length);

/** O que há de errado com a data de nascimento, ou nada. */
function erroNoNascimento(data: string | null): string | undefined {
  const d = data && /^\d{4}-\d{2}-\d{2}$/.test(data) ? new Date(data + "T12:00:00") : null;
  const anos = d ? (Date.now() - d.getTime()) / (365.25 * 24 * 3600 * 1000) : NaN;
  if (!(anos >= 0 && anos <= 110)) return "Data de nascimento inválida.";
  if (anos < 14) return "O consultório atende a partir dos 14 anos.";
}

const texto = (v: unknown, min: number, max: number): string | null => {
  if (typeof v !== "string") return null;
  const limpo = v.trim().replace(/\s+/g, " ");
  return limpo.length >= min && limpo.length <= max ? limpo : null;
};

/**
 * Valida a ficha inteira e devolve os erros por campo, para o formulário poder
 * apontar exatamente o que corrigir. Na ordem em que os campos aparecem.
 */
export function validarFicha(dados: unknown): { ficha: Ficha } | { erros: Record<string, string> } {
  const erros: Record<string, string> = {};
  const d = (dados ?? {}) as Record<string, unknown>;

  const nome = texto(d.nome, 5, 120);
  if (!nome || !nome.includes(" ")) erros.nome = "Informe o nome completo.";

  const email = texto(d.email, 5, 160);
  if (!email || !emailValido(email)) erros.email = "E-mail inválido.";

  const telefone = texto(d.telefone, 8, 30);
  if (!telefone || !telefoneValido(telefone)) erros.telefone = "Informe o telefone com DDD.";

  const cpf = texto(d.cpf, 11, 20);
  if (!cpf || !cpfValido(cpf)) erros.cpf = "CPF inválido.";

  const nascimento = texto(d.nascimento, 10, 10);
  const naData = erroNoNascimento(nascimento);
  if (naData) erros.nascimento = naData;

  const cidade = texto(d.cidade, 2, 80);
  if (!cidade) erros.cidade = "Informe sua cidade.";

  const origem = texto(d.origem, 2, 120);
  if (!origem) erros.origem = "Escolha uma opção.";

  const observacao = d.observacao === undefined || d.observacao === "" ? undefined : texto(d.observacao, 0, 500);
  if (observacao === null) erros.observacao = "Mensagem muito longa.";

  if (d.consentimento !== true) erros.consentimento = "É preciso concordar para enviar.";

  if (Object.keys(erros).length > 0) return { erros };

  return {
    ficha: {
      nome: nome!,
      email: email!.toLowerCase(),
      telefone: digitosDoTelefone(telefone!),
      cpf: soDigitos(cpf!),
      nascimento: nascimento!,
      cidade: cidade!,
      origem: origem!,
      ...(observacao ? { observacao } : {}),
    },
  };
}
