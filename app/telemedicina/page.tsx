import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ListaDeFios, ListaSimples } from "@/components/ui/ListaDeFios";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SecaoPerguntas, type FaqItem } from "@/components/ui/FaqAccordion";
import { CtaSection } from "@/components/ui/CtaSection";
import { PortraitSection } from "@/components/ui/PortraitSection";
import { JsonLd, breadcrumbSchema, faqSchema, medicalWebPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Telemedicina para todo o Brasil",
  description:
    "Teleconsulta por vídeo: agendamento pelo WhatsApp, privacidade e prescrição digital válida em todo o território nacional. Como funciona, passo a passo.",
  alternates: { canonical: "/telemedicina" },
};

const steps = [
  {
    title: "Agende pelo WhatsApp",
    text: "Você fala com o consultório, escolhe data e horário e recebe as orientações de preparo — tudo em poucos minutos.",
  },
  {
    title: "Receba o link seguro",
    text: "Antes da consulta, você recebe o link da videochamada. Basta um celular ou computador com câmera e internet estável.",
  },
  {
    title: "Consulta por vídeo",
    text: "Conversa detalhada, análise de exames e plano de conduta explicado com clareza.",
  },
  {
    title: "Documentos digitais",
    text: "Prescrições, solicitações de exames e atestados são emitidos com assinatura digital certificada, válida em farmácias e laboratórios de todo o Brasil.",
  },
];

const benefits = [
  "Atendimento de qualquer cidade do Brasil, sem deslocamento",
  "Continuidade do acompanhamento em viagens ou mudanças",
  "Prescrição digital aceita em todo o território nacional",
  "Privacidade e sigilo médico garantidos, conforme LGPD e Código de Ética Médica",
];

const faq: FaqItem[] = [
  {
    question: "Teleconsulta é permitida e regulamentada?",
    answer:
      "Sim. A telemedicina é regulamentada no Brasil pelo Conselho Federal de Medicina, com validade em todo o território nacional. A teleconsulta segue os mesmos deveres éticos da consulta presencial, incluindo sigilo e registro em prontuário.",
  },
  {
    question: "A prescrição online funciona na farmácia?",
    answer:
      "Sim. As prescrições são emitidas com assinatura digital certificada (padrão ICP-Brasil) e podem ser validadas eletronicamente por qualquer farmácia do país. O mesmo vale para solicitações de exames e atestados.",
  },
  {
    question: "E se o meu caso precisar de avaliação presencial?",
    answer:
      "A honestidade clínica vem primeiro: se durante a teleconsulta ficar claro que o seu caso exige exame físico, você será orientado a agendar atendimento presencial em Goiânia ou com um serviço de referência na sua cidade.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "As condições de pagamento são informadas no agendamento pelo WhatsApp, antes da confirmação da consulta, com total transparência.",
  },
];

export default function TelemedicinaPage() {
  return (
    <>
      <PageHero
        fundo="varredura"
        semente="/telemedicina"
        eyebrow="Telemedicina"
        title={
          <>
            O consultório onde você estiver
          </>
        }
        lede="Consulta por vídeo com tempo de escuta, análise dos seus exames e documentos digitais válidos em todo o Brasil. Se o caso pedir exame físico, você é orientado a vir ao consultório."
        scene="particles"
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Telemedicina", path: "/telemedicina" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading title="Como funciona a teleconsulta" />
        <ListaDeFios itens={steps} colunas={4} numerada className="mt-10" />
      </section>

      <SecaoDupla faixa titulo="Distância não precisa ser barreira para um bom acompanhamento">
        <ListaSimples itens={benefits} />
      </SecaoDupla>

      <PortraitSection
        title={
          <>
            Atenção integral pela tela
          </>
        }
        lede="A teleconsulta não é uma versão reduzida do atendimento: é a mesma anamnese detalhada, a mesma análise de exames e o mesmo tempo dedicado a explicar o raciocínio clínico. Muda apenas o meio — e, quando o seu caso exigir exame físico, você será orientado a fazê-lo presencialmente."
        image="/images/dr-terno-punho.jpg"
        alt="Dr. José Victor em traje social, sorrindo, ajustando o punho da camisa"
      />

      <SecaoPerguntas titulo="Dúvidas comuns" itens={faq} />

      <CtaSection
        title="Agende sua teleconsulta"
        lede="Atendimento por vídeo para todo o Brasil, com agendamento direto pelo WhatsApp."
        message="Olá! Gostaria de agendar uma teleconsulta com o Dr. José Victor."
      />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Telemedicina", path: "/telemedicina" },
          ]),
          medicalWebPageSchema({
            title: "Telemedicina",
            description: metadata.description as string,
            path: "/telemedicina",
          }),
          faqSchema(faq),
        ]}
      />
    </>
  );
}
