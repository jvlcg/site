import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ListaDeFios } from "@/components/ui/ListaDeFios";
import { FormularioCadastro } from "@/components/ui/FormularioCadastro";
import { Estetoscopio } from "@/components/ui/Estetoscopio";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Cadastro de pacientes",
  description:
    "Um canal digital direto com o consultório, com acompanhamento entre consultas, aviso de novos conteúdos e prioridade no retorno. Cadastro gratuito.",
  alternates: { canonical: "/cadastro" },
};

const VANTAGENS = [
  {
    title: "Canal digital direto",
    text:
      "Seu contato fica registrado no consultório, sem passar por triagem a cada mensagem. Quem responde é quem te atende.",
  },
  {
    title: "Acompanhamento entre consultas",
    text:
      "Dúvidas de conduta já orientada, ajustes combinados e retorno de exames não precisam esperar a próxima consulta.",
  },
  {
    title: "Prioridade no retorno",
    text:
      "Pedidos de agenda de quem já está cadastrado entram primeiro na fila, porque os dados já estão conferidos.",
  },
  {
    title: "Avisos que importam",
    text:
      "Mudança de horário, período de ausência e abertura de agenda chegam a você antes de irem ao site.",
  },
];

export default function CadastroPage() {
  return (
    <>
      <PageHero
        fundo="acolhe"
        semente="/cadastro"
        eyebrow="Cadastro"
        title={
          <>
            Um canal direto com o consultório
          </>
        }
        lede="O cadastro organiza o seu atendimento antes mesmo da primeira consulta: seus dados ficam conferidos, o contato fica registrado e o retorno deixa de depender de triagem."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Cadastro", path: "/cadastro" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <ListaDeFios itens={VANTAGENS} titulo="h2" />
      </section>

      {/*
        O Estetô recebe quem ele mesmo convidou.
        Quem chega aqui pelo balão do canto da tela foi trazido por ele; sumir
        na hora de preencher o formulário quebraria a conversa no meio. E para
        quem chega pelo menu, sem tê-lo visto, ele funciona como o que é: uma
        pessoa recebendo na porta em vez de um formulário em branco.

        No computador ele e o aviso ficam à esquerda do formulário. No celular
        a ordem é a da leitura: recepção, formulário, aviso.
      */}
      <section className="mx-auto mt-16 grid max-w-7xl gap-x-20 gap-y-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_1fr]">
        <div className="flex items-center gap-5">
          <span aria-hidden="true" className="shrink-0">
            <Estetoscopio humor="aceno" tamanho={72} />
          </span>
          <div className="min-w-0">
            <p className="font-display text-xl font-medium">Que bom que você veio!</p>
            <p className="mt-1.5 leading-relaxed text-muted">
              Sou o Estetô. É só preencher o formulário — leva menos de um minuto, e
              seus dados vão direto para o consultório.
            </p>
          </div>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <FormularioCadastro />
        </div>

        <div className="space-y-4 border-t hairline pt-6 leading-relaxed text-muted">
          <p>
            O cadastro <strong className="text-[var(--fg)]">não é agendamento e não é
            atendimento médico</strong>. Ele organiza o seu contato com o consultório. Consultas
            continuam sendo marcadas pelo WhatsApp, e nenhuma orientação clínica é dada fora de
            consulta.
          </p>
          <p>
            Em caso de emergência, procure atendimento imediato ou ligue para o{" "}
            <strong className="text-[var(--fg)]">192 (SAMU)</strong>. Se estiver em sofrimento
            emocional, o <strong className="text-[var(--fg)]">188 (CVV)</strong> atende 24 horas,
            de graça.
          </p>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Cadastro", path: "/cadastro" },
        ])}
      />
    </>
  );
}
