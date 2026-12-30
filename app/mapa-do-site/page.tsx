import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { getAllArticles } from "@/lib/articles";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site-config";
import { GRUPOS_DE_PAGINAS } from "@/content/paginas";

export const metadata: Metadata = {
  title: "Mapa do site",
  description:
    "Todas as páginas do site do Dr. José Victor (CRM-GO 38508): áreas de atuação, consultório em Goiânia, telemedicina, blog e contato.",
  alternates: { canonical: "/mapa-do-site" },
};

/*
  A lista saiu daqui para `content/paginas.ts` quando a busca passou a precisar
  dela. Escrita nos dois lugares, um dia o mapa teria uma página que a busca
  não acha — e nada acusaria, porque os dois continuariam funcionando.
*/
const grupos = GRUPOS_DE_PAGINAS;

function Entrada({ href, titulo, texto }: { href: string; titulo: string; texto: string }) {
  return (
    <li className="border-t hairline py-4">
      <Link href={href} className="font-semibold transition-colors hover:text-[var(--accent)]">
        {titulo}
      </Link>
      <p className="mt-0.5 text-[0.95rem] leading-relaxed text-muted">{texto}</p>
    </li>
  );
}

export default function MapaDoSitePage() {
  const artigos = getAllArticles();

  return (
    <>
      <PageHero
        fundo="malha"
        semente="/mapa-do-site"
        eyebrow="Navegação"
        title={
          <>
            Mapa do site
          </>
        }
        lede="Todas as páginas em um só lugar — para você (e para os buscadores) encontrarem rapidamente o que procuram."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Mapa do site", path: "/mapa-do-site" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
          {grupos.map((g) => (
            <div key={g.titulo}>
              <h2 className="font-display text-2xl font-medium">{g.titulo}</h2>
              <ul className="mt-4">
                {g.links.map((l) => (
                  <Entrada key={l.href} href={l.href} titulo={l.label} texto={l.desc} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="font-display mt-16 text-2xl font-medium">Artigos publicados</h2>
        <ul className="mt-4 grid sm:grid-cols-2 sm:gap-x-16">
          {artigos.map((a) => (
            <Entrada key={a.slug} href={`/blog/${a.slug}`} titulo={a.title} texto={a.description} />
          ))}
        </ul>

        <p className="mt-10 text-sm text-faint">
          Versão para buscadores:{" "}
          <a href="/sitemap.xml" className="underline underline-offset-4 hover:text-[var(--accent)]">
            sitemap.xml
          </a>
          ,{" "}
          <a href="/robots.txt" className="underline underline-offset-4 hover:text-[var(--accent)]">
            robots.txt
          </a>{" "}
          e{" "}
          <a href="/llms.txt" className="underline underline-offset-4 hover:text-[var(--accent)]">
            llms.txt
          </a>
        </p>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Mapa do site", path: "/mapa-do-site" },
        ])}
      />
    </>
  );
}
