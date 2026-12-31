/**
 * O que da conversa vai para a inteligência artificial.
 *
 * O navegador já corta antes de enviar, e o servidor corta de novo, porque o
 * que chega de fora não é confiável. Sem o corte do lado de cá, uma conversa
 * comprida passava do tamanho aceito e o assistente respondia "Não consegui
 * entender a mensagem" até a pessoa recarregar a página.
 */

export type Mensagem = { role: "user" | "assistant"; content: string };

const MENSAGENS = 12;
const LETRAS = 800;

/** Em bytes. Com folga: letra acentuada ocupa dois. */
export const CORPO_DO_CHAT = 24_000;

export function recortar(conversa: Mensagem[]): Mensagem[] {
  const fim = conversa
    .slice(-MENSAGENS)
    .map(({ role, content }) => ({ role, content: content.slice(0, LETRAS) }));
  /*
    A conversa precisa começar por quem pergunta: a IA recusa a que começa pela
    resposta. Era o que acontecia da sétima pergunta em diante, quando o corte
    caía no meio de um par.
  */
  const primeira = fim.findIndex((m) => m.role === "user");
  return primeira < 0 ? [] : fim.slice(primeira);
}
