import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "./Logo";
import { SoundToggle } from "./SoundToggle";
import { navLinks, site, whatsappLink } from "@/lib/site-config";
import { temAplicativos } from "@/content/aplicativos";
import { RevogarConsentimento } from "@/components/ui/RevogarConsentimento";

/*
  Cadastro, poemas e aplicativos ficam fora do menu do topo e de `navLinks`:
  não disputam espaço com o que é do consultório. Aqui embaixo elas continuam
  alcançáveis, e página que ninguém alcança navegando é meia página.

  Aplicativos só entra quando houver algum publicado em `content/aplicativos.ts`.
  Link para uma página vazia parece site abandonado.
*/
const paginas = [
  { href: "/", label: "Início" },
  ...navLinks,
  { href: "/cadastro", label: "Cadastro de pacientes" },
  { href: "/poemas", label: "Poemas" },
  ...(temAplicativos() ? [{ href: "/aplicativos", label: "Aplicativos" }] : []),
];

/** Todo link do rodapé tem a mesma cara: cor do texto, verde ao passar. */
const LINK = "transition-colors hover:text-[var(--accent)]";

function Externo({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
    </a>
  );
}

function Titulo({ children }: { children: ReactNode }) {
  return <p className="font-display mb-4 text-lg font-medium text-[var(--fg)]">{children}</p>;
}

export function Footer() {
  return (
    <footer id="rodape" className="relative mt-28 border-t hairline">
      {/* As duas faixas do rodapé usam as mesmas três colunas, para os textos
          de baixo caírem alinhados com os de cima. */}
      <div className="mx-auto max-w-7xl px-5 py-16 text-sm text-muted sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1.3fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark mono aria-hidden className="h-10 w-10 shrink-0 text-[var(--accent)]" />
              <div className="leading-snug">
                <p className="font-display text-base font-medium text-[var(--fg)]">{site.name}</p>
                <p>
                  <span className="whitespace-nowrap">{site.crm}</span> · Médico
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed">
              Clínica médica, check-up e medicina esportiva. Atendimento presencial em
              Goiânia (GO) e por telemedicina para todo o Brasil.
            </p>
            <div className="botoes mt-6">
              <a
                href={whatsappLink("particular")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost btn-menor"
              >
                Agendar consulta
              </a>
            </div>
            <p className="mt-4">
              Convênios:{" "}
              <a
                href={whatsappLink("planos")}
                target="_blank"
                rel="noopener noreferrer"
                className={`${LINK} underline underline-offset-4`}
              >
                fale com a secretaria
              </a>
            </p>
          </div>

          <nav aria-label="Páginas do site">
            <Titulo>Páginas</Titulo>
            <ul
              className="grid grid-flow-col gap-x-6 gap-y-2.5"
              style={{ gridTemplateRows: `repeat(${Math.ceil(paginas.length / 2)}, auto)` }}
            >
              {paginas.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={LINK}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Titulo>Consultório</Titulo>
            <address className="not-italic leading-relaxed">
              {site.address.clinic}
              <br />
              {site.address.street}
              <br />
              {site.address.cityLine}
            </address>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Externo href={site.address.mapsUrl}>Como chegar</Externo>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={LINK}>
                  {site.email}
                </a>
              </li>
              <li>
                <Externo href={site.instagram}>Instagram {site.instagramHandle}</Externo>
              </li>
              <li>
                <Externo href={site.sameAs[0]}>Currículo Lattes</Externo>
              </li>
              <li>
                <Externo href={site.sameAs[1]}>ORCID</Externo>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-8 border-t hairline pt-8 text-xs leading-relaxed text-faint lg:grid-cols-[1.2fr_1.3fr_1fr]">
          <div className="max-w-xl space-y-2 lg:col-span-2">
            <p>
              {site.name}, <span className="whitespace-nowrap">{site.crm}</span>. Graduado em
              Medicina pela Pontifícia Universidade Católica de Goiás.
            </p>
            <p>
              As áreas citadas neste site são campos de atuação clínica, não títulos de
              especialista. Atendimento realizado por médico inscrito no Conselho Regional de
              Medicina do Estado de Goiás.
            </p>
            <p>
              As informações deste site têm caráter educativo e não substituem a consulta
              médica. Nenhum conteúdo é promessa de resultado. Publicidade em conformidade com a
              Resolução CFM nº 2.336/2023.
            </p>
          </div>
          <ul className="space-y-2">
            <li>
              <Link href="/mapa-do-site" className={LINK}>
                Mapa do site
              </Link>
            </li>
            <li>
              <Link href="/politica-de-privacidade" className={LINK}>
                Política de privacidade
              </Link>
            </li>
            {/*
              Rever a escolha sobre medição. Fica ao lado da política de
              privacidade porque é onde a pessoa procura quando pensa no
              assunto — e some enquanto ninguém respondeu, para não competir
              com o aviso que ainda está na tela.
            */}
            <RevogarConsentimento />
            <li>
              <SoundToggle variant="texto" />
            </li>
            <li>
              © {new Date().getFullYear()} {site.shortName}
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
