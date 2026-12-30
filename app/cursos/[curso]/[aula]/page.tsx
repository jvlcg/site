import type { Metadata } from "next";
import { FundoDaPagina } from "@/components/ui/FundoDaPagina";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { DoacaoPix } from "@/components/cursos/DoacaoPix";
import { EntrarAluno } from "@/components/cursos/EntrarAluno";
import { Player } from "@/components/cursos/Player";
import { Capa } from "@/components/cursos/Capa";
import { MarcarAula } from "@/components/cursos/MarcarAula";
import { alunoAtual, buscarMatricula, matriculasConfiguradas } from "@/lib/aluno";
import {
  aulaIndexavel,
  aulasDo,
  capaDa,
  duracaoISO,
  getAula,
  getCurso,
  podeVer,
  textoDoAcesso,
  vizinhas,
} from "@/lib/cursos";
import { JsonLd } from "@/lib/schema";
import { site, whatsappDireto } from "@/lib/site-config";

type Props = { params: Promise<{ curso: string; aula: string }> };

const descricaoDa = (
  aula: { titulo: string; resumo?: string },
  curso: { titulo: string }
) => aula.resumo ?? `“${aula.titulo}”: aula em vídeo da série ${curso.titulo}, com o Dr. José Victor.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { curso: cs, aula: as } = await params;
  const curso = getCurso(cs);
  const aula = curso && getAula(curso, as);
  if (!curso || !aula) return {};

  const indexavel = aulaIndexavel(curso);
  /* Ver a nota na página do curso: só a capa servida daqui. */
  const capa = capaDa(aula);
  const capaLocal = capa?.startsWith("/") ? capa : undefined;
  /* Sem resumo próprio, a aula herdava o do curso, e vinte e uma páginas
     ficavam com a mesma descrição no Google. O título já as distingue. */
  const descricao = descricaoDa(aula, curso);
  return {
    title: `${aula.titulo} — ${curso.titulo}`,
    description: descricao,
    alternates: { canonical: `/cursos/${curso.slug}/${aula.slug}` },
    /*
      A miniatura do próprio vídeo no link compartilhado — é a aula que costuma
      ser mandada no WhatsApp, mais que a página do curso.
    */
    openGraph: {
      title: aula.titulo,
      description: descricao,
      ...(capaLocal
        ? { images: [{ url: `${site.url}${capaLocal}`, width: 960, height: 540, alt: aula.titulo }] }
        : {}),
    },
    /**
     * Aula que exige conta não entra no índice do Google.
     *
     * Não é zelo de SEO: é evitar que alguém clique num resultado de busca e
     * caia numa porta fechada. O Google também penaliza esse padrão, mas a
     * razão principal é a pessoa do outro lado.
     */
    ...(indexavel ? {} : { robots: { index: false, follow: false } }),
  };
}

export default async function AulaPage({ params }: Props) {
  const { curso: cs, aula: as } = await params;
  const curso = getCurso(cs);
  const aula = curso && getAula(curso, as);
  if (!curso || !aula) notFound();

  /**
   * Curso livre nunca toca no cookie nem no banco.
   *
   * Além de ser mais rápido, é o que permite ao Next gerar essas páginas
   * estaticamente: qualquer leitura de cookie tornaria a rota dinâmica, e a
   * aula aberta perderia o cache e a indexação que a tornam útil.
   */
  const livre = curso.acesso === "livre";
  const aluno = livre ? null : await alunoAtual();
  const matricula =
    aluno && matriculasConfiguradas() ? await buscarMatricula(aluno.email, curso.slug) : null;

  const acesso = podeVer(curso, aula, aluno, matricula);
  const { anterior, proxima } = vizinhas(curso, aula.slug);
  const todasAsAulas = aulasDo(curso);

  return (
    <article className="relative overflow-hidden pt-28 sm:pt-32">
      <FundoDaPagina fundo="foco" semente={`${curso.slug}/${aula.slug}`} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <nav aria-label="Trilha de navegação" className="mb-6">
          <ol className="font-mono-tech flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.88rem] text-faint">
            <li className="flex items-center gap-2">
              <Link href="/cursos" className="transition-colors hover:text-[var(--fg)]">
                Cursos
              </Link>
              <span aria-hidden="true" className="opacity-50">/</span>
            </li>
            <li className="flex items-center gap-2">
              <Link href={`/cursos/${curso.slug}`} className="transition-colors hover:text-[var(--fg)]">
                {curso.titulo}
              </Link>
              <span aria-hidden="true" className="opacity-50">/</span>
            </li>
            <li>
              <span aria-current="page" className="text-[var(--accent)]">{aula.titulo}</span>
            </li>
          </ol>
        </nav>

        <h1 className="display-apple text-[2.1rem] sm:text-4xl">
          {aula.titulo}
        </h1>
        {aula.duracao && (
          <p className="font-mono-tech mt-2 text-[0.88rem] text-faint">
            {aula.duracao}
          </p>
        )}

        {/*
          Vídeo à esquerda e navegação do curso à direita, na mesma margem do
          resto do site. No celular vira uma coluna: vídeo, navegação, doação.
        */}
        <div className="mt-7 grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="min-w-0">
            {acesso.tipo === "liberado" ? (
              <Player video={aula.video} titulo={aula.titulo} capa={aula.capa} />
            ) : acesso.tipo === "aguardaLiberacao" ? (
              <div className="glass flex aspect-video w-full items-center justify-center rounded-2xl p-8 text-center">
                <div>
                  <h2 className="font-display text-2xl font-medium">
                    Esta aula abre em {acesso.dias} dia{acesso.dias === 1 ? "" : "s"}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
                    O curso libera o conteúdo aos poucos, para dar tempo de
                    praticar o que veio antes. Ela abre em{" "}
                    {acesso.abreEm.toLocaleDateString("pt-BR")}.
                  </p>
                </div>
              </div>
            ) : acesso.tipo === "expirado" ? (
              <div className="glass rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-medium">
                  Seu prazo de acesso terminou
                </h2>
                <p className="mt-3 leading-relaxed text-muted">
                  Este curso dá {textoDoAcesso(curso).toLowerCase()}, e o seu venceu
                  em {acesso.expirouEm.toLocaleDateString("pt-BR")}. Dá para
                  renovar — é só falar com o consultório.
                </p>
                <a
                  href={whatsappDireto(
                    "cursos",
                    `Olá! Meu acesso ao curso "${curso.titulo}" venceu e gostaria de renovar.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  Renovar acesso
                </a>
              </div>
            ) : acesso.tipo === "precisaEntrar" ? (
              <EntrarAluno curso={curso.slug} motivo="Entre para assistir" />
            ) : (
              <div className="glass rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-medium">
                  Este curso ainda não está liberado para a sua conta
                </h2>
                <p className="mt-3 leading-relaxed text-muted">
                  Você entrou como <strong className="text-[var(--fg)]">{aluno?.email}</strong>.
                  Se já pagou, o acesso é liberado para o e-mail informado no
                  pagamento — se foi outro, entre com ele.
                </p>
                <div className="botoes mt-6">
                  <Link href={`/cursos/${curso.slug}`} className="btn-ghost">
                    Ver como participar
                  </Link>
                  {/*
                    Quem chega a esta tela já pagou e não está conseguindo
                    assistir — quase sempre porque entrou com um e-mail diferente
                    do que informou na compra. É o pior momento para oferecer só
                    um link de volta: aqui a pessoa precisa falar com alguém.
                  */}
                  <a
                    href={whatsappDireto(
                      "cursos",
                      `Olá! Paguei o curso "${curso.titulo}" e não estou conseguindo acessar. Entrei com o e-mail ${aluno?.email ?? ""}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Falar sobre o acesso
                  </a>
                </div>
              </div>
            )}

            {aula.resumo && (
              <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted">{aula.resumo}</p>
            )}

            {/*
              Só faz sentido em curso com matrícula: sem conta não há onde guardar
              o progresso, e o botão apareceria prometendo algo que não acontece.
            */}
            {acesso.tipo === "liberado" && !livre && (
              <MarcarAula curso={curso.slug} aula={aula.slug} />
            )}

            {acesso.tipo === "liberado" && aula.anexos && aula.anexos.length > 0 && (
              <div className="mt-8">
                <h2 className="font-display text-xl font-medium">Material de apoio</h2>
                <ul className="mt-3 space-y-2">
                  {aula.anexos.map((a) => (
                    <li key={a.url}>
                      <a
                        href={a.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--accent)] underline underline-offset-4"
                      >
                        {a.titulo}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="min-w-0 space-y-10 lg:row-span-2">
            {(anterior || proxima) && (
              <nav aria-label="Outras aulas">
                <ul className="border-b hairline">
                  {[
                    { aula: anterior, rotulo: "Aula anterior" },
                    { aula: proxima, rotulo: "Próxima aula" },
                  ].map(({ aula: a, rotulo }) =>
                    a ? (
                      <li key={rotulo} className="border-t hairline">
                        <Link
                          href={`/cursos/${curso.slug}/${a.slug}`}
                          className="group flex items-center gap-4 py-4"
                        >
                          <Capa
                            src={capaDa(a)}
                            titulo={a.titulo}
                            className="aspect-video w-24 shrink-0 rounded-lg object-cover"
                          />
                          <span className="min-w-0">
                            <span className="block text-sm text-faint">{rotulo}</span>
                            <span className="mt-0.5 block font-medium leading-snug group-hover:text-[var(--accent)]">
                              {a.titulo}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ) : null
                  )}
                </ul>
                {todasAsAulas.length > 8 && (
                  <Link
                    href={`/cursos/${curso.slug}`}
                    className="mt-5 inline-block font-medium text-[var(--accent)] underline-offset-4 hover:underline"
                  >
                    Ver as {todasAsAulas.length} aulas
                  </Link>
                )}
              </nav>
            )}

            {/*
              A lista completa do curso, com a aula atual marcada.

              "Anterior" e "próxima" bastam para quem segue a ordem e não servem
              para mais nada: quem quer pular para a quarta aula, ou só ver o que
              vem pela frente, precisava voltar à página do curso. Numa série em
              vídeo isso é o mínimo — é a barra lateral que todo player de curso
              tem, e a falta dela era boa parte do "está muito simples".

              Só aparece com três aulas ou mais. Com duas, os cartões de anterior e
              próxima já mostram o curso inteiro, e repetir vira ruído.
            */}
            {/*
              A lista completa some quando o curso é grande — e isso saiu de uma
              medição, não de gosto.

              Com 18 aulas, cada página de aula trazia os 18 títulos. Somados ao
              menu e ao rodapé, que já se repetem, o resultado foi que **duas aulas
              quaisquer tinham 0 ou 1 palavra diferente entre si**: páginas
              praticamente idênticas, distintas apenas pelo vídeo embutido.

              O Search Console reagiu como era de esperar: 15 páginas em "detectada,
              mas não indexada", nunca rastreadas. O Google achou dezoito páginas
              iguais e decidiu não gastar rastreio nelas.

              Até 8 aulas a lista continua: ali ela ajuda a navegar e ainda sobra
              diferença entre as páginas. Acima disso, os cartões de anterior e
              próxima — que mudam a cada aula — mais o link para o curso dão o mesmo
              serviço sem transformar toda aula numa cópia da vizinha.

              Isto reduz a duplicação; **não resolve o problema de fundo**, que é
              cada aula não ter um texto próprio. Enquanto não houver resumo por
              aula, a página continua sendo um título e um vídeo.
            */}
            {todasAsAulas.length > 2 && todasAsAulas.length <= 8 && (
              <nav aria-label="Aulas deste curso">
                <h2 className="font-display text-xl font-medium">
                  As {todasAsAulas.length} aulas de {curso.titulo}
                </h2>
                <ol className="mt-4 border-b hairline">
                  {todasAsAulas.map((a, i) => {
                    const atual = a.slug === aula.slug;
                    return (
                      <li key={a.slug}>
                        <Link
                          href={`/cursos/${curso.slug}/${a.slug}`}
                          aria-current={atual ? "page" : undefined}
                          className="group flex items-center gap-4 border-t hairline py-3"
                        >
                          <span className="font-mono-tech w-5 shrink-0 text-sm text-faint">
                            {i + 1}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block leading-snug group-hover:text-[var(--accent)] ${atual ? "font-semibold text-[var(--accent)]" : "font-medium"}`}
                            >
                              {a.titulo}
                            </span>
                            {atual && (
                              <span className="mt-0.5 block text-sm text-faint">
                                Você está aqui
                              </span>
                            )}
                          </span>
                          {a.duracao && (
                            <span className="font-mono-tech shrink-0 text-sm text-faint">{a.duracao}</span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}

          </aside>

          <div className="min-w-0">
            {livre && (
              <Reveal>
                <div>
                  <DoacaoPix
                    referencia={`AULA${curso.slug.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 18)}`}
                  />
                </div>
              </Reveal>
            )}

            <p className="mt-12 text-sm leading-relaxed text-faint">
              Conteúdo educativo de {site.name} ({site.crm}). Não substitui consulta
              médica, não estabelece relação médico-paciente e não avalia caso
              individual. Em emergência, procure atendimento imediato ou ligue 192
              (SAMU).
            </p>
          </div>
        </div>
      </div>

      {/*
        Dados estruturados de vídeo — só na aula aberta, e só quando há data de
        publicação.

        As duas condições existem pelo mesmo motivo. Declarar `VideoObject` numa
        aula que exige conta faria o Google mostrar a miniatura no resultado de
        busca e mandar quem clicasse para uma tela de login: promessa quebrada,
        e é assim que se perde posição. E `uploadDate` é campo obrigatório —
        sem ele o Google descarta o bloco inteiro, então emitir incompleto é
        gastar bytes por nada.
      */}
      {aulaIndexavel(curso) && aula.publicadaEm && capaDa(aula) && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: aula.titulo,
            description: descricaoDa(aula, curso),
            thumbnailUrl: [capaDa(aula)],
            uploadDate: aula.publicadaEm,
            duration: duracaoISO(aula.duracao),
            embedUrl:
              aula.video.tipo === "youtube"
                ? `https://www.youtube-nocookie.com/embed/${aula.video.id}`
                : undefined,
            url: `${site.url}/cursos/${curso.slug}/${aula.slug}`,
            inLanguage: "pt-BR",
            isFamilyFriendly: true,
            /** Aberta de verdade: sem login, sem cadastro, sem pagamento. */
            isAccessibleForFree: true,
            publisher: { "@id": `${site.url}/#physician` },
            /** A aula pertence ao curso — é o que liga os dois no índice. */
            partOfSeries: {
              "@type": "CreativeWorkSeries",
              name: curso.titulo,
              url: `${site.url}/cursos/${curso.slug}`,
            },
          }}
        />
      )}
    </article>
  );
}
