import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CartaoArtigo } from "@/components/blog/CartaoArtigo";
import { ListaDeArtigos } from "@/components/blog/ListaDeArtigos";
import { OrigemDasFotos } from "@/components/blog/OrigemDasFotos";
import { Notificacoes } from "@/components/ui/Notificacoes";
import { ASSUNTO_SEM_DESTAQUE, artigosPorAssunto, getAllArticles } from "@/lib/articles";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Artigos de educação em saúde",
  description:
    "Conteúdo médico educativo sobre clínica médica, check-up, sono e medicina esportiva, escrito pelo Dr. José Victor (CRM-GO 38508).",
  alternates: { canonical: "/blog" },
};

export default function ArtigosPage() {
  const todos = getAllArticles();
  const semDestaque = todos.filter((a) => a.category === ASSUNTO_SEM_DESTAQUE);
  const artigos = [...todos.filter((a) => a.category !== ASSUNTO_SEM_DESTAQUE), ...semDestaque];
  const [maisRecente] = artigos;

  return (
    <>
      <PageHero
        compacto
        fundo="ondulacao"
        semente="/blog"
        title="Educação em saúde"
        lede="Textos sobre clínica médica, check-up, sono, dor crônica e medicina esportiva, escritos para quem não é da área."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        {maisRecente && (
          <ListaDeArtigos
            assuntos={artigosPorAssunto()
              .map((g) => g.assunto)
              .filter((a) => a !== ASSUNTO_SEM_DESTAQUE)}
            abertura={{
              slug: maisRecente.slug,
              assunto: maisRecente.category,
              cartao: (
                <CartaoArtigo
                  artigo={maisRecente}
                  formato="destaque"
                  sizes="(min-width: 1280px) 800px, (min-width: 1024px) 62vw, 92vw"
                />
              ),
            }}
            itens={artigos.map((a) => ({
              slug: a.slug,
              assunto: a.category,
              cartao: (
                <CartaoArtigo
                  artigo={a}
                  formato="linha"
                  sizes="(min-width: 1280px) 384px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 120px"
                />
              ),
            }))}
          />
        )}
        <OrigemDasFotos capas={artigos.map((a) => a.capa)} className="mt-12" />
      </section>

      {/* Aviso de conteúdo novo. Fica aqui, e não no carregamento da home,
          porque quem está no blog é justamente quem tem motivo para querer. */}
      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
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
