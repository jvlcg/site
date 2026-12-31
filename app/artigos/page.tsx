import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ListaComMargem, type ItemComMargem } from "@/components/ui/ListaDeFios";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { CtaSection } from "@/components/ui/CtaSection";
import {
  publications,
  publicationsByType,
  publicationStats,
  type Publication,
} from "@/lib/publications";
import { site } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Artigos científicos e produção acadêmica",
  description:
    "Produção científica do Dr. José Victor: artigos sobre dor, anestesia e intervenção guiada por imagem, livro, capítulo e trabalhos em congressos.",
  alternates: { canonical: "/artigos" },
};

/** Os autores, com o nome do médico em destaque. */
function Autores({ value }: { value: string }) {
  const parts = value.split(/(Gomes JVLC|Lisboa Cardoso Gomes JV)/g);
  return (
    <span className="text-sm">
      {parts.map((p, i) =>
        /^(Gomes JVLC|Lisboa Cardoso Gomes JV)$/.test(p) ? (
          <strong key={i} className="font-semibold text-[var(--fg)]">
            {p}
          </strong>
        ) : (
          p
        )
      )}
    </span>
  );
}

/** Como em lista bibliográfica: o ano na margem, título, onde saiu, autores. */
const linha = (p: Publication): ItemComMargem => ({
  margem: String(p.year),
  title: p.title,
  local: (
    <>
      <cite>{p.venue}</cite>
      {/* espaço que não quebra: "p." não fica sozinho no fim da linha */}
      {p.details && `, ${p.details.replaceAll(". ", ".\u00a0")}`}
    </>
  ),
  text: <Autores value={p.authors} />,
});

const daVez = (...tipos: Publication["type"][]) => tipos.flatMap(publicationsByType).map(linha);

const grupos: { titulo: string; lede?: string; itens: ItemComMargem[] }[] = [
  {
    titulo: "Artigos em periódicos",
    lede: "Revisões sistemáticas e estudos originais sobre dor, anestesia e intervenção guiada por imagem.",
    itens: daVez("artigo"),
  },
  { titulo: "Livro e capítulo", itens: daVez("livro", "capitulo") },
  { titulo: "Trabalhos completos em anais", itens: daVez("anais") },
  {
    titulo: "Apresentações em congressos",
    lede: `${daVez("apresentacao").length} das ${publicationStats.apresentacoes} apresentações registradas no Lattes.`,
    itens: daVez("apresentacao"),
  },
];

const LINK = "text-[var(--accent)] underline underline-offset-4";

export default function ArtigosCientificosPage() {
  return (
    <>
      <PageHero
        fundo="acervo"
        semente="/artigos"
        title="Artigos científicos"
        lede={`${publicationStats.artigos} artigos em periódicos revisados por pares, um livro organizado, um capítulo e ${publicationStats.apresentacoes} trabalhos apresentados em congressos. Também revisor do periódico Clinics.`}
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Artigos científicos", path: "/artigos" },
        ]}
      >
        <p className="flex flex-wrap gap-x-6 gap-y-1.5">
          <a href={site.sameAs[0]} target="_blank" rel="noopener noreferrer" className={LINK}>
            Currículo Lattes
          </a>
          <a href={site.sameAs[1]} target="_blank" rel="noopener noreferrer" className={LINK}>
            ORCID
          </a>
        </p>
      </PageHero>

      {grupos.map((g, i) => (
        <SecaoDupla key={g.titulo} titulo={g.titulo} lede={g.lede} className={i === 0 ? "" : undefined}>
          <ListaComMargem itens={g.itens} largura="4rem" />
        </SecaoDupla>
      ))}

      <CtaSection
        message="Olá! Vi a produção científica do Dr. José Victor no site e gostaria de agendar uma consulta."
      />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Artigos científicos", path: "/artigos" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Produção científica",
            description: metadata.description as string,
            url: `${site.url}/artigos`,
            about: { "@id": `${site.url}/#physician` },
            hasPart: publications.map((p) => ({
              "@type": p.type === "artigo" ? "ScholarlyArticle" : "CreativeWork",
              headline: p.title,
              datePublished: String(p.year),
              isPartOf: p.venue,
              author: { "@id": `${site.url}/#physician` },
            })),
          },
        ]}
      />
    </>
  );
}
