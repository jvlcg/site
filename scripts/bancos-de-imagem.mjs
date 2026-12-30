/**
 * Bancos de onde pode sair foto para o blog, e o endereço de cada um.
 *
 * Entram aqui só os de uso livre, comercial inclusive, que foram conferidos.
 * Unsplash, Pexels, Pixabay e parecidos ficaram de fora: recusam consulta
 * automática. Acrescentar um banco é ler a licença dele antes.
 */
export const BANCOS = {
  Nappy: "nappy.co",
  Pixnio: "pixnio.com",
  "Negative Space": "negativespace.co",
  CDC: "cdc.gov",
};

export function urlDoBanco(banco, url) {
  const host = URL.canParse(url ?? "") ? new URL(url) : null;
  return host?.protocol === "https:" && (host.hostname === BANCOS[banco] || host.hostname.endsWith(`.${BANCOS[banco]}`));
}
