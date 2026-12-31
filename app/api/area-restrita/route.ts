import {
  CABECALHOS_API,
  corpoLimitado,
  excedeuLimite,
  identifica,
  mesmaOrigem,
} from "@/lib/api-guard";
import {
  COOKIE,
  areaConfigurada,
  bilheteValido,
  cookieDeSessao,
  criarBilhete,
  lerCookie,
  senhaConfere,
} from "@/lib/area-restrita";
import { sessaoConfigurada } from "@/lib/aluno";
import { avisosConfigurados, cancelarEmail } from "@/lib/avisos-email";
import { apagarFicha, cadastroConfigurado, lerFichas } from "@/lib/cadastro";
import { apagarConta } from "@/lib/pontos";
import { bancoResponde, nomeDaVariavelEncontrada, redisConfigurado } from "@/lib/redis";

/**
 * Área restrita: entrar, listar as fichas e apagar uma ficha.
 *
 * O limite de tentativas de senha é o mais apertado do site — 5 por hora. Senha
 * única é um alvo óbvio para força bruta, e é aqui que estão os dados mais
 * sensíveis que o site guarda.
 */

const LIMITE_LOGIN_HORA = 5;

const responde = (corpo: unknown, status = 200, cookie?: string) =>
  Response.json(corpo, {
    status,
    headers: cookie ? { ...CABECALHOS_API, "Set-Cookie": cookie } : CABECALHOS_API,
  });

const naoEncontrado = () => new Response("Not Found", { status: 404, headers: CABECALHOS_API });

function autenticado(req: Request): boolean {
  return areaConfigurada() && bilheteValido(lerCookie(req, COOKIE));
}

/** Entrar (senha) ou sair (`{ sair: true }`). */
export async function POST(req: Request) {
  if (!mesmaOrigem(req)) return naoEncontrado();
  if (!areaConfigurada()) return responde({ erro: "A área restrita ainda não foi configurada." }, 503);

  const corpo = (await corpoLimitado(req, 1_000)) as { senha?: unknown; sair?: unknown } | null;

  if (corpo?.sair === true) return responde({ dentro: false }, 200, cookieDeSessao(null));

  const quem = identifica(req);
  if (excedeuLimite(`area:${quem}`, LIMITE_LOGIN_HORA, 60 * 60_000)) {
    return responde({ erro: "Muitas tentativas. Tente de novo daqui a uma hora." }, 429);
  }

  if (typeof corpo?.senha !== "string" || !senhaConfere(corpo.senha)) {
    return responde({ erro: "Senha incorreta." }, 401);
  }

  return responde({ dentro: true }, 200, cookieDeSessao(criarBilhete()));
}

/**
 * Lista as fichas já decifradas, com um diagnóstico da configuração.
 *
 * O diagnóstico existe porque "cadastro indisponível" não diz **qual** peça
 * falta — e falta de chave, banco ausente e banco instalado com outro nome
 * pedem ações completamente diferentes. Fica atrás da senha de propósito: são
 * informações sobre a infraestrutura, e mesmo assim só nomes de variáveis,
 * nunca valores.
 */
export async function GET(req: Request) {
  if (!mesmaOrigem(req)) return naoEncontrado();
  if (!autenticado(req)) return responde({ erro: "nao autorizado" }, 401);

  return responde({
    fichas: await lerFichas(),
    config: {
      chaveDeCriptografia: cadastroConfigurado(),
      bancoConfigurado: redisConfigurado(),
      bancoResponde: await bancoResponde(),
      variavelEncontrada: nomeDaVariavelEncontrada(),
      /**
       * Só se a chave existe — nunca o valor, como todo o resto deste bloco.
       *
       * Sem ela, o botão de entrar dos cursos aceita o clique e não acontece
       * nada: o servidor não consegue assinar o cookie de sessão. É uma falha
       * silenciosa do ponto de vista de quem tenta entrar, então precisa ser
       * visível do lado de cá.
       */
      sessaoDeAluno: sessaoConfigurada(),
      /** Sem `AVISOS_CHAVE`, o cadastro nem oferece receber os avisos. */
      avisosPorEmail: avisosConfigurados(),
      versao: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
    },
  });
}

/**
 * Apaga uma ficha e o que o cadastro criou fora dela: a conta de pontos e a
 * inscrição nos avisos. Atende ao direito de exclusão previsto na LGPD.
 *
 * Quando há duas fichas com o mesmo e-mail, os dois últimos ficam até sair a
 * última: são da pessoa, não da ficha.
 *
 * A ficha sai por último. Se algo falhar antes, ela continua na lista e apagar
 * de novo termina o serviço; na ordem inversa, o resto ficaria sem dono.
 */
export async function DELETE(req: Request) {
  if (!mesmaOrigem(req)) return naoEncontrado();
  if (!autenticado(req)) return responde({ erro: "nao autorizado" }, 401);

  const corpo = (await corpoLimitado(req, 1_000)) as { id?: unknown } | null;
  if (typeof corpo?.id !== "string" || !corpo.id) return responde({ erro: "id ausente" }, 400);

  const fichas = await lerFichas();
  const ficha = fichas.find((f) => f.id === corpo.id);
  const temOutra = fichas.some((f) => f.id !== corpo.id && f.email === ficha?.email);

  const apagou =
    ficha &&
    (temOutra || ((await cancelarEmail(ficha.email)) && (await apagarConta(ficha.email)))) &&
    (await apagarFicha(ficha.id));
  return apagou
    ? responde({ apagada: true })
    : responde({ erro: "nao foi possivel apagar" }, 503);
}
