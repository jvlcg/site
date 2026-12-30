import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import {
  COLECOES,
  ROTULO_PUBLICO,
  aplicativosDa,
  temAplicativos,
  type Aplicativo,
} from "@/content/aplicativos";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Aplicativos",
  description:
    "Aplicativos desenvolvidos pelo Dr. José Victor e indicações para médicos, pacientes e curiosos.",
  alternates: { canonical: "/aplicativos" },
};

/**
 * O cartão de um aplicativo.
 *
 * A ordem dos elementos é deliberada: nome, para quem serve, o que faz, a
 * ressalva, e só então o botão de baixar. Quem chega ao botão já passou pelo
 * aviso — o contrário seria pôr a ressalva depois da decisão.
 */
function Cartao({ app }: { app: Aplicativo }) {
  return (
    <li className="border-t hairline pt-5 pb-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <h3 className="font-display text-[1.45rem] font-medium leading-snug">{app.nome}</h3>
        {app.publico && (
          <span className="text-sm text-faint">{ROTULO_PUBLICO[app.publico]}</span>
        )}
      </div>

      {(app.categoria || app.preco || app.plataformas?.length) && (
        <p className="font-mono-tech mt-2 text-[0.88rem] text-faint">
          {[app.categoria, app.plataformas?.join(" · "), app.preco].filter(Boolean).join("  ·  ")}
        </p>
      )}

      <p className="mt-2 leading-relaxed text-muted">{app.resumo}</p>

      {/*
        Ressalva e vínculo comercial ficam junto do aplicativo, com contraste
        de leitura, e não como nota de rodapé da página. Aviso que só existe
        longe do que ele qualifica não cumpre a função de avisar.
      */}
      {app.alerta && (
        <p className="mt-3 text-sm leading-relaxed text-faint">
          {app.alerta}
        </p>
      )}
      {app.vinculo && (
        <p className="mt-2 text-sm leading-relaxed text-faint">
          <strong className="text-[var(--fg)]">Transparência:</strong> {app.vinculo}
        </p>
      )}

      {app.links && app.links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {app.links.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !py-2 text-[0.82rem]"
            >
              {l.rotulo}
            </a>
          ))}
        </div>
      )}
    </li>
  );
}

export default function AplicativosPage() {
  const vazio = !temAplicativos();

  return (
    <>
      <PageHero
        fundo="constelacao"
        semente="/aplicativos"
        eyebrow="Aplicativos"
        title="Aplicativos"
        lede="O que eu desenvolvi, o que eu indico e o que não tem nada a ver com medicina."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Aplicativos", path: "/aplicativos" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        {vazio && (
          <div className="mb-10 max-w-3xl">
            <h2 className="font-display text-2xl font-medium">O catálogo está sendo montado</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              Prefiro publicar poucos aplicativos que eu realmente use a encher a página de
              indicações que não conheço a fundo.
            </p>
          </div>
        )}
        {/*
          O aviso vem antes de qualquer lista.

          Aplicativo indicado por médico é lido como conselho médico mesmo
          quando a intenção era "achei útil". Dizer isso na entrada custa três
          linhas e evita que alguém troque uma consulta por um aplicativo.
        */}
        <p className="max-w-3xl border-t hairline pt-6 leading-relaxed text-muted">
          Esta página é <strong className="text-[var(--fg)]">informativa</strong>. Nenhum
          aplicativo aqui substitui consulta, exame ou orientação individual, e indicar não
          é prescrever — o que serve para uma pessoa pode não servir para outra. Quando
          houver qualquer relação comercial com um aplicativo, isso vem escrito junto
          dele. Em emergência, procure atendimento imediato ou ligue 192 (SAMU).
        </p>
      </section>

      {!vazio &&
        COLECOES.map((colecao) => {
          const apps = aplicativosDa(colecao.id);
          return (
            <SecaoDupla key={colecao.id} titulo={colecao.titulo} lede={colecao.descricao} className="mt-20">
              {apps.length === 0 ? (
                <p className="border-t hairline pt-5 leading-relaxed text-faint">{colecao.vazio}</p>
              ) : (
                <ul>
                  {apps.map((app) => (
                    <Cartao key={app.slug} app={app} />
                  ))}
                </ul>
              )}
            </SecaoDupla>
          );
        })}

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Aplicativos", path: "/aplicativos" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Aplicativos",
          url: `${site.url}/aplicativos`,
          about: "Aplicativos desenvolvidos e recomendados pelo Dr. José Victor Lisboa Cardoso Gomes.",
          author: { "@id": `${site.url}/#physician` },
        }}
      />
    </>
  );
}
