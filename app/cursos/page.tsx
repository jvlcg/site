import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Capa } from "@/components/cursos/Capa";
import type { Curso } from "@/content/cursos";
import {
  aulasDo,
  capaDa,
  cursosPublicados,
  dataPorExtenso,
  naJanelaGratuita,
  textoDoAcesso,
  totalDeAulas,
} from "@/lib/cursos";

/**
 * O catálogo se regenera de hora em hora.
 *
 * Sem isso, uma janela de lançamento que fechasse às 23h59 continuaria
 * anunciando "grátis" até alguém fazer uma publicação nova — e o site estaria
 * oferecendo de graça algo que já voltou a ser pago. Uma hora de atraso é
 * aceitável; uma semana não é.
 */
export const revalidate = 3600;
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cursos e aulas em vídeo",
  description:
    "Aulas em vídeo sobre saúde, em linguagem sem jargão. Conteúdo gratuito e aberto a qualquer pessoa, além de cursos completos com acesso por matrícula.",
  alternates: { canonical: "/cursos" },
};

/**
 * A condição de acesso, que é a coisa mais decisiva sobre o curso.
 *
 * A janela de lançamento vem antes de tudo, e com a data: "Grátis até 30 de
 * setembro" é o que faz alguém clicar hoje em vez de amanhã, e omitir a data
 * transformaria uma informação em pressão vazia.
 */
function condicao(curso: Curso) {
  if (naJanelaGratuita(curso)) {
    return `Grátis até ${dataPorExtenso(curso.gratuitoAte!)}`;
  }
  if (curso.acesso === "livre") return "Gratuito";
  if (curso.acesso === "cadastro") return "Gratuito, com conta";
  return "Curso completo";
}

/**
 * A capa do cartão é a miniatura da primeira aula.
 *
 * Curso não tem imagem própria no catálogo, e criar um campo para isso
 * obrigaria a produzir uma arte por curso antes de publicar qualquer um. A
 * primeira aula já tem capa, é representativa e não custa trabalho nenhum.
 */
const capaDaPrimeira = (c: Parameters<typeof aulasDo>[0]) => {
  const primeira = aulasDo(c)[0];
  return primeira ? capaDa(primeira) : undefined;
};

export default function CursosPage() {
  const cursos = cursosPublicados();

  return (
    <>
      <PageHero
        fundo="deriva"
        semente="/cursos"
        eyebrow="Aulas"
        title={
          <>
            Cursos e aulas em vídeo
          </>
        }
        lede="Conteúdo educativo em vídeo, em linguagem sem jargão. As aulas gratuitas são abertas a qualquer pessoa, sem cadastro."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Cursos", path: "/cursos" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        {cursos.length === 0 ? (
          /*
            Catálogo vazio não é erro nem 404: a página existe, está anunciada
            no menu, e o primeiro curso entra sem nenhuma mudança de código.
            Dizer "ainda não" é mais honesto que sumir com a página.
          */
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-medium">
                As primeiras aulas estão sendo gravadas
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                Quem se cadastrar é avisado quando a primeira turma abrir — pelo
                aparelho ou por e-mail, como preferir.
              </p>
              <Link href="/cadastro" className="btn-primary mt-7">
                Quero ser avisado
              </Link>
            </div>
          </Reveal>
        ) : (
          /*
            Um curso por linha, capa à esquerda. Em grade de três colunas, com
            dois cursos sobrava um buraco à direita — e o selo "Gratuito" caía
            em cima do título escrito na própria capa.
          */
          <ul className="border-b hairline">
            {cursos.map((c) => (
              <li key={c.slug} className="border-t hairline py-8">
                <Link
                  href={`/cursos/${c.slug}`}
                  className="group grid items-center gap-x-12 gap-y-6 sm:grid-cols-[minmax(0,26rem)_1fr]"
                >
                  <div className="aspect-video overflow-hidden rounded-xl bg-[color-mix(in_srgb,var(--fg)_7%,var(--bg))]">
                    <Capa
                      src={capaDaPrimeira(c)}
                      titulo={c.titulo}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-medium leading-snug group-hover:text-[var(--accent)]">
                      {c.titulo}
                    </h2>
                    <p className="mt-3 max-w-2xl leading-relaxed text-muted">{c.resumo}</p>
                    <p className="mt-4 text-sm text-faint">
                      <strong className="font-semibold text-[var(--accent)]">{condicao(c)}</strong>
                      {` · ${totalDeAulas(c)} aula${totalDeAulas(c) === 1 ? "" : "s"}`}
                      {c.cargaHoraria ? ` · ${c.cargaHoraria}` : ""}
                      {/*
                        A duração do acesso aparece já aqui, antes de qualquer
                        clique. Vender acesso limitado sem dizer que é limitado
                        é problema de Código de Defesa do Consumidor.
                      */}
                      {c.acesso === "pago" ? ` · ${textoDoAcesso(c).toLowerCase()}` : ""}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-faint">
          As aulas são <strong className="text-[var(--fg)]">conteúdo educativo</strong> e
          não substituem consulta médica. Nenhuma delas estabelece relação
          médico-paciente, prescreve tratamento ou avalia caso individual. Em
          emergência, procure atendimento imediato ou ligue 192 (SAMU).
          Conteúdo de responsabilidade de {site.name}, {site.crm}.{" "}
          <Link href="/termos-dos-cursos" className="underline underline-offset-4">
            Termos de uso dos cursos
          </Link>
          .
        </p>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Cursos", path: "/cursos" },
        ])}
      />
    </>
  );
}
