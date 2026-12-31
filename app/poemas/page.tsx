import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnalisePoema } from "@/components/ui/AnalisePoema";
import { TITULO_DE_ITEM } from "@/components/ui/ListaDeFios";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Versos } from "@/components/ui/Versos";
import { POEMAS } from "@/content/poemas";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site, ogBase } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Poemas",
  description:
    "Poemas escritos por José Victor Lisboa Cardoso Gomes. Escrita pessoal, publicada também em @poemas.mortos.",
  alternates: { canonical: "/poemas" },
  /**
   * Sem descrição de OpenGraph médica aqui, e sem palavra-chave de busca
   * local: esta página não disputa nada com o resto do site, e não deve
   * confundir quem procura consultório.
   */
  openGraph: { ...ogBase, title: "Poemas", description: "Escrita pessoal de José Victor." },
};

export default function PoemasPage() {
  // Sem poemas, a página não existe — melhor 404 do que uma sala vazia.
  if (POEMAS.length === 0) notFound();

  return (
    <>
      <PageHero
        compacto
        fundo="cintila"
        semente="/poemas"
        title="Poemas"
        lede="Escrita pessoal, sem relação com a atividade clínica, publicada também em @poemas.mortos. Cada poema tem uma análise logo abaixo do texto."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Poemas", path: "/poemas" },
        ]}
      />

      <section className="mx-auto grid max-w-7xl gap-x-20 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <nav aria-label="Índice dos poemas" className="fixa-lateral hidden lg:block">
          <h2 className={TITULO_DE_ITEM}>Índice</h2>
          <Indice className="mt-4 columns-2 gap-x-8 border-t hairline pt-5" />
        </nav>
        {/* No celular o índice aberto empurraria o primeiro poema para fora da tela. */}
        <details className="mb-12 border-y hairline lg:hidden">
          <summary className="flex min-h-14 cursor-pointer items-center font-semibold">
            <span className="flex-1">Índice dos {POEMAS.length} poemas</span>
          </summary>
          <Indice className="pb-5 sm:columns-2" />
        </details>

        <div className="max-w-2xl space-y-16">
          {POEMAS.map((p) => (
            <Reveal key={p.slug}>
              <article id={p.slug} className="scroll-mt-28">
                <h2 className={TITULO_DE_ITEM}>
                  {p.analise ? (
                    <Link href={`/poemas/${p.slug}`} className="underline-offset-4 hover:underline">
                      {p.titulo}
                    </Link>
                  ) : (
                    p.titulo
                  )}
                </h2>
                {p.data && <p className="font-mono-tech mt-1 text-sm text-faint">{p.data}</p>}
                <div className="mt-5">
                  <Versos texto={p.texto} />
                </div>
                {p.dedicatoria && (
                  <p className="mt-5 italic leading-relaxed text-faint">{p.dedicatoria}</p>
                )}
                {p.analise && <AnalisePoema slug={p.slug} titulo={p.titulo} paragrafos={p.analise} />}
              </article>
            </Reveal>
          ))}

          <p className="border-t hairline pt-8 text-sm leading-relaxed text-faint">
            Textos do {site.name}. Publicação pessoal, sem conteúdo médico. As análises foram
            escritas para esta página.
          </p>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Poemas", path: "/poemas" },
        ])}
      />
    </>
  );
}

function Indice({ className }: { className: string }) {
  return (
    <ul className={className}>
      {POEMAS.map((p) => (
        <li key={p.slug} className="break-inside-avoid">
          <a
            href={`#${p.slug}`}
            className="block py-1.5 text-muted underline-offset-4 hover:text-[var(--accent)] hover:underline"
          >
            {p.titulo}
          </a>
        </li>
      ))}
    </ul>
  );
}
