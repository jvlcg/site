import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { CtaSection } from "@/components/ui/CtaSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { fotoDa, galeria, galleryImageUrls } from "@/lib/gallery";
import { site, whatsappLink } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, medicalWebPageSchema } from "@/lib/schema";

const fachada = fotoDa("fachada");

export const metadata: Metadata = {
  title: "Consultório em Goiânia — Setor Sul",
  description:
    "O consultório na Clínica Fisiogyn, Rua 94, Setor Sul, Goiânia: fotos da estrutura, localização no mapa e como chegar. Particular e por telemedicina.",
  alternates: { canonical: "/consultorio" },
  openGraph: {
    title: "Consultório em Goiânia — Setor Sul | Dr. José Victor",
    description:
      "Fotos da estrutura, localização no mapa e como chegar ao consultório na Rua 94, Setor Sul, Goiânia.",
    images: [{ url: "/images/clinica/fachada.jpg", width: 1600, height: 1067, alt: fachada.alt }],
  },
};

const comodidades = [
  { title: "Fácil acesso", text: "Setor Sul, região central de Goiânia, com estacionamento nas proximidades." },
  { title: "Ambiente climatizado", text: "Recepção e consultórios confortáveis, pensados para uma espera tranquila." },
  { title: "Apoio diagnóstico", text: "A clínica dispõe de estrutura de exames de imagem no mesmo endereço." },
  { title: "Horário reservado", text: "Agenda organizada para que a sua consulta tenha o tempo que ela precisa." },
];

const mapEmbed = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&output=embed`;

export default function ConsultorioPage() {
  return (
    <>
      <PageHero
        fundo="respiro"
        semente="/consultorio"
        eyebrow="Unidade presencial"
        title={
          <>
            O consultório em Goiânia
          </>
        }
        lede="Atendimento presencial na Clínica Fisiogyn, na Rua 94, Setor Sul — estrutura completa, ambiente tranquilo e uma consulta com o tempo que a sua saúde merece."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Consultório", path: "/consultorio" },
        ]}
      >
        <MagneticButton>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Agendar consulta presencial
          </a>
        </MagneticButton>
      </PageHero>

      {/* Fachada inteira, para reconhecer o lugar ao chegar */}
      <section className="mx-auto grid max-w-7xl items-center gap-x-14 gap-y-10 px-5 sm:px-8 lg:grid-cols-[7fr_5fr]">
        <figure>
          <Image
            src={fachada.src}
            alt={fachada.alt}
            width={fachada.width}
            height={fachada.height}
            priority
            sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 92vw"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-2.5 text-sm text-faint">
            Clínica Fisiogyn · {site.address.street} · {site.address.city}
          </figcaption>
        </figure>
        <div>
          <h2 className="display-apple text-[1.9rem] sm:text-[2.3rem]">Como é a clínica</h2>
          <dl className="mt-6 border-t hairline">
            {comodidades.map((c) => (
              <div key={c.title} className="border-b hairline py-4">
                <dt className="font-semibold">{c.title}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Conheça o espaço antes de chegar"
          lede="Toque em uma foto para ver em tela cheia."
        />
        <div className="mt-10">
          <PhotoGallery photos={galeria} />
        </div>
      </section>

      {/* Localização */}
      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              title="Localização"
              lede="Estamos no Setor Sul, uma das regiões mais centrais de Goiânia — com acesso rápido a partir da Praça Cívica, do Setor Oeste e da Av. 85."
            />
            <address className="mt-8 space-y-2 not-italic leading-relaxed text-muted">
              <p className="font-display text-lg font-semibold text-[var(--fg)]">
                {site.address.clinic}
              </p>
              <p>{site.address.street}</p>
              <p>
                {site.address.city} – {site.address.stateName}
              </p>
              <p>CEP {site.address.zip}</p>
            </address>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Agendar minha consulta
                </a>
              </MagneticButton>
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Traçar rota ↗
              </a>
            </div>
          </div>

          <Reveal delay={100} className="glass overflow-hidden rounded-3xl p-2">
            <iframe
              title={`Mapa da localização do consultório na ${site.address.clinic}, ${site.address.street}, ${site.address.city}`}
              src={mapEmbed}
              className="h-[440px] w-full rounded-3xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>

      <CtaSection
        title="Prefere ser atendido presencialmente?"
        lede="Escolha o melhor horário e venha nos visitar no Setor Sul. Se preferir, também atendo por telemedicina para todo o Brasil."
        message="Olá! Vi as fotos do consultório no site e gostaria de agendar uma consulta presencial em Goiânia."
      />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Consultório", path: "/consultorio" },
          ]),
          medicalWebPageSchema({
            title: "Consultório em Goiânia — Setor Sul",
            description: metadata.description as string,
            path: "/consultorio",
          }),
          {
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: `Estrutura do consultório do ${site.shortName} em ${site.address.city}`,
            about: { "@id": `${site.url}/#clinic` },
            image: galleryImageUrls(),
          },
          {
            "@context": "https://schema.org",
            "@type": "Place",
            name: `${site.address.clinic} — consultório do ${site.shortName}`,
            address: {
              "@type": "PostalAddress",
              streetAddress: site.address.street,
              addressLocality: site.address.city,
              addressRegion: site.address.stateName,
              postalCode: site.address.zip,
              addressCountry: site.address.country,
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: site.geo.lat,
              longitude: site.geo.lng,
            },
            hasMap: site.address.mapsUrl,
            photo: galleryImageUrls().slice(0, 6),
          },
        ]}
      />
    </>
  );
}
