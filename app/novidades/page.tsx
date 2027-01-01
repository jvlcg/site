import type { Metadata } from "next";
import Script from "next/script";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ListaDeFios } from "@/components/ui/ListaDeFios";
import { CtaSection } from "@/components/ui/CtaSection";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

/** Identificador do painel da Soro que alimenta esta página. */
const SORO_EMBED_ID = "85ab1693-799e-4f7e-8017-4b1ea52c3567";

export const metadata: Metadata = {
  title: "Novidades do consultório",
  description:
    "Atualizações e publicações recentes do consultório do Dr. José Victor Lisboa Cardoso Gomes — CRM-GO 38508, Goiânia-GO.",
  alternates: { canonical: "/novidades" },
  /**
   * Fora do índice de propósito: os mesmos textos existem no blog em MDX, e lá
   * eles têm Schema, imagem de compartilhamento e URL própria. Deixar os dois
   * indexados criaria conteúdo duplicado no mesmo domínio, disputando posição
   * um com o outro.
   *
   * Isto vale ainda mais agora: o médico deixou de usar a Soro (dez/2026) e a
   * sincronização que trazia aqueles textos para o `.mdx` saiu do projeto. O
   * embed continua respondendo e mostrando o que já foi publicado lá, mas nada
   * novo vai aparecer — esta página virou arquivo. Se um dia sair do ar,
   * lembre do redirecionamento e da liberação de CSP abaixo.
   */
  robots: { index: false, follow: true },
};

/**
 * Página de novidades alimentada por um serviço externo (Soro).
 *
 * O conteúdo é montado no navegador pelo script da Soro, então **não recebe**
 * o tratamento de SEO das outras páginas: sem Schema por publicação, sem
 * entrada individual no sitemap, sem imagem de compartilhamento própria. Para
 * conteúdo que precisa ranquear no Google, use o blog em MDX (`/blog`), onde
 * cada artigo é gerado no servidor com tudo isso.
 *
 * A liberação da Content-Security-Policy para app.trysoro.com está limitada a
 * esta rota em next.config.ts — o restante do site continua aceitando script
 * apenas do próprio domínio.
 */
export default function NovidadesPage() {
  return (
    <>
      <PageHero
        title="Novidades do consultório"
        lede="Publicações e avisos recentes. Para os textos educativos sobre saúde, veja o blog."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Novidades", path: "/novidades" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* alvo onde o script da Soro injeta o conteúdo */}
        <div id="soro-blog" className="min-h-[24rem]" />
        {/*
          As cores do painel são variáveis, e aqui seguem as do site. Sem isto,
          no tema escuro os títulos saem quase pretos sobre o fundo escuro.
        */}
        <style>{`
          #soro-blog .soro-blog {
            --soro-text: var(--fg);
            --soro-text-secondary: var(--fg-muted);
            --soro-text-muted: var(--fg-faint);
            --soro-border: var(--line);
            --soro-border-hover: var(--fg-faint);
            --soro-hover-bg: var(--faixa);
            --soro-link: var(--accent);
          }
        `}</style>
        <Script
          src={`https://app.trysoro.com/api/embed/${SORO_EMBED_ID}`}
          strategy="afterInteractive"
        />
      </section>

      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <SectionHeading title="Conteúdo educativo" />
        <ListaDeFios
          className="mt-8"
          itens={[
            {
              href: "/blog",
              title: "Blog",
              text: "Textos sobre sono, dor, emagrecimento e telemedicina.",
            },
            {
              href: "/artigos",
              title: "Artigos científicos",
              text: "Produção publicada em periódicos e congressos.",
            },
          ]}
        />
      </section>

      <CtaSection
        title="Quer conversar sobre o seu caso?"
        lede="Conteúdo informativo não substitui avaliação médica. Fale com o consultório e agende sua consulta."
        message="Olá! Vi as novidades no site e gostaria de agendar uma consulta."
      />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Novidades", path: "/novidades" },
        ])}
      />
    </>
  );
}
