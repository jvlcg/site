import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ListaComMargem, ListaDeFios } from "@/components/ui/ListaDeFios";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { PLANEJADOS, REALIZADOS } from "@/content/voluntariado";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Projetos voluntários",
  description:
    "Trabalho voluntário do Dr. José Victor: campanha de vacinação contra a COVID-19, extensão universitária, liga acadêmica e projetos em planejamento.",
  alternates: { canonical: "/voluntariado" },
};

const LINK = "text-[var(--accent)] underline underline-offset-4";

export default function VoluntariadoPage() {
  return (
    <>
      <PageHero
        fundo="semear"
        semente="/voluntariado"
        title="Projetos voluntários"
        lede="O trabalho comunitário já realizado e as iniciativas que ainda vão começar."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Projetos voluntários", path: "/voluntariado" },
        ]}
      />

      <SecaoDupla titulo="Já realizados" lede="Atividades concluídas, com período e local." className="">
        <ListaComMargem
          itens={REALIZADOS.map((a) => ({
            id: a.slug,
            margem: a.periodo,
            title: a.titulo,
            local: a.local,
            text: a.texto,
          }))}
        />
      </SecaoDupla>

      {/*
        O título da seção é o que separa intenção de realização. Sem ele a
        lista se leria como coisa feita, e anunciar como existente um projeto
        que ainda não começou é propaganda.
      */}
      <SecaoDupla titulo="Em planejamento" lede="Ainda sem data. Nenhuma destas iniciativas começou.">
        <ListaDeFios
          itens={PLANEJADOS.map((a) => ({ id: a.slug, title: a.titulo, text: a.texto }))}
          colunas={1}
        />
      </SecaoDupla>

      <SecaoDupla titulo="Participar ou propor uma ação">
        <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-muted">
          <p>
            Instituições, associações de bairro e coletivos que queiram propor uma parceria
            podem escrever para{" "}
            <a href={`mailto:${site.email}`} className={LINK}>
              {site.email}
            </a>
            .
          </p>
          <p>
            Esta página registra atividades sociais e educativas de {site.name} (
            <span className="whitespace-nowrap">{site.crm}</span>). Ela não descreve tratamento nem
            resultado, e não substitui consulta. A formação e as publicações estão em{" "}
            <Link href="/sobre" className={LINK}>
              Sobre
            </Link>
            .
          </p>
        </div>
      </SecaoDupla>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Projetos voluntários", path: "/voluntariado" },
        ])}
      />
    </>
  );
}
