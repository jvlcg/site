import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CartaoArtigo } from "@/components/blog/CartaoArtigo";
import { OrigemDasFotos } from "@/components/blog/OrigemDasFotos";
import { Notificacoes } from "@/components/ui/Notificacoes";
import { getAllArticles } from "@/lib/articles";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Artigos de educação em saúde",
  description:
    "Conteúdo médico educativo sobre clínica médica, check-up, sono e medicina esportiva, escrito pelo Dr. José Victor (CRM-GO 38508).",
  alternates: { canonical: "/blog" },
};

export default function ArtigosPage() {
  const articles = getAllArticles();
  const [maisRecente, ...demais] = articles;

  return (
    <>
      <PageHero
        compacto
        fundo="ondulacao"
        semente="/blog"
        eyebrow="Artigos"
        title="Educação em saúde"
        lede="Textos sobre clínica médica, check-up, sono, dor crônica e medicina esportiva, escritos para quem não é da área."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        {maisRecente && (
          <CartaoArtigo
            artigo={maisRecente}
            formato="destaque"
            sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 92vw"
          />
        )}
        <div className="mt-14 grid gap-x-8 gap-y-7 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3">
          {demais.map((a) => (
            <CartaoArtigo
              key={a.slug}
              artigo={a}
              formato="linha"
              sizes="(min-width: 1280px) 384px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 120px"
            />
          ))}
        </div>
        <OrigemDasFotos capas={articles.map((a) => a.capa)} className="mt-14" />
      </section>

      {/* Aviso de conteúdo novo. Fica aqui, e não no carregamento da home,
          porque quem está no blog é justamente quem tem motivo para querer. */}
      <section className="mx-auto mt-24 max-w-4xl px-5 sm:px-8">
        <Reveal>
          <Notificacoes />
        </Reveal>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
    </>
  );
}
