import Link from "next/link";
import { LogoMark } from "./Logo";
import { navLinks, site, whatsappLink } from "@/lib/site-config";
import { RevogarConsentimento } from "@/components/ui/RevogarConsentimento";

/*
  Cadastro, poemas e aplicativos ficam fora do menu do topo e de `navLinks`:
  não disputam espaço com o que é do consultório. Aqui embaixo elas continuam
  alcançáveis, e página que ninguém alcança navegando é meia página. São 15
  links em duas colunas de 8; ao incluir outro, confira se a conta ainda fecha.
*/
const paginas = [
  { href: "/", label: "Início" },
  ...navLinks,
  { href: "/cadastro", label: "Cadastro de pacientes" },
  { href: "/poemas", label: "Poemas" },
  { href: "/aplicativos", label: "Aplicativos" },
];

export function Footer() {
  return (
    <footer className="relative mt-28 border-t hairline">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1.3fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-10 w-10 text-[var(--fg)]" />
              <div className="leading-tight">
                <p className="font-display font-semibold">{site.name}</p>
                <p className="text-sm text-faint">{site.crm} · Médico</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Clínica médica, check-up e medicina esportiva com base em
              evidências científicas. Atendimento presencial em Goiânia-GO e por
              telemedicina para todo o Brasil.
            </p>
            <a
              href={whatsappLink("particular")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost mt-6 text-sm"
            >
              Agendar consulta particular
            </a>
            <p className="mt-3 text-sm text-faint">
              Atende por convênio?{" "}
              <a
                href={whatsappLink("planos")}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-[var(--accent)]"
              >
                Fale com a secretaria
              </a>
            </p>
          </div>

          <nav aria-label="Mapa do site" className="text-sm">
            <p className="font-display mb-4 text-base font-medium">Navegação</p>
            <ul className="grid grid-flow-col grid-rows-8 gap-x-6 gap-y-2.5">
              {paginas.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="text-muted transition-colors hover:text-[var(--accent)]">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-sm">
            <p className="font-display mb-4 text-base font-medium">Consultório</p>
            <address className="space-y-2.5 not-italic text-muted">
              <p>
                {site.address.clinic}
                <br />
                {site.address.street}
                <br />
                {site.address.city} – {site.address.state}, CEP {site.address.zip}
              </p>
              <p>
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  Ver no mapa
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {site.email}
                </a>
              </p>
            </address>
            <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-faint">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[var(--accent)]"
              >
                Instagram {site.instagramHandle}
              </a>
              <a
                href={site.sameAs[0]}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[var(--accent)]"
              >
                Lattes
              </a>
              <a
                href={site.sameAs[1]}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[var(--accent)]"
              >
                ORCID
              </a>
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t hairline pt-8 text-[0.82rem] leading-relaxed text-faint md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p>
              {site.name} — {site.crm}. Graduado em Medicina pela Pontifícia Universidade
              Católica de Goiás.
            </p>
            <p>
              As áreas e abordagens citadas neste site referem-se a{" "}
              <strong>campos de atuação clínica</strong>, não a títulos de
              especialista. Atendimento realizado por médico devidamente
              inscrito no Conselho Regional de Medicina do Estado de Goiás.
            </p>
            <p>
              As informações deste site têm caráter educativo e não substituem a consulta
              médica. Nenhum conteúdo constitui promessa de resultado. Publicidade em
              conformidade com a Resolução CFM nº 2.336/2023.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 md:items-end">
            <Link href="/mapa-do-site" className="hover:text-[var(--accent)]">
              Mapa do site
            </Link>
            <Link href="/politica-de-privacidade" className="hover:text-[var(--accent)]">
              Política de Privacidade
            </Link>
            {/*
              Rever a escolha sobre medição. Fica ao lado da política de
              privacidade porque é onde a pessoa procura quando pensa no
              assunto — e some enquanto ninguém respondeu, para não competir
              com o aviso que ainda está na tela.
            */}
            <RevogarConsentimento />
            <p>© {new Date().getFullYear()} {site.shortName}. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
