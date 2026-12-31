import type { Metadata } from "next";
import { FundoDaPagina } from "@/components/ui/FundoDaPagina";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { SoParaAlunos } from "@/components/blog/SoParaAlunos";
import { CartaoArtigo } from "@/components/blog/CartaoArtigo";
import { OrigemDasFotos } from "@/components/blog/OrigemDasFotos";
import { Reacoes } from "@/components/blog/Reacoes";
import { Trilha } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { SemPartir } from "@/components/ui/SemPartir";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaSection } from "@/components/ui/CtaSection";
import { Notificacoes } from "@/components/ui/Notificacoes";
import { artigosRelacionados, getAllArticles, getArticle } from "@/lib/articles";
import { creditoDa } from "@/lib/capas";
import { dataPorExtenso } from "@/lib/datas";
import remarkGfm from "remark-gfm";
import { rehypeLinksInternos } from "@/lib/rehype-auto-link";
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { site, ogBase } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

/** O mesmo tamanho dos títulos de dentro do texto (`.prose-medical h2`). */
const TITULO = "font-display text-[1.7rem] font-medium leading-tight";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      ...ogBase,
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
      authors: [site.name],
      section: article.category,
      tags: article.tags,
      /*
        Sem `images` aqui de propósito.

        Havia uma lista apontando para `/og/blog/{slug}.png`, caminho onde
        nunca existiu arquivo nenhum — 404 nos dezesseis artigos, conferido em
        produção. Como o valor explícito ganha do automático, ele também
        escondia a imagem certa.

        O `opengraph-image.tsx` desta mesma pasta gera a imagem no build e o
        Next a anuncia sozinho, com URL absoluta e as dimensões corretas. Uma
        lista escrita à mão aqui voltaria a atropelá-lo.
      */
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

/** Separa os dados da assinatura. No celular cada um tem a sua linha, e o ponto sobraria no começo dela. */
const Ponto = () => <span className="hidden sm:inline"> · </span>;

export default async function ArtigoPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = artigosRelacionados(slug);

  return (
    <>
      <ReadingProgress />
      <article className="relative overflow-hidden pt-32 sm:pt-36">
        <FundoDaPagina fundo="leitura" semente={article.slug} />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <Trilha
            itens={[
              { name: "Início", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: article.category, path: `/blog/${article.slug}` },
            ]}
          />
          <Reveal imediato as="h1" delay={70} className="display-apple text-[2.2rem] sm:text-[2.8rem]">
            <SemPartir>{article.title}</SemPartir>
          </Reveal>
          <Reveal imediato as="p" delay={150} className="mt-5 text-lg leading-relaxed text-muted">
            {article.description}
          </Reveal>
          <Reveal imediato delay={200} className="mt-7 space-y-1 border-y hairline py-4 text-sm text-faint">
            <p>
              Por <strong className="font-semibold text-[var(--fg)]">{site.name}</strong>
              <Ponto />
              <span className="block sm:inline">{site.crm}</span>
            </p>
            <p>
              Publicado em {dataPorExtenso(article.date)}
              {article.updated && article.updated !== article.date && (
                <>
                  <Ponto />
                  <span className="block sm:inline">Atualizado em {dataPorExtenso(article.updated)}</span>
                </>
              )}
              <Ponto />
              <span className="block sm:inline">{article.readingMinutes} min de leitura</span>
            </p>
          </Reveal>

          {/* O crédito é exigência do CFM para foto de banco de imagem. Ver lib/capas.ts. */}
          <figure className="mt-9">
            <Image
              src={article.capa.src}
              alt={article.capa.alt}
              width={1200}
              height={800}
              sizes="(min-width: 768px) 704px, 92vw"
              priority
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
            <figcaption className="mt-2.5 text-sm text-faint">
              Foto:{" "}
              {article.capa.url ? (
                <a
                  href={article.capa.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="underline underline-offset-2 transition-colors hover:text-[var(--fg)]"
                >
                  {creditoDa(article.capa)}
                </a>
              ) : (
                creditoDa(article.capa)
              )}
            </figcaption>
          </figure>

          <div className="prose-medical mt-10">
            {/*
              Os hiperlinks internos são inseridos aqui, na renderização — não
              no arquivo do artigo. Assim todo artigo novo já sai com eles e o
              texto em `.mdx` continua limpo. Ver `lib/auto-links.ts`.
            */}
            <MDXRemote
              source={article.content}
              components={{ SoParaAlunos }}
              options={{
                mdxOptions: {
                  /* `remark-gfm` existe aqui pelas tabelas (metas, valores de
                     exame). Roda só no build: não manda nada ao navegador. */
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeLinksInternos],
                },
              }}
            />
          </div>

          {article.faq.length > 0 && (
            <div className="mt-14">
              <h2 className={TITULO}>Perguntas frequentes</h2>
              <div className="mt-6">
                <FaqAccordion items={article.faq} />
              </div>
            </div>
          )}

          {article.referencias.length > 0 && (
            <section className="mt-14" aria-labelledby="referencias">
              <h2 id="referencias" className={TITULO}>
                Referências
              </h2>
              <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted">
                {article.referencias.map((r) => (
                  <li key={r.url}>
                    {r.texto}{" "}
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-words text-[var(--accent)] underline underline-offset-2"
                    >
                      {r.url.replace(/^https?:\/\/(www\.)?/, "")}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* autor */}
          <div className="mt-14 flex flex-col gap-6 border-y hairline py-8 sm:flex-row sm:items-center">
            <Image
              src="/images/dr-assinatura.jpg"
              alt="Dr. José Victor Lisboa Cardoso Gomes"
              width={112}
              height={112}
              className="h-28 w-28 shrink-0 rounded-xl"
            />
            <div>
              <p className="font-display text-lg font-medium">{site.name}</p>
              <p className="text-sm text-faint">
                <span className="whitespace-nowrap">{site.crm}</span> · Médico pela PUC Goiás
              </p>
              <p className="mt-2 leading-relaxed text-muted">
                Atende clínica médica e medicina esportiva em Goiânia e por telemedicina. Publica
                pesquisa sobre dor e intervenção guiada por imagem.
              </p>
              <Link
                href="/sobre"
                className="mt-2 inline-block text-[var(--accent)] underline underline-offset-4"
              >
                Formação e publicações
              </Link>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-faint">
            Este conteúdo é educativo e não substitui a consulta médica. O diagnóstico e o
            tratamento dependem da avaliação de cada pessoa.
          </p>
        </div>
      </article>

      {/*
        Fica **fora** do `<article>`, e logo depois dele.

        Fora porque `<article>` marca o texto do médico; comentário de terceiro
        dentro dele diria ao Google e ao leitor de tela que aquilo faz parte do
        artigo assinado — o oposto do que se quer num conteúdo médico.

        Logo depois porque é onde a pergunta faz sentido: quem acabou de ler é
        quem tem o que responder.
      */}
      <Reacoes slug={article.slug} />

      {related.length > 0 && (
        <section className="mx-auto mt-20 max-w-3xl px-5 sm:px-8">
          <h2 className={TITULO}>Leia também</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            {related.map((a) => (
              <CartaoArtigo
                key={a.slug}
                artigo={a}
                titulo="h3"
                sizes="(min-width: 768px) 336px, (min-width: 640px) 44vw, 92vw"
              />
            ))}
          </div>
          <OrigemDasFotos capas={related.map((a) => a.capa)} />
        </section>
      )}

      <section className="mx-auto mt-20 max-w-3xl px-5 sm:px-8">
        <Notificacoes />
      </section>

      <CtaSection coluna />

      <JsonLd
        data={[
          articleSchema({
            title: article.title,
            description: article.description,
            slug: article.slug,
            date: article.date,
            modified: article.updated,
            imagem: article.capa.src,
            referencias: article.referencias,
            /**
             * Declara ao Google que parte do artigo é restrita.
             *
             * Sem isto, um trecho visível só para quem tem conta seria lido
             * como conteúdo escondido do rastreador — que é o caso que o
             * Google pune. Com o `hasPart`, ele sabe que o fechamento é
             * legítimo, indexa o resto normalmente e não penaliza.
             *
             * O seletor precisa bater com a classe usada em
             * `components/blog/SoParaAlunos.tsx`. É contrato entre os dois
             * arquivos, não decoração.
             */
            temTrechoRestrito: article.content.includes("<SoParaAlunos"),
          }),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: article.title, path: `/blog/${article.slug}` },
          ]),
          ...(article.faq.length > 0 ? [faqSchema(article.faq)] : []),
        ]}
      />
    </>
  );
}
