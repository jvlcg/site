import { cartaoDeFoto, TAMANHO_OG, TIPO_OG } from "@/lib/og";
import { getAllArticles } from "@/lib/articles";
import { capaDe } from "@/lib/capas";

/**
 * A imagem de cada artigo no WhatsApp: a foto de capa inteira, com o crédito.
 *
 * Gerada no build a partir da mesma capa que aparece no blog, então todo
 * artigo novo já nasce com a sua. Endereço fora da lista é artigo que não
 * existe, e responde 404.
 */
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export default async function Og({ params }: { params: Promise<{ slug: string }> }) {
  return cartaoDeFoto(capaDe((await params).slug));
}
