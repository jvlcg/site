import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ListaDeFios } from "@/components/ui/ListaDeFios";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { CtaSection } from "@/components/ui/CtaSection";
import { fotoDa, galeria, galleryImageUrls } from "@/lib/gallery";
import { site, whatsappLink } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, medicalWebPageSchema } from "@/lib/schema";

const fachada = { ...fotoDa("fachada"), legenda: "Fachada, na Rua 94" };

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

const clinica = [
  {
    title: "Como chegar",
    text: "Setor Sul, na região central de Goiânia, com acesso pela Praça Cívica, pelo Setor Oeste e pela Avenida 85.",
  },
  {
    title: "Hora marcada",
    text: "O atendimento é feito com horário reservado, combinado com a secretaria pelo WhatsApp.",
  },
  {
    title: "Exames de imagem",
    text: "A clínica tem sala de raio X no mesmo endereço.",
  },
  {
    title: "Ar-condicionado",
    text: "Na sala de espera e nos consultórios.",
  },
];

const mapEmbed = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&output=embed`;

const mensagem =
  "Olá! Vi as fotos do consultório no site e gostaria de agendar uma consulta presencial em Goiânia.";

export default function ConsultorioPage() {
  return (
    <>
      <PageHero
        fundo="respiro"
        semente="/consultorio"
        title="Consultório em Goiânia"
        lede="Atendimento presencial na Clínica Fisiogyn, na Rua 94, Setor Sul, com sala de raio X no mesmo endereço."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Consultório", path: "/consultorio" },
        ]}
        foto={fachada}
      >
        <div className="botoes">
          <a href={whatsappLink("particular", mensagem)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Agendar consulta
          </a>
          <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            Como chegar
          </a>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading title="Como é a clínica" />
        <ListaDeFios itens={clinica} className="mt-10" />
      </section>

      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <SectionHeading title="Fotos do consultório" lede="Toque em uma foto para ver em tela cheia." />
        <div className="mt-10">
          <PhotoGallery photos={galeria} />
        </div>
      </section>

      <SecaoDupla
        titulo="Localização"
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
            </div>
          </>
        }
      >
        <iframe
          title={`Mapa da localização do consultório na ${site.address.clinic}, ${site.address.street}, ${site.address.city}`}
          src={mapEmbed}
          className="mapa h-[360px] w-full rounded-xl border hairline lg:h-[440px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </SecaoDupla>

      <CtaSection
        title="Agende sua consulta em Goiânia"
        lede="O horário é combinado pelo WhatsApp, com a secretaria. Quem mora longe pode ser atendido por telemedicina."
        message={mensagem}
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
