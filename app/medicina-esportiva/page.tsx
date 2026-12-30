import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ListaDeFios, ListaSimples, type ItemDeFio } from "@/components/ui/ListaDeFios";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SecaoPerguntas, type FaqItem } from "@/components/ui/FaqAccordion";
import { CtaSection } from "@/components/ui/CtaSection";
import { MaterialGratuito } from "@/components/ui/MaterialGratuito";
import { JsonLd, breadcrumbSchema, faqSchema, medicalWebPageSchema, serviceSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Medicina esportiva e performance, Goiânia",
  description:
    "Avaliação clínica de quem treina, em Goiânia: manejo de dor, retorno seguro ao esporte, prevenção de lesões e saúde para performance sustentável.",
  alternates: { canonical: "/medicina-esportiva" },
};

const services: ItemDeFio[] = [
  {
    title: "Avaliação antes de treinar",
    text: "Liberação clínica para começar ou intensificar os treinos, com avaliação do risco cardiovascular e metabólico.",
  },
  {
    title: "Investigação da dor",
    text: (
      <>
        De onde vem a dor muscular ou articular e como tratar. É o assunto que o Dr. José
        Victor pesquisa desde a graduação, com estudos reunidos em{" "}
        <Link href="/artigos" className="text-[var(--accent)] underline underline-offset-4">
          artigos científicos
        </Link>
        .
      </>
    ),
  },
  {
    title: "Retorno ao esporte",
    text: "Volta planejada depois de lesão, cirurgia ou tempo parado, junto com a fisioterapia e a educação física, com critérios definidos para avançar.",
  },
  {
    title: "Saúde de quem treina",
    text: "Sono, recuperação, exames e condições clínicas que limitam o rendimento. Hormônio, só com indicação clínica.",
  },
];

const forWhom = [
  "Quem pratica esporte por lazer e quer treinar com segurança",
  "Praticantes de musculação, corrida, crossfit e esportes de resistência",
  "Quem volta ao exercício depois de lesão, cirurgia ou muito tempo parado",
  "Quem tem uma dor que volta a cada treino",
];

const faq: FaqItem[] = [
  {
    question: "Medicina esportiva é só para atleta profissional?",
    answer:
      "Não. A maior parte dos pacientes pratica esporte por lazer e quer evoluir sem se machucar. A avaliação identifica riscos, organiza os exames e conversa com o trabalho do treinador e do fisioterapeuta.",
  },
  {
    question: "O médico prescreve hormônio para performance?",
    answer:
      "Não. Prescrever anabolizante ou hormônio com finalidade estética ou de rendimento, sem indicação clínica, é vedado pelas normas médicas brasileiras. O trabalho é com saúde, treino, sono e alimentação.",
  },
  {
    question: "Como é investigada a dor que aparece no treino?",
    answer:
      "Com consulta detalhada e exame clínico, seguidos de exames de imagem quando indicados. O plano pode envolver ajuste de carga, fisioterapia, medicação e reavaliações programadas.",
  },
  {
    question: "Dá para ser atendido por telemedicina?",
    answer:
      "Sim, para a avaliação inicial, a leitura de exames e o acompanhamento. Quando o exame físico é necessário, a consulta é marcada no consultório, em Goiânia.",
  },
];

const mensagem = "Olá! Gostaria de agendar uma avaliação de medicina esportiva com o Dr. José Victor.";

export default function MedicinaEsportivaPage() {
  return (
    <>
      <PageHero
        fundo="pulso"
        semente="/medicina-esportiva"
        title="Medicina esportiva"
        lede="Avaliação para treinar com segurança, investigação de dor e planejamento da volta ao esporte depois de uma lesão."
        scene="wave"
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Medicina esportiva", path: "/medicina-esportiva" },
        ]}
        foto={{
          src: "/images/dr-camisa-azul.jpg",
          alt: "Dr. José Victor sorrindo, de camisa azul e gravata",
          width: 1300,
          height: 1950,
        }}
      >
        <div className="botoes">
          <a href={whatsappLink("particular", mensagem)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Agendar consulta
          </a>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading title="O que é atendido" />
        <ListaDeFios itens={services} className="mt-10" />
      </section>

      <SecaoDupla faixa titulo="Para quem é">
        <ListaSimples itens={forWhom} />
      </SecaoDupla>

      <SecaoPerguntas itens={faq} />

      {/*
        O material vem depois das perguntas frequentes e antes do convite para
        agendar. Quem chegou até aqui leu a página inteira — é o ponto em que
        oferecer algo de graça soa como continuação, e não como pedágio.
      */}
      <MaterialGratuito />

      <CtaSection message={mensagem} />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Medicina esportiva", path: "/medicina-esportiva" },
          ]),
          medicalWebPageSchema({
            title: "Medicina esportiva",
            description: metadata.description as string,
            path: "/medicina-esportiva",
          }),
          serviceSchema({
            name: "Medicina esportiva",
            description:
              "Avaliação clínica de quem treina, manejo de dor, prevenção de lesões e retorno seguro ao esporte.",
            path: "/medicina-esportiva",
          }),
          faqSchema(faq),
        ]}
      />
    </>
  );
}
