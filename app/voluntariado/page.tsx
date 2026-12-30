import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ListaDeFios, type ItemDeFio } from "@/components/ui/ListaDeFios";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PLANEJADOS, REALIZADOS, type Acao } from "@/content/voluntariado";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Projetos voluntários",
  description:
    "Trabalho voluntário do Dr. José Victor: internato na rede pública, campanha de vacinação contra a COVID-19, extensão universitária e projetos novos.",
  alternates: { canonical: "/voluntariado" },
};

const item = (acao: Acao): ItemDeFio => ({
  id: acao.slug,
  antes: acao.periodo,
  title: acao.titulo,
  local: acao.local,
  text: acao.texto,
});

/*
  O "em breve" é o que separa intenção de realização. Sem ele a lista inteira
  se lê como coisa feita, e anunciar como existente um projeto que ainda não
  começou é propaganda — o oposto do que esta página deveria ser.
*/
const itemFuturo = (acao: Acao): ItemDeFio => ({ ...item(acao), antes: "Em breve" });

export default function VoluntariadoPage() {
  return (
    <>
      <PageHero
        fundo="semear"
        semente="/voluntariado"
        eyebrow="Comunidade"
        title={
          <>
            Projetos voluntários
          </>
        }
        lede="Registro do trabalho comunitário já realizado e das iniciativas em preparação. Esta página é atualizada conforme cada projeto avança."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Voluntariado", path: "/voluntariado" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="O que já foi feito"
          lede="Atividades concluídas, com período e local. Cada item descreve a atividade — não quem a realizou."
        />
        <ListaDeFios itens={REALIZADOS.map(item)} className="mt-10" />
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="O que vem a seguir"
          lede="Iniciativas ainda em planejamento. Nenhuma delas começou — quando começar, o projeto sai desta lista e passa para o histórico acima, com data."
        />
        <ListaDeFios itens={PLANEJADOS.map(itemFuturo)} colunas={3} className="mt-10" />
      </section>

      <SecaoDupla titulo="Quer participar ou propor uma ação?" className="mt-20">
        <p className="text-lg leading-relaxed text-muted">
          Instituições, associações de bairro e coletivos que queiram propor uma
          parceria podem escrever para{" "}
          <a href={`mailto:${site.email}`} className="text-[var(--accent)] underline underline-offset-4">
            {site.email}
          </a>
          . Propostas de ação comunitária têm prioridade de resposta.
        </p>
      </SecaoDupla>

      <section className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <p className="max-w-3xl text-sm leading-relaxed text-faint">
          Esta página registra atividades de caráter social e educativo de {site.name} (
          {site.crm}). Não é publicidade de serviço médico, não descreve resultados de
          tratamento e não substitui consulta.{" "}
          <Link href="/sobre" className="underline underline-offset-4">
            Formação e produção científica
          </Link>{" "}
          ficam na página Sobre.
        </p>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Voluntariado", path: "/voluntariado" },
        ])}
      />
    </>
  );
}
