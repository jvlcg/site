import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { CtaSection } from "@/components/ui/CtaSection";
import { ListaComMargem, type ItemComMargem } from "@/components/ui/ListaDeFios";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { publicationsByType } from "@/lib/publications";
import { JsonLd, breadcrumbSchema, medicalWebPageSchema } from "@/lib/schema";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Formação, pesquisa e publicações",
  description:
    "Medicina pela PUC-GO com Magna Cum Laude, pesquisa em dor e intervenção guiada por imagem, publicações científicas e certificação ACLS em emergência.",
  alternates: { canonical: "/sobre" },
};

const trajetoria: ItemComMargem[] = [
  {
    margem: "2020 a 2025",
    title: "Graduação em Medicina, PUC Goiás",
    text: "Concluída com distinção Magna Cum Laude (prata em mérito acadêmico). Diretor acadêmico da Liga de Cirurgia do Trauma e organizador de eventos e ações sociais.",
  },
  {
    margem: "2020 e 2021",
    title: "Início na pesquisa clínica",
    text: "Primeiros estudos em intervenção guiada por ultrassom para dor (bloqueios ecoguiados), apresentados em congressos da SBOT e da SBUS. Voluntário na campanha de vacinação contra a COVID-19.",
  },
  {
    margem: "2022 a 2024",
    title: "Produção científica e extensão",
    text: "Publicações e apresentações em dor, trauma e anestesia regional. Projeto comunitário premiado em 2º lugar no I Fórum de Extensão do curso de Medicina da PUC Goiás.",
  },
  {
    margem: "2024 e 2025",
    title: "Internato médico",
    text: "Dois anos de plantões na rede pública de saúde de Goiás, incluindo o Hospital Estadual Dr. Alberto Rassi (HGG). Rodízio supervisionado por clínica médica, cirurgia, pediatria, ginecologia e obstetrícia, saúde coletiva e urgência.",
  },
  {
    margem: "2025",
    title: "Registro médico e certificações",
    text: "Registro no Conselho Regional de Medicina de Goiás (CRM-GO 38508). Certificação ACLS pela American Heart Association, formação em revisão por pares pela Elsevier e atuação como revisor do periódico Clinics.",
  },
  {
    margem: "Hoje",
    title: "Consultório",
    text: "Atendimento em clínica médica e medicina esportiva na Clínica Fisiogyn, em Goiânia, e por telemedicina para todo o Brasil.",
  },
];

/* Sai do Lattes, em `lib/publications.ts`. Já houve aqui uma segunda lista,
   escrita à mão, com títulos diferentes dos da página de artigos. */
const publicadas: ItemComMargem[] = [
  ...publicationsByType("artigo"),
  ...publicationsByType("livro"),
  ...publicationsByType("capitulo"),
].map((p) => ({ margem: String(p.year), title: p.title, local: p.venue }));

const LINK = "text-[var(--accent)] underline underline-offset-4";

export default function SobrePage() {
  return (
    <>
      <PageHero
        fundo="espiral"
        semente="/sobre"
        title="Dr. José Victor Lisboa Cardoso Gomes"
        lede="Médico pela PUC Goiás, com pesquisa publicada em dor, intervenção guiada por imagem e trauma. Atende em clínica médica e medicina esportiva, em Goiânia e por telemedicina."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Sobre", path: "/sobre" },
        ]}
        foto={{
          src: "/images/dr-na-poltrona.jpg",
          alt: "Dr. José Victor sentado em uma poltrona, de terno",
          width: 1300,
          height: 1950,
        }}
      >
        <p className="flex flex-wrap gap-x-6 gap-y-1.5 text-muted">
          <span>{site.crm}</span>
          <a href={site.sameAs[0]} target="_blank" rel="noopener noreferrer" className={LINK}>
            Currículo Lattes
          </a>
          <a href={site.sameAs[1]} target="_blank" rel="noopener noreferrer" className={LINK}>
            ORCID
          </a>
        </p>
      </PageHero>

      <SecaoDupla titulo="Apresentação" className="">
        <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-muted">
          <p>
            Minha trajetória começou cedo na pesquisa. Ainda na graduação, participei de
            estudos sobre dor crônica e procedimentos guiados por ultrassom, apresentados em
            congressos nacionais e internacionais.
          </p>
          <p>
            Essa base define como atendo hoje: leitura crítica da literatura, protocolos
            claros e decisões tomadas junto com o paciente. Sou adepto da terapia com cannabis
            medicinal quando há indicação clínica, e aplico a ela o mesmo rigor: indicação,
            segurança e evidência avaliadas caso a caso, sem promessas.
          </p>
          <p>
            Na clínica médica e na medicina esportiva, meu papel é reunir o que se sabe sobre a
            sua saúde num lugar só: investigar, prevenir e acompanhar, em Goiânia ou por
            telemedicina.
          </p>
          <p>
            Fora do consultório, sou escritor e poeta. Assino um capítulo e a organização de um
            livro da área médica, e escrevo poesia desde a adolescência. Os{" "}
            <Link href="/poemas" className={LINK}>
              poemas
            </Link>{" "}
            ficam em uma página à parte: é escrita pessoal, sem relação com a prática clínica.
          </p>
        </div>
      </SecaoDupla>

      <SecaoDupla faixa titulo="Trajetória">
        <ListaComMargem itens={trajetoria} />
      </SecaoDupla>

      {/*
        O voluntariado sai daqui, e não do menu do topo: quem chega até as
        publicações é justamente quem quer saber quem atende, e era o único
        leitor que não tinha como chegar lá.
      */}
      <SecaoDupla
        titulo="Publicações"
        lede="Artigos em periódicos, um livro organizado e um capítulo. Os trabalhos de congresso estão na página de artigos científicos."
        apoio={
          <div className="botoes mt-7">
            <Link href="/artigos" className="btn-ghost btn-menor">
              Artigos científicos
            </Link>
            <Link href="/voluntariado" className="btn-ghost btn-menor">
              Projetos voluntários
            </Link>
          </div>
        }
      >
        <ListaComMargem itens={publicadas} largura="4rem" />
      </SecaoDupla>

      <CtaSection
        message="Olá! Li sobre a trajetória do Dr. José Victor no site e gostaria de agendar uma consulta."
      />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Sobre", path: "/sobre" },
          ]),
          medicalWebPageSchema({
            title: "Sobre o Dr. José Victor Lisboa Cardoso Gomes",
            description: metadata.description as string,
            path: "/sobre",
          }),
        ]}
      />
    </>
  );
}
