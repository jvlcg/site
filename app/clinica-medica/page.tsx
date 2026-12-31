import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ListaDeFios } from "@/components/ui/ListaDeFios";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SecaoPerguntas, type FaqItem } from "@/components/ui/FaqAccordion";
import { CtaSection } from "@/components/ui/CtaSection";
import { JsonLd, breadcrumbSchema, faqSchema, medicalWebPageSchema, serviceSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Clínica médica e check-up em Goiânia",
  description:
    "Consulta de clínica médica, check-up conforme a sua história e acompanhamento contínuo, em Goiânia e por telemedicina para todo o Brasil.",
  alternates: { canonical: "/clinica-medica" },
};

const services = [
  {
    title: "Consulta clínica",
    text: "Investigação dos sintomas e do histórico completo. O raciocínio é explicado e você sai com os próximos passos definidos.",
  },
  {
    title: "Check-up",
    text: "Exames escolhidos conforme a idade, o histórico da família e o estilo de vida de cada pessoa.",
  },
  {
    title: "Acompanhamento ao longo do tempo",
    text: "O mesmo médico segue a sua saúde, conversa com os especialistas e reúne as decisões em um só lugar.",
  },
  {
    title: "Condições crônicas",
    text: "Hipertensão, diabetes, alterações metabólicas e outras condições, com metas definidas e revisão periódica.",
  },
  {
    title: "Emagrecimento e saúde metabólica",
    text: "Avaliação metabólica, hábitos e tratamento com base em evidência, sem promessa de resultado.",
  },
  {
    title: "Prevenção conforme o risco",
    text: "Avaliação do risco cardiovascular, metabólico e de câncer, para decidir o que vale a pena rastrear.",
  },
  /*
    Dor crônica e sono entraram nesta lista quando a página própria de cannabis
    medicinal saiu do site. É aqui que o tema passa a existir: dentro de um
    serviço de clínica médica, em terceira pessoa como o resto do bloco, sem
    página, sem menu e sem Schema de serviço próprio.

    O texto diz "quando há indicação" e não diz mais nada — nenhuma condição
    listada como tratável, nenhum resultado esperado. Era essa lista de
    indicações, na página antiga, que fazia o tema parecer oferta.
  */
  {
    title: "Dor crônica e distúrbios do sono",
    text: "Investigação da causa, tratamento e reavaliação periódica. Quando há indicação clínica, o plano pode incluir a terapia com cannabis medicinal, prescrita dentro das normas da Anvisa e do CFM.",
  },
  {
    title: "Segunda opinião",
    text: "Análise independente de um diagnóstico ou de uma proposta de tratamento, com revisão dos exames.",
  },
];

const faq: FaqItem[] = [
  {
    question: "Como é a primeira consulta?",
    answer:
      "Ela inclui o histórico completo, a revisão dos exames que você já tem, hábitos, sono, atividade física e medicações em uso. Ao final, você recebe um plano com o raciocínio explicado e os próximos passos.",
  },
  {
    question: "Atende por convênio?",
    answer:
      "A consulta com o Dr. José Victor é particular, com recibo para você pedir reembolso conforme as regras do seu plano. Existe também atendimento por convênio, com agenda própria: a secretaria informa pelo WhatsApp.",
  },
  {
    question: "Como funciona o check-up?",
    answer:
      "Começa com uma consulta para mapear os riscos de cada pessoa. Os exames são pedidos a partir dela e, no retorno, os resultados são lidos em conjunto, com um plano prático.",
  },
  {
    question: "Dá para fazer o acompanhamento por telemedicina?",
    answer:
      "Sim. Consultas de rotina, leitura de exames e acompanhamento de condições estáveis funcionam por vídeo. Quando o exame físico é necessário, a consulta é marcada no consultório, em Goiânia.",
  },
];

const mensagem = "Olá! Gostaria de agendar uma consulta de clínica médica com o Dr. José Victor.";

export default function ClinicaMedicaPage() {
  return (
    <>
      <PageHero
        fundo="mare"
        semente="/clinica-medica"
        title="Clínica médica e check-up"
        lede="Consulta com tempo para ouvir, prevenção conforme o risco de cada pessoa e acompanhamento contínuo, a partir dos 14 anos."
        scene="wave"
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Clínica médica", path: "/clinica-medica" },
        ]}
        foto={{
          src: "/images/dr-jaleco-de-frente.jpg",
          alt: "Dr. José Victor sorrindo, de jaleco branco, com as mãos nos bolsos",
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

      <SecaoPerguntas itens={faq} />

      <CtaSection message={mensagem} />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Clínica médica", path: "/clinica-medica" },
          ]),
          medicalWebPageSchema({
            title: "Clínica médica e check-up",
            description: metadata.description as string,
            path: "/clinica-medica",
          }),
          serviceSchema({
            name: "Clínica médica e check-up",
            description:
              "Consultas de clínica médica, check-up e acompanhamento contínuo em Goiânia e por telemedicina.",
            path: "/clinica-medica",
          }),
          faqSchema(faq),
        ]}
      />
    </>
  );
}
