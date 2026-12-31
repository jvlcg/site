import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { ListaDeFios } from "@/components/ui/ListaDeFios";
import { FormularioCadastro } from "@/components/ui/FormularioCadastro";
import { Estetoscopio } from "@/components/ui/Estetoscopio";
import { avisosConfigurados } from "@/lib/avisos-email";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Cadastro de pacientes",
  description:
    "Deixe seus dados prontos para a consulta com o Dr. José Victor, em Goiânia ou por telemedicina. O cadastro é gratuito. O horário é marcado pelo WhatsApp.",
  alternates: { canonical: "/cadastro" },
};

/*
  Só o que o cadastro faz de fato. Já esteve escrito aqui que ele dava
  "acompanhamento entre consultas", "prioridade na agenda" e que "quem responde
  é quem te atende": o formulário não abre conversa nenhuma, ninguém é avisado
  quando ele chega, e quem responde é a secretaria.
*/
const PARA_QUE_SERVE = (avisos: boolean) => [
  {
    title: "Dados conferidos",
    text: "Nome, contato e CPF ficam prontos para o prontuário e para o recibo. Na consulta, não é preciso repetir.",
  },
  ...(avisos
    ? [
        {
          title: "Avisos do consultório",
          text: "Se você marcar a opção no formulário, recebe por e-mail os artigos novos e as mudanças de horário, os períodos de ausência e a abertura de agenda.",
        },
      ]
    : []),
];

export default function CadastroPage() {
  /* Sem a chave da lista, ninguém é inscrito: a página não oferece os avisos. */
  const avisos = avisosConfigurados();

  return (
    <>
      <PageHero
        compacto
        fundo="acolhe"
        semente="/cadastro"
        title="Cadastro de pacientes"
        lede="Deixe seus dados prontos para a consulta. É gratuito, e o agendamento continua sendo pelo WhatsApp."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Cadastro", path: "/cadastro" },
        ]}
      />

      {/*
        O Estetô recebe quem ele mesmo convidou: quem chega aqui pelo balão do
        canto da tela foi trazido por ele. O aviso vem antes do formulário
        também no celular, porque é ele que evita um pedido de socorro chegar
        por um cadastro.
      */}
      <section className="mx-auto grid max-w-7xl gap-x-20 gap-y-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="fixa-lateral">
          <div className="flex items-center gap-5">
            <span aria-hidden="true" className="shrink-0">
              <Estetoscopio humor="aceno" tamanho={72} />
            </span>
            <div className="min-w-0">
              <p className="font-display text-xl font-medium">Que bom que você veio!</p>
              <p className="mt-1.5 leading-relaxed text-muted">
                Sou o Estetô. Seus dados vão direto para o consultório.
              </p>
            </div>
          </div>
          <div className="mt-7 space-y-4 border-t hairline pt-6 leading-relaxed text-muted">
            <p>
              O cadastro <strong className="text-[var(--fg)]">não marca consulta e não é
              atendimento médico</strong>. Não conte sintomas nem envie exames por aqui.
            </p>
            <p>
              Em emergência, ligue <strong className="text-[var(--fg)]">192 (SAMU)</strong>. Em
              sofrimento emocional, o <strong className="text-[var(--fg)]">188 (CVV)</strong>{" "}
              atende 24 horas, de graça.
            </p>
          </div>
        </div>

        <div className="min-w-0">
          <FormularioCadastro avisos={avisos} />
        </div>
      </section>

      <SecaoDupla titulo="Para que serve o cadastro">
        <ListaDeFios colunas={avisos ? 2 : 1} itens={PARA_QUE_SERVE(avisos)} />
      </SecaoDupla>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Cadastro", path: "/cadastro" },
        ])}
      />
    </>
  );
}
