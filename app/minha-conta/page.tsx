import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { EntrarAluno } from "@/components/cursos/EntrarAluno";
import { SairDaConta } from "@/components/cursos/SairDaConta";
import { MeusPontos } from "@/components/cursos/MeusPontos";
import { Resgatar } from "@/components/cursos/Resgatar";
import { alunoAtual, buscarMatricula, matriculasConfiguradas } from "@/lib/aluno";
import {
  acessoAgora,
  aulasDo,
  cursosPublicados,
  fimDoAcesso,
  textoDoAcesso,
} from "@/lib/cursos";
import { contaDe, podeResgatar, pontosConfigurados } from "@/lib/pontos";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Minha conta",
  description: "Seus cursos e o acesso à área de aluno.",
  alternates: { canonical: "/minha-conta" },
  /**
   * Página de sessão, não de conteúdo. O que ela mostra depende de quem está
   * logado — para o Google seria sempre uma tela de login vazia, e mandar
   * alguém da busca para cá é levá-lo a lugar nenhum.
   */
  robots: { index: false, follow: false },
};

export default async function MinhaContaPage() {
  const aluno = await alunoAtual();

  if (!aluno) {
    return (
      <>
        <PageHero
          eyebrow="Conta"
          title="Entrar"
          lede="A conta serve para os cursos: guarda seu nome e e-mail, e nada mais."
          breadcrumbs={[
            { name: "Início", path: "/" },
            { name: "Minha conta", path: "/minha-conta" },
          ]}
        />
        <section className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal>
              <EntrarAluno curso="" motivo="Entre com sua conta do Google" />
            </Reveal>
            <p className="mt-8 leading-relaxed text-faint">
              Ainda não tem cursos para acessar?{" "}
              <Link href="/cursos" className="text-[var(--accent)] underline underline-offset-4">
                Veja o que já está disponível
              </Link>
              {" "}— parte do conteúdo é aberta e não exige conta nenhuma.
            </p>
          </div>
        </section>
      </>
    );
  }

  /**
   * Percorre os cursos publicados e pergunta, um a um, se esta pessoa tem
   * acesso. É pouco elegante e é o certo: a alternativa seria listar as
   * matrículas do banco, e aí um curso despublicado continuaria aparecendo na
   * conta de quem se matriculou — prometendo um conteúdo que não existe mais.
   */
  const cursos = cursosPublicados();
  /** Tipado à mão: o array nasce vazio, e o TypeScript não teria de onde inferir. */
  const meus: {
    curso: (typeof cursos)[number];
    matricula: { criadoEm: string };
    fim: Date | null;
    vencido: boolean;
  }[] = [];
  for (const curso of cursos) {
    const nivel = acessoAgora(curso);
    if (nivel === "livre") continue;
    const matricula = matriculasConfiguradas()
      ? await buscarMatricula(aluno.email, curso.slug)
      : null;
    if (!matricula) continue;
    const fim = fimDoAcesso(curso, matricula);
    meus.push({ curso, matricula, fim, vencido: !!fim && fim < new Date() });
  }

  const abertos = cursos.filter((c) => acessoAgora(c) === "livre");

  /**
   * A conta de pontos nasce aqui, na primeira visita — não no login.
   *
   * É a primeira tela em que ela pode ser vista, e criar registro para quem
   * entrou uma vez e nunca voltou seria encher o banco de contas mortas.
   */
  const pontos = pontosConfigurados() ? await contaDe(aluno.email, aluno.nome) : null;

  /**
   * Os cursos pagos que ela ainda não tem — a lista do resgate.
   *
   * Oferecer um curso que a pessoa já possui gastaria o direito dela por nada,
   * e a rota recusaria depois. Melhor não mostrar.
   */
  const elegivel = pontos ? await podeResgatar(aluno.email, pontos.total) : null;
  const resgataveis = elegivel?.pode
    ? cursos
        .filter((c) => acessoAgora(c) === "pago" && !meus.some((m) => m.curso.slug === c.slug))
        .map((c) => ({ slug: c.slug, titulo: c.titulo }))
    : [];

  return (
    <>
      <PageHero
        eyebrow="Conta"
        title={<>Olá, {aluno.nome.split(" ")[0] || "tudo bem"}</>}
        lede={`Você entrou como ${aluno.email}.`}
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Minha conta", path: "/minha-conta" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          {pontos && (
            <div className="mb-12">
              <MeusPontos conta={pontos} />
              {elegivel?.pode && resgataveis.length > 0 && (
                <Resgatar cursos={resgataveis} restantes={elegivel.restantes} />
              )}
            </div>
          )}

          <h2 className="font-display text-2xl font-medium">Seus cursos</h2>

          {meus.length === 0 ? (
            <Reveal>
              <div className="mt-3">
                <p className="leading-relaxed text-muted">
                  Você ainda não tem nenhum curso liberado nesta conta. Se já
                  pagou por algum, o acesso é liberado para o e-mail informado no
                  pagamento — se foi outro, entre com ele.
                </p>
                <Link href="/cursos" className="btn-primary mt-6">
                  Ver os cursos
                </Link>
              </div>
            </Reveal>
          ) : (
            <div className="mt-5 border-b hairline">
              {meus.map(({ curso, matricula, fim, vencido }, i) => {
                const total = aulasDo(curso).length;
                return (
                  <Reveal key={curso.slug} delay={i * 60}>
                    <Link
                      href={`/cursos/${curso.slug}`}
                      className="group block border-t hairline py-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <p className="font-display text-xl font-medium group-hover:text-[var(--accent)]">{curso.titulo}</p>
                        <span
                          className={`text-sm font-semibold ${
                            vencido ? "text-red-400" : "text-[var(--accent)]"
                          }`}
                        >
                          {vencido ? "acesso vencido" : "liberado"}
                        </span>
                      </div>
                      <p className="mt-1.5 text-muted">{curso.resumo}</p>
                      <p className="mt-2 text-sm text-faint">
                        {total} aula{total === 1 ? "" : "s"} ·{" "}
                        {fim
                          ? `${vencido ? "venceu" : "vence"} em ${fim.toLocaleDateString("pt-BR")}`
                          : textoDoAcesso(curso).toLowerCase()}
                        {" · desde "}
                        {new Date(matricula.criadoEm).toLocaleDateString("pt-BR")}
                      </p>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}

          {abertos.length > 0 && (
            <>
              <h2 className="font-display mt-14 text-2xl font-medium">
                Abertos a qualquer pessoa
              </h2>
              <p className="mt-2 text-muted">
                Estes não precisam de conta — estão aqui só para você não perdê-los
                de vista.
              </p>
              <div className="mt-5 border-b hairline">
                {abertos.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/cursos/${c.slug}`}
                    className="group block border-t hairline py-5"
                  >
                    <p className="font-display text-xl font-medium group-hover:text-[var(--accent)]">{c.titulo}</p>
                    <p className="mt-1.5 text-muted">{c.resumo}</p>
                  </Link>
                ))}
              </div>
            </>
          )}

          <div className="mt-14">
            <h2 className="font-display text-2xl font-medium">Sobre esta conta</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Ela guarda apenas <strong className="text-[var(--fg)]">seu nome e
              e-mail</strong>, e a data em que cada curso foi liberado. Não guarda
              senha, não registra o que você assistiu e{" "}
              <strong className="text-[var(--fg)]">não dá acesso a nenhum dado
              clínico</strong> — conta de aluno e cadastro de paciente são coisas
              separadas no site.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Para apagar sua conta, escreva para {site.email}. Detalhes na{" "}
              <Link href="/politica-de-privacidade" className="underline underline-offset-4">
                política de privacidade
              </Link>{" "}
              e nos{" "}
              <Link href="/termos-dos-cursos" className="underline underline-offset-4">
                termos dos cursos
              </Link>
              .
            </p>
            <SairDaConta />
          </div>
        </div>
      </section>
    </>
  );
}
