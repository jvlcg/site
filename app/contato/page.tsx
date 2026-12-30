import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { GoogleReviews } from "@/components/ui/GoogleReviews";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contato e agendamento em Goiânia",
  description:
    "Agende pelo WhatsApp sua consulta na Clínica Fisiogyn, Setor Sul, Goiânia, ou por telemedicina para todo o Brasil. Endereço, mapa, e-mail e Instagram.",
  alternates: { canonical: "/contato" },
};

const canais = [
  { rotulo: "Consulta particular", texto: "WhatsApp da secretaria", href: whatsappLink("particular") },
  { rotulo: "Planos de saúde", texto: "WhatsApp da secretaria", href: whatsappLink("planos") },
  { rotulo: "E-mail", texto: site.email, href: `mailto:${site.email}` },
  { rotulo: "Instagram", texto: site.instagramHandle, href: site.instagram },
];

export default function ContatoPage() {
  return (
    <>
      <PageHero
        fundo="convergencia"
        semente="/contato"
        title="Contato e agendamento"
        lede="O agendamento é feito pelo WhatsApp, com a secretaria do consultório. Ela informa os horários e as condições antes de confirmar a consulta."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato" },
        ]}
      >
        <div className="botoes">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Agendar consulta
          </a>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading title="Fale com o consultório" />
        <ul className="mt-10 grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {canais.map((c) => (
            <li key={c.rotulo} className="border-t hairline">
              {/* a célula inteira é o link: alvo grande para o dedo */}
              <a
                href={c.href}
                {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="group block pt-5 pb-7"
              >
                <span className="block text-sm text-faint">{c.rotulo}</span>
                <span className="mt-1 block break-words font-semibold text-[var(--accent)] underline-offset-4 group-hover:underline">
                  {c.texto}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <SecaoDupla
        titulo="Consultório"
        apoio={
          <>
            <address className="mt-5 text-lg not-italic leading-relaxed text-muted">
              {site.address.clinic}
              <br />
              {site.address.street}
              <br />
              {site.address.cityLine}
            </address>
            <div className="botoes mt-7">
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost btn-menor"
              >
                Traçar rota
              </a>
              <Link href="/consultorio" className="btn-ghost btn-menor">
                Ver fotos
              </Link>
            </div>
          </>
        }
      >
        <iframe
          title={`Mapa da localização do consultório na ${site.address.clinic}, ${site.address.street}, ${site.address.city}`}
          src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&output=embed`}
          className="mapa h-[360px] w-full rounded-xl border hairline lg:h-[400px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </SecaoDupla>

      <SecaoDupla titulo="Telemedicina">
        <p className="max-w-[65ch] text-lg leading-relaxed text-muted">
          Consulta por vídeo para todo o Brasil. O link chega depois do agendamento, e as
          receitas e os pedidos de exame têm assinatura digital.{" "}
          <Link href="/telemedicina" className="text-[var(--accent)] underline underline-offset-4">
            Como funciona a teleconsulta
          </Link>
          .
        </p>
      </SecaoDupla>

      <GoogleReviews className="mt-28" />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato" },
        ])}
      />
    </>
  );
}
