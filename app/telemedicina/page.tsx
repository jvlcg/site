import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ListaComMargem, ListaSimples } from "@/components/ui/ListaDeFios";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { SecaoPerguntas, type FaqItem } from "@/components/ui/FaqAccordion";
import { CtaSection } from "@/components/ui/CtaSection";
import { JsonLd, breadcrumbSchema, faqSchema, medicalWebPageSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Telemedicina para todo o Brasil",
  description:
    "Teleconsulta por vídeo: agendamento pelo WhatsApp, privacidade e prescrição digital válida em todo o território nacional. Como funciona, passo a passo.",
  alternates: { canonical: "/telemedicina" },
};

const steps = [
  {
    title: "Agende pelo WhatsApp",
    text: "A secretaria combina data e horário com você e envia as orientações de preparo.",
  },
  {
    title: "Receba o link",
    text: "Antes da consulta chega o link da videochamada. Basta um celular ou computador com câmera e internet estável.",
  },
  {
    title: "Faça a consulta por vídeo",
    text: "Conversa detalhada, análise dos exames e plano explicado passo a passo.",
  },
  {
    title: "Receba os documentos",
    text: "Receitas, pedidos de exame e atestados chegam com assinatura digital certificada, válida em farmácias e laboratórios de todo o Brasil.",
  },
];

const quandoAjuda = [
  "Acompanhamento de condições crônicas já em tratamento",
  "Revisão de exames e ajuste de medicação",
  "Orientação sobre sono, ansiedade e hábitos",
  "Consultas de quem viaja muito ou mudou de cidade",
];

const faq: FaqItem[] = [
  {
    question: "A teleconsulta é regulamentada?",
    answer:
      "Sim. O Conselho Federal de Medicina regulamenta a telemedicina no Brasil. A teleconsulta segue os mesmos deveres éticos da consulta presencial, com sigilo e registro em prontuário.",
  },
  {
    question: "A receita digital vale na farmácia?",
    answer:
      "Sim. As receitas têm assinatura digital certificada, no padrão ICP\u2011Brasil, e a farmácia confere a validade pela internet. O mesmo vale para pedidos de exame e atestados.",
  },
  {
    question: "E se o meu caso precisar de exame físico?",
    answer:
      "Você é orientado a marcar uma consulta presencial em Goiânia ou a procurar um serviço na sua cidade.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "A secretaria informa as condições de pagamento pelo WhatsApp, antes de confirmar a consulta.",
  },
];

const mensagem = "Olá! Gostaria de agendar uma teleconsulta com o Dr. José Victor.";

export default function TelemedicinaPage() {
  return (
    <>
      <PageHero
        fundo="varredura"
        semente="/telemedicina"
        title="Telemedicina para todo o Brasil"
        lede="Consulta por vídeo, de qualquer cidade do país, com análise dos seus exames, receita digital e o mesmo sigilo da consulta presencial."
        scene="particles"
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Telemedicina", path: "/telemedicina" },
        ]}
        foto={{
          src: "/images/dr-bracos-cruzados.jpg",
          alt: "Dr. José Victor sorrindo, de terno, com os braços cruzados",
          width: 1200,
          height: 1800,
        }}
      >
        <div className="botoes">
          <a href={whatsappLink("particular", mensagem)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Agendar consulta
          </a>
        </div>
      </PageHero>

      <SecaoDupla titulo="Como funciona a teleconsulta" className="">
        <ListaComMargem itens={steps} numerada />
      </SecaoDupla>

      <SecaoDupla faixa titulo="Quando a teleconsulta ajuda">
        <ListaSimples itens={quandoAjuda} />
      </SecaoDupla>

      <SecaoPerguntas itens={faq} />

      <CtaSection
        title="Agende sua teleconsulta"
        lede="Atendimento por vídeo para todo o Brasil. O agendamento é feito pelo WhatsApp, com a secretaria."
        message={mensagem}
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
