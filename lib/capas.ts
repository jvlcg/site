import registro from "@/content/capas.json";

/**
 * A foto de cada artigo do blog.
 *
 * O arquivo fica em `public/images/artigos/<slug>.webp`, e a origem, em
 * `content/capas.json`. O crédito não é cortesia: a Resolução CFM 2.336/2023
 * (art. 14, II, "h") manda citar a origem de toda foto de banco de imagem.
 * Foto do próprio consultório fica sem `banco`.
 *
 * Mora fora do frontmatter para a capa poder mudar sem tocar no texto do
 * artigo. Para pôr a capa de um artigo novo, `npm run capa` — ver
 * `.claude/skills/artigo-do-blog/`.
 */
type Registro = {
  alt: string;
  autor?: string;
  banco?: string;
  url?: string;
  /** Só existe em capa que já foi trocada; ver `scripts/capa.mjs`. */
  arquivo?: string;
};

export type Capa = Omit<Registro, "arquivo"> & { src: string };

const CAPAS = registro as Record<string, Registro>;

/** Artigo publicado sem capa mostra a sala de espera, e não um buraco. */
const RESERVA: Capa = {
  src: "/images/clinica/sala-de-espera.jpg",
  alt: "Sala de espera da clínica no Setor Sul, em Goiânia",
};

export function capaDe(slug: string): Capa {
  const registro = CAPAS[slug];
  if (!registro) return RESERVA;
  const { arquivo = `${slug}.webp`, ...capa } = registro;
  return { ...capa, src: `/images/artigos/${arquivo}` };
}

/** "Victor Freitas / Negative Space", ou a indicação de que a foto é própria. */
export function creditoDa(capa: Capa): string {
  if (!capa.banco) return "arquivo do consultório";
  return capa.autor ? `${capa.autor} / ${capa.banco}` : capa.banco;
}

/** Os bancos de um conjunto de capas, para a linha de origem das listas. */
export function bancosDas(capas: Capa[]): string {
  const nomes = [...new Set(capas.flatMap((c) => c.banco ?? []))];
  return new Intl.ListFormat("pt-BR").format(nomes);
}
