import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaSection } from "@/components/ui/CtaSection";
import { ListaDeFios } from "@/components/ui/ListaDeFios";
import { PortraitSection } from "@/components/ui/PortraitSection";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { JsonLd, breadcrumbSchema, medicalWebPageSchema } from "@/lib/schema";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Formação, pesquisa e publicações",
  description:
    "Medicina pela PUC-GO com Magna Cum Laude, pesquisa em dor e intervenção guiada por imagem, publicações científicas e certificação ACLS em emergência.",
  alternates: { canonical: "/sobre" },
};

const timeline = [
  {
    period: "2020 — 2025",
    title: "Graduação em Medicina — PUC Goiás",
    text: "Formação médica concluída com a honraria Magna Cum Laude (Prata em Mérito Acadêmico). Diretor acadêmico da Liga de Cirurgia do Trauma e organizador de eventos e ações sociais.",
  },
  {
    period: "2020 — 2021",
    title: "Início na pesquisa clínica",
    text: "Primeiros estudos em intervenção guiada por ultrassom para dor (bloqueios ecoguiados), apresentados em congressos da SBOT e da SBUS. Voluntário na campanha de vacinação contra a COVID-19.",
  },
  {
    period: "2022 — 2024",
    title: "Produção científica e extensão",
    text: "Publicações e apresentações em dor, trauma e anestesia regional; projeto comunitário premiado em 2º lugar no I Fórum de Extensão de Medicina da PUC-GO; internato com estágios hospitalares, incluindo o Hospital Estadual Dr. Alberto Rassi (HGG).",
  },
  {
    period: "2025",
    title: "Registro médico e certificações",
    text: "Registro no Conselho Regional de Medicina de Goiás (CRM-GO 38508). Certificação ACLS pela American Heart Association, formação em revisão por pares pela Elsevier e atuação como revisor do periódico Clinics.",
  },
  {
    period: "Hoje",
    title: "Prática clínica integrada",
    text: "Atendimento em clínica médica e medicina esportiva na Clínica Fisiogyn, em Goiânia, e por telemedicina para todo o Brasil — unindo tecnologia, dados e medicina baseada em evidências.",
  },
];

const publications = [
  {
    title:
      "Carpal tunnel syndrome: a systematic review of conservative and surgical treatments on pain and functional recovery",
    venue: "Revista Eletrônica Acervo em Saúde, 2025",
  },
  {
    title:
      "Perfil farmacológico e papel da ketamina na redução da dor crônica após procedimentos cirúrgicos — revisão sistemática",
    venue: "Studies in Health Sciences, 2025",
  },
  {
    title:
      "Anestesia locorregional em pediatria: avaliação de riscos e benefícios em procedimentos ambulatoriais",
    venue: "Studies in Health Sciences, 2025",
  },
  {
    title:
      "Relação entre anestesia espinhal e parada cardiorrespiratória — revisão sistemática",
    venue: "Studies in Health Sciences, 2025",
  },
  {
    title:
      "Approach with ultrasound-guided piriformis blocks for pain relief and confirmation of the clinical diagnosis of deep gluteal pain",
    venue: "Revista Brasileira de Ultrassonografia, 2021",
  },
  {
    title:
      "Estudo retrospectivo dos últimos 100 casos de bloqueio ecoguiado lombar para facetas e ramos mediais em clínica de referência em Goiânia",
    venue: "Revista Brasileira de Ultrassonografia, 2021",
  },
  {
    title:
      "Impacto da simulação em cirurgia de trauma na formação médica — capítulo em “A Medicina do Futuro: Uma Revisão Multidisciplinar”",
    venue: "Editora Health, 2024",
  },
  {
    title:
      "Trauma, Cirurgia e Medicina Intensiva: Teoria e Prática — Edição I (coautoria/organização)",
    venue: "2024",
  },
];

const values = [
  {
    title: "Evidência antes de tendência",
    text: "Toda conduta nasce da literatura científica atual — revisões sistemáticas, diretrizes e leitura crítica fazem parte da rotina do consultório.",
  },
  {
    title: "Tempo de escuta",
    text: "Consulta com espaço real para a sua história. Diagnóstico bom começa com anamnese bem feita, não com pressa.",
  },
  {
    title: "Transparência",
    text: "Você entende o raciocínio por trás de cada decisão: opções, alternativas, custos e limites do que a medicina pode oferecer.",
  },
  {
    title: "Tecnologia a favor do cuidado",
    text: "Documentação estruturada, protocolos assistidos e acompanhamento digital — dados organizados para decisões clínicas melhores.",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHero
        fundo="espiral"
        semente="/sobre"
        eyebrow="Sobre"
        title={
          <>
            Dr. José Victor{" "}
            Lisboa Cardoso Gomes
          </>
        }
        lede="Médico pela PUC Goiás (Magna Cum Laude), pesquisador com publicações em dor, intervenção guiada por imagem e trauma. Clínica médica e medicina esportiva — em Goiânia e por telemedicina."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Sobre", path: "/sobre" },
        ]}
      />

      {/* Bio + foto */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[24rem_1fr] lg:gap-20">
          <div className="w-full max-w-md lg:sticky lg:top-28">
            <Image
              src="/images/dr-jose-victor-jaleco-2.jpg"
              alt="Dr. José Victor de jaleco com o brasão da PUC Goiás"
              width={600}
              height={900}
              sizes="(min-width: 1024px) 384px, (min-width: 640px) 448px, 92vw"
              priority
              className="h-auto w-full rounded-xl"
            />
            <p className="mt-4 text-muted">
              {site.crm} ·{" "}
              <a
                href={site.sameAs[0]}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] underline underline-offset-4"
              >
                Currículo Lattes
              </a>{" "}
              ·{" "}
              <a
                href={site.sameAs[1]}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] underline underline-offset-4"
              >
                ORCID
              </a>
            </p>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <Reveal as="p">
              Sou médico formado pela Pontifícia Universidade Católica de Goiás, com
              perfil clínico-analítico e uma convicção simples:{" "}
              <strong className="text-[var(--fg)]">
                boa medicina é ciência aplicada com atenção genuína à pessoa
              </strong>
              . Minha trajetória começou cedo na pesquisa — ainda na graduação,
              participei de estudos sobre dor crônica e procedimentos guiados por
              ultrassom apresentados em congressos nacionais e internacionais.
            </Reveal>
            <Reveal as="p" delay={80}>
              Essa base científica define como atendo hoje: leitura crítica da
              literatura, protocolos claros e decisões compartilhadas. Sou adepto da
              terapia com cannabis medicinal quando há indicação clínica, e aplico a
              ela o mesmo rigor — indicação, segurança e evidência avaliadas caso a
              caso, sem promessas e sem modismos.
            </Reveal>
            <Reveal as="p" delay={160}>
              Na clínica médica e na medicina esportiva, meu papel é ser o ponto de
              integração da sua saúde: investigar a fundo, prevenir com estratégia e
              acompanhar de perto — presencialmente em Goiânia ou por telemedicina, com
              a mesma qualidade de atenção.
            </Reveal>
            <Reveal as="p" delay={240}>
              Fora do consultório, sou{" "}
              <strong className="text-[var(--fg)]">escritor e poeta</strong>. Assino
              capítulos e organização de obras acadêmicas na área médica e escrevo
              poesia desde a adolescência — textos publicados de forma independente e
              reunidos aqui em{" "}
              <Link
                href="/poemas"
                className="text-[var(--accent)] underline underline-offset-4"
              >
                uma página à parte
              </Link>
              . É escrita pessoal, sem relação com a prática clínica, mas vem do mesmo
              lugar: o hábito de olhar de perto e nomear com precisão.
            </Reveal>

            {/* h2, e não h3: nada de h2 vem antes nesta página, e pular nível
                quebra a navegação por títulos de quem usa leitor de tela. */}
            <ListaDeFios itens={values} titulo="h2" className="pt-6 text-base" />
          </div>
        </div>
      </section>

      <SecaoDupla faixa titulo="Da pesquisa ao consultório">
        <ol>
          {timeline.map((item) => (
            <li
              key={item.period}
              className="grid gap-x-8 gap-y-1 border-t hairline pt-5 pb-8 sm:grid-cols-[8rem_1fr]"
            >
              <p className="font-mono-tech font-semibold text-[var(--accent)] sm:pt-1">{item.period}</p>
              <div>
                <h3 className="font-display text-[1.45rem] font-medium leading-snug">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </SecaoDupla>

      {/* Publicações */}
      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Publicações selecionadas"
          lede="Artigos em periódicos, capítulo de livro e livro organizado. A lista com os trabalhos de congresso está na página de artigos científicos."
        />
        <ul className="mt-10 grid sm:grid-cols-2 sm:gap-x-16">
          {publications.map((pub) => (
            <li key={pub.title} className="border-t hairline pt-5 pb-7">
              <p className="font-display text-xl font-medium leading-snug">{pub.title}</p>
              <p className="mt-1.5 text-sm text-faint">{pub.venue}</p>
            </li>
          ))}
        </ul>
        {/*
          O voluntariado sai daqui, e não do menu do topo.

          É a continuação natural desta seção: internato, extensão premiada e
          liga acadêmica já aparecem no currículo acima, e a página de projetos
          voluntários é onde isso está contado por inteiro. Quem chega até as
          publicações é justamente quem quer saber quem atende — e era o único
          leitor que não tinha como chegar lá.
        */}
        <Reveal className="botoes mt-6">
          <Link href="/artigos" className="btn-ghost text-sm">
            Todos os artigos científicos
          </Link>
          <a
            href={site.sameAs[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-sm"
          >
            Currículo Lattes
          </a>
          <Link href="/voluntariado" className="btn-ghost text-sm">
            Projetos voluntários
          </Link>
        </Reveal>
      </section>

      <PortraitSection
        title="Ciência de ponta, relação humana"
        lede="Tecnologia, dados e evidência existem para servir a um propósito simples: você se sentir ouvido, entender o que está acontecendo com a sua saúde e saber exatamente qual é o próximo passo."
        image="/images/dr-jose-victor-perfil-sorriso.jpg"
        alt="Dr. José Victor sorrindo, de perfil, em traje social"
        reverse
      />

      <CtaSection
        title="Vamos conversar sobre a sua saúde?"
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
