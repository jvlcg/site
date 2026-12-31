/**
 * Tira do Tab e do leitor de tela o que ficou atrás de um painel de tela cheia:
 * o menu, ou o assistente no celular. Sem isto, depois do último botão do
 * painel o foco continuava na página coberta, onde ninguém o vê. O atalho
 * "Pular para o conteúdo" sai junto, porque leva para lá.
 *
 * Devolve a função que liga tudo de volta.
 */
export function desligarAtras(seletor: string): () => void {
  const alvos = [...document.querySelectorAll<HTMLElement>(`.pular-conteudo, ${seletor}`)];
  for (const alvo of alvos) alvo.inert = true;
  return () => {
    for (const alvo of alvos) alvo.inert = false;
  };
}
