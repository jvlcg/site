import type { Metadata } from "next";
import { FundoDaPagina } from "@/components/ui/FundoDaPagina";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TITULO_DE_ITEM } from "@/components/ui/ListaDeFios";
import { Trilha } from "@/components/ui/PageHero";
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
} from "@/lib/cursos";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site, whatsappDireto, ogBase } from "@/lib/site-config";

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
      ...ogBase,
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
  const todas = aulasDo(curso);
  const aqui = todas.findIndex((a) => a.slug === aula.slug);
  /*
    As quatro seguintes, dando a volta: depois da última vem a primeira.

    Eram duas, a anterior e a próxima, e a coluna sobrava vazia ao lado do
    vídeo. A lista inteira não volta: com os dezoito títulos em toda aula, duas
    páginas quaisquer tinham uma palavra de diferença, e o Search Console
    deixou quinze delas sem rastrear por serem iguais.
  */
  const seguintes = [...todas.slice(aqui + 1), ...todas.slice(0, aqui)].slice(0, 4);
  const trilha = [
    { name: "Início", path: "/" },
    { name: "Cursos", path: "/cursos" },
    { name: curso.titulo, path: `/cursos/${curso.slug}` },
    { name: aula.titulo, path: `/cursos/${curso.slug}/${aula.slug}` },
  ];
  const capa = capaDa(aula);

  return (
    <article className="relative overflow-hidden pt-32 sm:pt-36">
      <FundoDaPagina fundo="foco" semente={`${curso.slug}/${aula.slug}`} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Trilha itens={trilha} />

        <h1 className="display-apple max-w-4xl text-[2.2rem] sm:text-[2.8rem]">{aula.titulo}</h1>
        {aula.duracao && <p className="font-mono-tech mt-3 text-faint">{aula.duracao}</p>}

        {/*
          Vídeo à esquerda e as próximas aulas à direita, na mesma margem do
          resto do site. No celular vira uma coluna.
        */}
        <div className="mt-8 grid gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="min-w-0">
            {acesso.tipo === "liberado" ? (
              <Player video={aula.video} titulo={aula.titulo} capa={capa} />
            ) : acesso.tipo === "aguardaLiberacao" ? (
              <div className="flex aspect-video w-full items-center justify-center rounded-xl border hairline p-8 text-center">
                <div>
                  <h2 className={TITULO_DE_ITEM}>
                    Esta aula abre em {acesso.dias} dia{acesso.dias === 1 ? "" : "s"}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
                    O curso libera o conteúdo aos poucos, para dar tempo de praticar o que veio
                    antes. Ela abre em {acesso.abreEm.toLocaleDateString("pt-BR")}.
                  </p>
                </div>
              </div>
            ) : acesso.tipo === "expirado" ? (
              <div className="rounded-xl border hairline p-6 sm:p-8">
                <h2 className={TITULO_DE_ITEM}>Seu prazo de acesso terminou</h2>
                <p className="mt-3 leading-relaxed text-muted">
                  Este curso dá {textoDoAcesso(curso).toLowerCase()}, e o seu venceu em{" "}
                  {acesso.expirouEm.toLocaleDateString("pt-BR")}. Para renovar, fale com o
                  consultório.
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
              <div className="rounded-xl border hairline p-6 sm:p-8">
                <h2 className={TITULO_DE_ITEM}>Este curso ainda não está liberado para a sua conta</h2>
                <p className="mt-3 leading-relaxed text-muted">
                  Você entrou como <strong className="text-[var(--fg)]">{aluno?.email}</strong>. Se
                  já pagou, o acesso sai para o e-mail informado no pagamento. Se foi outro, entre
                  com ele.
                </p>
                <div className="botoes mt-6">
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
                  <Link href={`/cursos/${curso.slug}`} className="btn-ghost">
                    Ver como participar
                  </Link>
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
                <h2 className={TITULO_DE_ITEM}>Material de apoio</h2>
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

          {seguintes.length > 0 && (
            <nav aria-label="Outras aulas" className="min-w-0">
              <h2 className={TITULO_DE_ITEM}>A seguir</h2>
              <ul className="mt-3">
                {seguintes.map((a) => (
                  <li key={a.slug} className="border-t hairline">
                    <Link
                      href={`/cursos/${curso.slug}/${a.slug}`}
                      className="group flex items-center gap-4 py-3.5"
                    >
                      <Capa
                        src={capaDa(a)}
                        titulo={a.titulo}
                        sizes="112px"
                        className="aspect-video w-28 shrink-0 rounded-lg object-cover"
                      />
                      <span className="min-w-0 text-sm font-medium leading-snug group-hover:text-[var(--accent)]">
                        {a.titulo}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={`/cursos/${curso.slug}`}
                className="mt-3 inline-block font-medium text-[var(--accent)] underline-offset-4 hover:underline"
              >
                {todas.length > seguintes.length + 1 ? `Ver as ${todas.length} aulas` : curso.titulo}
              </Link>
            </nav>
          )}
        </div>
      </div>

      {livre && (
        <DoacaoPix
          referencia={`AULA${curso.slug.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 18)}`}
        />
      )}

      <div className="relative mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <p className="max-w-3xl text-sm leading-relaxed text-faint">
          Conteúdo educativo do {site.name} ({site.crm}). Não substitui consulta médica, não
          estabelece relação médico-paciente e não avalia caso individual. Em emergência, procure
          atendimento imediato ou ligue 192 (SAMU).
        </p>
      </div>

      {aulaIndexavel(curso) && <JsonLd data={breadcrumbSchema(trilha)} />}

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
      {aulaIndexavel(curso) && aula.publicadaEm && capa && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: aula.titulo,
            description: descricaoDa(aula, curso),
            /* Endereço inteiro: quem lê isto é o Google, fora do nosso domínio. */
            thumbnailUrl: [capa.startsWith("/") ? `${site.url}${capa}` : capa],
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
