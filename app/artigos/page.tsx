import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { CtaSection } from "@/components/ui/CtaSection";
import { Counter } from "@/components/ui/Counter";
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

/** Destaca o nome do médico na lista de autores. */
function Authors({ value }: { value: string }) {
  const parts = value.split(/(Gomes JVLC|Lisboa Cardoso Gomes JV|Gomes JV L C)/g);
  return (
    <p className="mt-2 text-sm leading-relaxed text-faint">
      {parts.map((p, i) =>
        /Gomes JVLC|Lisboa Cardoso Gomes JV/.test(p) ? (
          <strong key={i} className="font-semibold text-[var(--fg)]">
            {p}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </p>
  );
}

/** Uma linha de referência: o ano na margem, como em lista bibliográfica. */
function Referencia({ pub }: { pub: Publication }) {
  return (
    <li className="grid gap-x-6 gap-y-1 border-t hairline pt-5 pb-8 sm:grid-cols-[4.5rem_1fr]">
      <p className="font-mono-tech font-semibold text-[var(--accent)] sm:pt-0.5">{pub.year}</p>
      <div>
        <h3 className="font-display text-xl font-medium leading-snug">{pub.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">
          <cite>{pub.venue}</cite>
          {pub.details && `, ${pub.details}`}
        </p>
        <Authors value={pub.authors} />
      </div>
    </li>
  );
}

const grupos: { type: Publication["type"]; titulo: string; lede?: string }[] = [
  {
    type: "artigo",
    titulo: "Artigos em periódicos",
    lede: "Revisões sistemáticas e estudos originais publicados em revistas científicas, com foco em dor, anestesia e intervenção guiada por imagem.",
  },
  { type: "livro", titulo: "Livro" },
  { type: "capitulo", titulo: "Capítulo de livro" },
  {
    type: "anais",
    titulo: "Trabalhos completos em anais de congressos",
  },
  { type: "apresentacao", titulo: "Apresentações selecionadas em congressos" },
];

export default function ArtigosCientificosPage() {
  return (
    <>
      <PageHero
        fundo="acervo"
        semente="/artigos"
        eyebrow="Produção científica"
        title={
          <>
            Artigos científicos
          </>
        }
        lede="Pesquisa publicada em periódicos, livro, capítulo e trabalhos apresentados em congressos — a base científica que sustenta a prática clínica no consultório."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Artigos científicos", path: "/artigos" },
        ]}
      />

      {/* Resumo numérico */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-x-8 sm:gap-x-10 lg:grid-cols-4">
          {[
            { v: String(publicationStats.artigos), l: "Artigos em periódicos revisados por pares" },
            { v: String(publicationStats.livros), l: "Livro organizado e capítulo publicado" },
            { v: String(publicationStats.apresentacoes), l: "Trabalhos apresentados em congressos" },
            { v: "1", l: "Atuação como revisor de periódico científico" },
          ].map((s) => (
            <div key={s.l} className="flex flex-col border-t hairline pt-4 pb-8">
              <dt className="order-2 mt-1 leading-snug text-muted">{s.l}</dt>
              <dd className="font-display font-mono-tech order-1 text-3xl font-medium text-[var(--accent)]">
                <Counter value={s.v} />
              </dd>
            </div>
          ))}
        </dl>

        <Reveal className="botoes mt-2">
          <a
            href={site.sameAs[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-sm"
          >
            Currículo Lattes completo
          </a>
          <a
            href={site.sameAs[1]}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-sm"
          >
            Perfil ORCID
          </a>
        </Reveal>
      </section>

      {/* Listas por tipo */}
      {grupos.map((g) => {
        const itens = publicationsByType(g.type);
        if (!itens.length) return null;
        return (
          <SecaoDupla key={g.type} titulo={g.titulo} lede={g.lede} className="mt-20">
            <ul>
              {itens.map((p) => (
                <Referencia key={p.title} pub={p} />
              ))}
            </ul>
          </SecaoDupla>
        );
      })}

      <CtaSection
        title="Ciência aplicada ao seu caso"
        lede="A mesma leitura crítica que sustenta a pesquisa orienta cada conduta no consultório."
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
