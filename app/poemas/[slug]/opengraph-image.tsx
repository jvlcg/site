import { cartaoDePagina, TAMANHO_OG, TIPO_OG } from "@/lib/og";
import { getPoema, POEMAS_COM_ANALISE } from "@/content/poemas";

/** O título e o primeiro verso. */
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;
export const dynamicParams = false;

export function generateStaticParams() {
  return POEMAS_COM_ANALISE.map((p) => ({ slug: p.slug }));
}

export default async function Og({ params }: { params: Promise<{ slug: string }> }) {
  const poema = getPoema((await params).slug);
  return cartaoDePagina({
    titulo: poema?.titulo ?? "Poemas",
    linha: poema?.texto.trim().split("\n")[0].trim(),
    rubrica: "Poema",
  });
}
