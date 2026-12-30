import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { GoogleRating } from "@/components/ui/GoogleRating";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contato e agendamento em Goiânia",
  description:
    "Agende sua consulta na Clínica Fisiogyn, Setor Sul, Goiânia-GO, ou por telemedicina para todo o Brasil. Agendamento pelo WhatsApp, sem espera na linha.",
  alternates: { canonical: "/contato" },
};

const canais = [
  { rotulo: "WhatsApp, particular", texto: "Agendar com o Dr. José Victor", href: whatsappLink("particular") },
  { rotulo: "WhatsApp, planos de saúde", texto: "Falar com a secretaria", href: whatsappLink("planos") },
  { rotulo: "E-mail", texto: site.email, href: `mailto:${site.email}` },
  { rotulo: "Instagram", texto: site.instagramHandle, href: site.instagram },
];

export default function ContatoPage() {
  return (
    <>
      <PageHero
        fundo="convergencia"
        semente="/contato"
        eyebrow="Contato"
        title={
          <>
            Vamos começar?
          </>
        }
        lede="O agendamento é feito diretamente pelo WhatsApp — resposta humana, sem robôs de triagem intermináveis."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato" },
        ]}
      >
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Agendar pelo WhatsApp
        </a>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <ul className="grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {canais.map((c) => (
            <li key={c.rotulo} className="border-t hairline pt-4 pb-7">
              <p className="text-sm text-faint">{c.rotulo}</p>
              <a
                href={c.href}
                {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="mt-0.5 inline-block break-words font-semibold underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
              >
                {c.texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="space-y-10">
            <div>
              <h2 className="font-display text-2xl font-medium">Consultório presencial</h2>
              <address className="mt-3 not-italic leading-relaxed text-muted">
                {site.address.clinic}
                <br />
                {site.address.street}
                <br />
                {site.address.city} – {site.address.state}, CEP {site.address.zip}
              </address>
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
              >
                Abrir no Google Maps
              </a>
            </div>
            <div>
              <h2 className="font-display text-2xl font-medium">Telemedicina</h2>
              <p className="mt-3 leading-relaxed text-muted">
                Consultas por vídeo para todo o Brasil, com link seguro enviado após o
                agendamento e documentos assinados digitalmente.
              </p>
              <Link
                href="/telemedicina"
                className="mt-3 inline-block font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
              >
                Como funciona
              </Link>
            </div>
          </div>
          <iframe
            title={`Mapa da localização do consultório na ${site.address.clinic}, ${site.address.street}, ${site.address.city}`}
            src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&output=embed`}
            className="h-[360px] w-full rounded-xl border hairline lg:h-full lg:min-h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <GoogleRating className="mt-16" />
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato" },
        ])}
      />
    </>
  );
}
