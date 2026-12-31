import type { Metadata } from "next";
import Link from "next/link";
import { TITULO_DE_ITEM } from "@/components/ui/ListaDeFios";
import { PageHero } from "@/components/ui/PageHero";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { SemPartir } from "@/components/ui/SemPartir";
import { artigosPorAssunto } from "@/lib/articles";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { GRUPOS_DE_PAGINAS } from "@/content/paginas";

export const metadata: Metadata = {
  title: "Mapa do site",
  description:
    "Todas as páginas do site do Dr. José Victor (CRM-GO 38508): áreas de atuação, consultório em Goiânia, telemedicina, blog e contato.",
  alternates: { canonical: "/mapa-do-site" },
};

const LINK =
  "text-[var(--accent)] underline-offset-4 transition-colors hover:underline";

/*
  As páginas vêm de `content/paginas.ts`, a mesma lista da busca. Escrita nos
  dois lugares, um dia o mapa teria uma página que a busca não acha.
*/
export default function MapaDoSitePage() {
  return (
    <>
      <PageHero
        compacto
        fundo="malha"
        semente="/mapa-do-site"
        title="Mapa do site"
        lede="As páginas do site e todos os artigos do blog, por assunto."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Mapa do site", path: "/mapa-do-site" },
        ]}
      />

      {GRUPOS_DE_PAGINAS.map((grupo, i) => (
        <SecaoDupla key={grupo.titulo} titulo={grupo.titulo} className={i === 0 ? "" : undefined}>
          <ul className="border-b hairline">
            {grupo.links.map((l) => (
              <li key={l.href} className="border-t hairline py-3.5">
                <Link href={l.href} className={`text-lg font-semibold ${LINK}`}>
                  {l.label}
                </Link>
                <p className="leading-relaxed text-muted">{l.desc}</p>
              </li>
            ))}
          </ul>
        </SecaoDupla>
      ))}

      <SecaoDupla titulo="Artigos do blog">
        <div className="space-y-10">
          {artigosPorAssunto().map(({ assunto, artigos }) => (
            <div key={assunto}>
              <h3 className={TITULO_DE_ITEM}>{assunto}</h3>
              <ul className="mt-3 border-b hairline">
                {artigos.map((a) => (
                  <li key={a.slug} className="border-t hairline">
                    <Link href={`/blog/${a.slug}`} className={`block py-2.5 leading-snug ${LINK}`}>
                      <SemPartir>{a.title}</SemPartir>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SecaoDupla>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Mapa do site", path: "/mapa-do-site" },
        ])}
      />
    </>
  );
}
