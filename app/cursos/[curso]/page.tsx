import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TITULO_DE_ITEM } from "@/components/ui/ListaDeFios";
import { PageHero } from "@/components/ui/PageHero";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DoacaoPix } from "@/components/cursos/DoacaoPix";
import { Capa } from "@/components/cursos/Capa";
import type { Curso } from "@/content/cursos";
import {
  aulasDo,
  capaDa,
  cursosPublicados,
  dataPorExtenso,
  getCurso,
  naJanelaGratuita,
  textoDoAcesso,
  totalDeAulas,
} from "@/lib/cursos";

/** Mesma razão do catálogo: a janela de lançamento precisa fechar sozinha. */
export const revalidate = 3600;
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site, whatsappDireto, ogBase } from "@/lib/site-config";

type Props = { params: Promise<{ curso: string }> };

export function generateStaticParams() {
  return cursosPublicados().map((c) => ({ curso: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { curso: slug } = await params;
  const curso = getCurso(slug);
  if (!curso) return {};
  /**
   * Só a capa **local** vira imagem de compartilhamento.
   *
   * A do YouTube funcionaria para o robô do WhatsApp, e não vale o risco: se
   * ela sumir ou mudar, o link quebra num lugar onde ninguém vai perceber —
   * pré-visualização de link não tem quem reclame.
   */
  const primeira = aulasDo(curso)[0];
  const capa = primeira ? capaDa(primeira) : undefined;
  const capaLocal = capa?.startsWith("/") ? capa : undefined;
  return {
    title: curso.titulo,
    description: curso.resumo,
    alternates: { canonical: `/cursos/${slug}` },
    /*
      A capa da primeira aula vira a imagem do link compartilhado.

      Sem ela, um curso mandado no WhatsApp chega como texto puro ou com a
      imagem genérica do site — e link com miniatura é clicado muito mais que
      link sem. Como a imagem agora é servida daqui, ela não depende do YouTube
      estar acessível para o robô que gera a pré-visualização.

      Endereço absoluto porque quem lê isto é outro servidor, e caminho
      relativo não significa nada fora do nosso domínio.
    */
    openGraph: {
      ...ogBase,
      title: curso.titulo,
      description: curso.resumo,
      ...(capaLocal ? { images: [{ url: `${site.url}${capaLocal}`, width: 960, height: 540, alt: curso.titulo }] } : {}),
    },
  };
}

export default async function CursoPage({ params }: Props) {
  const { curso: slug } = await params;
  const curso = getCurso(slug);
  if (!curso) notFound();

  const total = totalDeAulas(curso);
  const primeiraAula = aulasDo(curso)[0];
  const referencia = `CURSO${curso.slug.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 18)}`;

  return (
    <>
      <PageHero
        compacto
        fundo="trilha"
        semente={curso.slug}
        title={curso.titulo}
        lede={curso.resumo}
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Cursos", path: "/cursos" },
          { name: curso.titulo, path: `/cursos/${curso.slug}` },
        ]}
      />

      <SecaoDupla
        titulo={curso.acesso === "pago" ? "Sobre o curso" : "Sobre a série"}
        className=""
        apoio={curso.acesso === "pago" ? <Acesso curso={curso} primeira={primeiraAula?.slug} /> : undefined}
      >
        <div className="space-y-4 text-lg leading-relaxed text-muted">
          {curso.descricao.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {curso.paraQuem && curso.paraQuem.length > 0 && (
          <>
            <h3 className={`mt-10 ${TITULO_DE_ITEM}`}>Para quem é</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-[var(--accent)]">
              {curso.paraQuem.map((p) => (
                <li key={p} className="leading-relaxed text-muted">
                  {p}
                </li>
              ))}
            </ul>
          </>
        )}
      </SecaoDupla>

      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <SectionHeading title={`${total} aula${total === 1 ? "" : "s"}`} />
        <div className="mt-10 space-y-12">
          {curso.modulos.map((m) => (
            <div key={m.titulo}>
              {/* Com um módulo só, o nome dele repetia o título de cima. */}
              {curso.modulos.length > 1 && <h3 className={`mb-5 ${TITULO_DE_ITEM}`}>{m.titulo}</h3>}
              {m.resumo && <p className="mb-5 max-w-3xl leading-relaxed text-muted">{m.resumo}</p>}
              <ol className="grid sm:gap-x-16 lg:grid-cols-2">
                {m.aulas.map((a) => (
                  <li key={a.slug} className="border-t hairline">
                    <Link
                      href={`/cursos/${curso.slug}/${a.slug}`}
                      className="group flex items-center gap-4 py-4 sm:gap-6"
                    >
                      {/*
                        A miniatura na lista, e não só na página da aula. Uma
                        lista de títulos não diz que ali tem vídeo.
                      */}
                      <Capa
                        src={capaDa(a)}
                        titulo={a.titulo}
                        sizes="(min-width: 640px) 160px, 128px"
                        className="aspect-video w-32 shrink-0 rounded-lg object-cover sm:w-40"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="font-medium leading-snug group-hover:text-[var(--accent)]">
                          {a.titulo}
                        </span>
                        {/*
                          A espera aparece na lista pública para quem ainda não
                          é aluno — mas como "libera em N dias", nunca como
                          data. Data exigiria saber quando essa pessoa se
                          matriculou, e ela ainda não se matriculou.
                        */}
                        {(a.liberaApos ?? 0) > 0 && (
                          <span className="mt-1 block text-sm text-faint">
                            Libera em {a.liberaApos} dia{a.liberaApos === 1 ? "" : "s"}
                          </span>
                        )}
                        {a.duracao && (
                          <span className="font-mono-tech mt-1 block text-sm text-faint">{a.duracao}</span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {curso.acesso !== "pago" && <DoacaoPix referencia={referencia} />}

      <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <p className="max-w-3xl text-sm leading-relaxed text-faint">
          Conteúdo educativo, sem relação médico-paciente. Não substitui consulta, não prescreve
          tratamento e não avalia caso individual. Responsabilidade do {site.name}, {site.crm}.
        </p>
      </div>

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name: curso.titulo,
            description: curso.resumo,
            url: `${site.url}/cursos/${curso.slug}`,
            inLanguage: "pt-BR",
            provider: { "@id": `${site.url}/#physician` },
            /**
             * `isAccessibleForFree` e a oferta refletem o acesso real. Declarar
             * gratuito um curso pago é motivo de penalidade do Google, e o
             * contrário esconde do resultado de busca a informação que mais
             * interessa a quem procura conteúdo aberto.
             */
            isAccessibleForFree: curso.acesso !== "pago",
            ...(curso.acesso === "pago" && curso.preco !== undefined
              ? {
                  offers: {
                    "@type": "Offer",
                    price: curso.preco.toFixed(2),
                    priceCurrency: "BRL",
                    category: "Paid",
                  },
                }
              : {}),
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "online",
              courseWorkload: curso.cargaHoraria,
            },
          },
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Cursos", path: "/cursos" },
            { name: curso.titulo, path: `/cursos/${curso.slug}` },
          ]),
        ]}
      />
    </>
  );
}

/** Preço, prazo e botão de um curso pago. Fica ao lado da descrição. */
function Acesso({ curso, primeira }: { curso: Curso; primeira?: string }) {
  return (
    <div className="mt-8 rounded-xl border hairline p-6">
      <p className="text-sm text-faint">
        {naJanelaGratuita(curso) ? "Lançamento" : "Acesso ao curso"}
      </p>

      {naJanelaGratuita(curso) ? (
        <>
          <p className="font-display mt-1 text-3xl font-medium text-[var(--accent)]">
            Gratuito
          </p>
          <p className="mt-1 text-faint">
            até {dataPorExtenso(curso.gratuitoAte!)}
            {curso.preco !== undefined && (
              <>
                {" · depois "}
                <span className="line-through">
                  R$ {curso.preco.toFixed(2).replace(".", ",")}
                </span>
              </>
            )}
          </p>
          {/*
            A frase que faz a promoção valer a pena para quem entra:
            entrar agora não é acesso temporário, é ficar com o
            curso. Sem dizer isso, "grátis até dia 30" se lê como
            "você perde no dia 30".
          */}
          <p className="mt-3 leading-relaxed text-muted">
            Entre com sua conta e o curso é seu: quem se matricula
            durante o lançamento{" "}
            <strong className="text-[var(--fg)]">
              continua com acesso depois que a promoção acabar
            </strong>
            .
          </p>
        </>
      ) : (
        <>
          {curso.preco !== undefined && (
            <p className="font-display mt-1 text-3xl font-medium">
              R$ {curso.preco.toFixed(2).replace(".", ",")}
            </p>
          )}
          <p className="mt-3 leading-relaxed text-muted">
            Pagamento por PIX. Depois de confirmado, o acesso é
            liberado para o e-mail que você usar para entrar.
          </p>
        </>
      )}

      <p className="mt-4 text-faint">
        {textoDoAcesso(curso)}
      </p>
      {naJanelaGratuita(curso) && primeira ? (
        /*
          Durante o lançamento não há nada a negociar: a pessoa
          entra com a conta e assiste. Mandá-la ao WhatsApp para
          pedir algo que é de graça criaria uma fila para nada — e
          cada passo a mais é gente que desiste no meio.
        */
        <Link
          href={`/cursos/${curso.slug}/${primeira}`}
          className="btn-primary mt-5 w-full justify-center"
        >
          Começar agora
        </Link>
      ) : (
        <a
          /*
            Vai direto para o WhatsApp dos cursos, sem passar pela
            ponte `/agendar`.

            A ponte existe para medir agendamento, e dispara a
            conversão do Google Ads ao ser aberta. Interesse em
            curso não é agendamento: contá-lo ali inflaria o número
            que mede o retorno dos anúncios de consulta, e a
            campanha passaria a ser otimizada em cima de um sinal
            falso.
          */
          href={whatsappDireto(
            "cursos",
            `Olá! Tenho interesse no curso "${curso.titulo}".`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-5 w-full justify-center"
        >
          Quero este curso
        </a>
      )}
      <p className="mt-4 text-sm leading-relaxed text-faint">
        Direito de arrependimento em <strong>7 dias</strong>,
        conforme o art. 49 do Código de Defesa do Consumidor. Vale
        mesmo se você já tiver assistido. Basta pedir por{" "}
        {site.email}. Veja os{" "}
        <Link href="/termos-dos-cursos" className="underline underline-offset-2">
          termos de uso
        </Link>
        .
      </p>
    </div>
  );
}
