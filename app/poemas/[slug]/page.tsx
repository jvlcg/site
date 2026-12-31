import type { Metadata } from "next";
import { FundoDaPagina } from "@/components/ui/FundoDaPagina";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Trilha } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Versos } from "@/components/ui/Versos";
import { POEMAS_COM_ANALISE, getPoema, vizinhos } from "@/content/poemas";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site, ogBase } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POEMAS_COM_ANALISE.map((p) => ({ slug: p.slug }));
}

/**
 * A descrição de busca sai da primeira frase da análise, não do poema.
 *
 * O primeiro verso raramente explica de que o poema trata — é justamente
 * função dele não explicar. A abertura da análise, sim: ela diz em uma frase
 * qual é a forma e qual é o assunto, que é o que alguém precisa ler no
 * resultado do Google para decidir se clica.
 */
function resumo(paragrafo: string) {
  const corte = paragrafo.slice(0, 155);
  if (paragrafo.length <= 155) return paragrafo;
  return `${corte.slice(0, corte.lastIndexOf(" "))}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const poema = getPoema(slug);
  if (!poema?.analise) return {};

  const descricao = resumo(poema.analise[0]);

  return {
    title: `${poema.titulo} — poema e análise`,
    description: descricao,
    alternates: { canonical: `/poemas/${slug}` },
    openGraph: {
      ...ogBase,
      type: "article",
      title: `${poema.titulo} — poema e análise`,
      description: descricao,
      authors: [site.name],
    },
  };
}

export default async function PoemaPage({ params }: Props) {
  const { slug } = await params;
  const poema = getPoema(slug);
  // Sem análise não há página: a listagem já mostra o poema inteiro, e uma
  // página que só o repete seria conteúdo duplicado do próprio site.
  if (!poema?.analise) notFound();

  const { anterior, proximo } = vizinhos(slug);

  const trilha = [
    { name: "Início", path: "/" },
    { name: "Poemas", path: "/poemas" },
    { name: poema.titulo, path: `/poemas/${poema.slug}` },
  ];

  return (
    <>
      <article className="relative overflow-hidden pt-32 sm:pt-36">
        <FundoDaPagina fundo="verso" semente={poema.slug} />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <Trilha itens={trilha} />

          <Reveal imediato as="h1" delay={70} className="display-apple text-[2.2rem] sm:text-[2.8rem]">
            {poema.titulo}
          </Reveal>
          {poema.data && <p className="font-mono-tech mt-3 text-sm text-faint">{poema.data}</p>}

          <Reveal imediato delay={150} className="mt-9">
            <Versos texto={poema.texto} />
          </Reveal>

          {poema.dedicatoria && (
            <p className="mt-6 italic leading-relaxed text-faint">{poema.dedicatoria}</p>
          )}

          <section className="mt-14 border-t hairline pt-10">
            <h2 className="font-display text-[1.7rem] font-medium leading-snug">Análise</h2>
            <div className="mt-5 space-y-5 text-lg leading-[1.75] text-muted">
              {poema.analise.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          <nav
            aria-label="Outros poemas"
            className="mt-14 grid gap-x-8 gap-y-5 border-t hairline pt-8 sm:grid-cols-3"
          >
            <Vizinho poema={anterior} rotulo="Anterior" />
            <Link
              href="/poemas"
              className="order-last self-center font-medium text-[var(--accent)] underline-offset-4 hover:underline sm:order-none sm:text-center"
            >
              Todos os poemas
            </Link>
            <Vizinho poema={proximo} rotulo="Próximo" className="sm:text-right" />
          </nav>

          <p className="mt-10 border-t hairline pt-6 text-sm leading-relaxed text-faint">
            Texto do {site.name}. Publicação pessoal, sem conteúdo médico e sem relação com a
            atividade clínica.
          </p>
        </div>
      </article>

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Poem",
            name: poema.titulo,
            /**
             * `author` aponta para o mesmo nó do médico já declarado no site.
             * É o que liga as duas facetas da mesma pessoa nos dados
             * estruturados sem misturar os assuntos: o poema fica sendo
             * literatura, escrita por alguém que o site já identifica.
             */
            author: { "@id": `${site.url}/#physician` },
            inLanguage: "pt-BR",
            url: `${site.url}/poemas/${poema.slug}`,
            genre: "Poesia",
            isAccessibleForFree: true,
          },
          breadcrumbSchema(trilha),
        ]}
      />
    </>
  );
}

function Vizinho({
  poema,
  rotulo,
  className = "",
}: {
  poema?: { slug: string; titulo: string };
  rotulo: string;
  className?: string;
}) {
  // o lugar fica guardado, para "Todos os poemas" não sair do meio
  if (!poema) return <span className="hidden sm:block" />;
  return (
    <Link href={`/poemas/${poema.slug}`} className={`group ${className}`}>
      <span className="block text-sm text-faint">{rotulo}</span>
      <span className="font-display mt-1 block text-xl font-medium leading-snug group-hover:text-[var(--accent)]">
        {poema.titulo}
      </span>
    </Link>
  );
}
