import type { Metadata } from "next";
import Link from "next/link";
import { TITULO_DE_ITEM } from "@/components/ui/ListaDeFios";
import { PageHero } from "@/components/ui/PageHero";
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
    "Reflexões em vídeo sobre escolhas e sentido, e leituras dos poemas e do diário do Dr. José Victor. Aulas gratuitas, abertas a qualquer pessoa.",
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
 * A capa do curso é a miniatura da primeira aula.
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
        compacto
        fundo="deriva"
        semente="/cursos"
        title="Cursos e aulas em vídeo"
        lede="Reflexões em vídeo e leituras dos textos do Dr. José Victor, abertas a qualquer pessoa, sem cadastro."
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
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            As primeiras aulas ainda estão sendo gravadas.
          </p>
        ) : (
          /*
            Um curso por linha, capa à esquerda. Em grade de três colunas, com
            dois cursos sobrava um buraco à direita.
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
                      sizes="(min-width: 640px) 416px, 92vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className={`${TITULO_DE_ITEM} text-[var(--accent)] underline-offset-4 group-hover:underline`}>
                      {c.titulo}
                    </h2>
                    <p className="mt-2 max-w-2xl leading-relaxed text-muted">{c.resumo}</p>
                    <p className="mt-3 text-sm text-faint">
                      {condicao(c)}
                      {`, ${totalDeAulas(c)} aula${totalDeAulas(c) === 1 ? "" : "s"}`}
                      {c.cargaHoraria ? `, ${c.cargaHoraria}` : ""}
                      {/*
                        A duração do acesso aparece já aqui, antes de qualquer
                        clique. Vender acesso limitado sem dizer que é limitado
                        é problema de Código de Defesa do Consumidor.
                      */}
                      {c.acesso === "pago" ? `, ${textoDoAcesso(c).toLowerCase()}` : ""}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-faint">
          Os vídeos não substituem consulta médica, não prescrevem tratamento e não avaliam caso
          individual. Em emergência, procure atendimento imediato ou ligue 192 (SAMU). Conteúdo de
          responsabilidade do {site.name}, {site.crm}. Leia os{" "}
          <Link href="/termos-dos-cursos" className="underline underline-offset-4">
            termos de uso dos cursos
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
