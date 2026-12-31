import type { Metadata } from "next";
import Link from "next/link";
import { ListaDeFios, TITULO_DE_ITEM } from "@/components/ui/ListaDeFios";
import { PageHero } from "@/components/ui/PageHero";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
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
  const haAbertos = cursosPublicados().some((c) => acessoAgora(c) === "livre");

  if (!aluno) {
    return (
      <>
        <PageHero
          compacto
          title="Entrar"
          lede="A conta é gratuita. Serve para baixar os materiais de apoio e para os cursos que pedem conta."
          breadcrumbs={[
            { name: "Início", path: "/" },
            { name: "Minha conta", path: "/minha-conta" },
          ]}
        />
        <section className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <EntrarAluno curso="" motivo="Entre com sua conta do Google" />
            {haAbertos && (
              <p className="mt-8 leading-relaxed text-muted">
                Para assistir às{" "}
                <Link href="/cursos" className="text-[var(--accent)] underline underline-offset-4">
                  aulas abertas
                </Link>{" "}
                não é preciso entrar.
              </p>
            )}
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

  /** Enquanto todo curso é aberto, não há o que liberar, nem aula para marcar. */
  const haFechados = cursos.length > abertos.length;

  return (
    <>
      <PageHero
        compacto
        title={<>Olá, {aluno.nome.split(" ")[0] || "tudo bem"}</>}
        lede={`Você entrou como ${aluno.email}.`}
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Minha conta", path: "/minha-conta" },
        ]}
      />

      {/*
        Primeiro, porque é por ele que quase todo mundo cria a conta: o botão
        fica em /medicina-esportiva, e quem voltava logado não achava o PDF.
      */}
      <SecaoDupla titulo="Material de apoio" className="">
        <h3 className={TITULO_DE_ITEM}>Treino e alimentação</h3>
        <p className="mt-2 leading-relaxed text-muted">
          O guia de quatro páginas com o que vale para quase todo mundo.
        </p>
        {/* `download`: no celular, abrir o PDF numa aba costuma dar em tela branca */}
        <a href="/api/material/treino-e-alimentacao" download className="btn-primary mt-6">
          Baixar o PDF
        </a>
      </SecaoDupla>

      {haFechados && (
        <SecaoDupla titulo="Seus cursos">
          {meus.length === 0 ? (
            <>
              <p className="text-lg leading-relaxed text-muted">
                Nenhum curso liberado nesta conta. Se você já pagou por algum, o acesso sai para o
                e-mail informado no pagamento. Se foi outro, entre com ele.
              </p>
              <Link href="/cursos" className="btn-ghost mt-6">
                Ver os cursos
              </Link>
            </>
          ) : (
            <ul className="border-b hairline">
              {meus.map(({ curso, matricula, fim, vencido }) => {
                const total = aulasDo(curso).length;
                return (
                  <li key={curso.slug} className="border-t hairline py-5">
                    <h3 className={TITULO_DE_ITEM}>
                      <Link
                        href={`/cursos/${curso.slug}`}
                        className="text-[var(--accent)] underline-offset-4 hover:underline"
                      >
                        {curso.titulo}
                      </Link>
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{curso.resumo}</p>
                    <p className="mt-2 text-sm text-faint">
                      {vencido && <strong className="texto-erro font-semibold">Acesso vencido. </strong>}
                      {total} aula{total === 1 ? "" : "s"},{" "}
                      {fim
                        ? `${vencido ? "venceu" : "vence"} em ${fim.toLocaleDateString("pt-BR")}`
                        : textoDoAcesso(curso).toLowerCase()}
                      {", desde "}
                      {new Date(matricula.criadoEm).toLocaleDateString("pt-BR")}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </SecaoDupla>
      )}

      {abertos.length > 0 && (
        <SecaoDupla titulo="Aulas abertas" lede="Qualquer pessoa assiste, com ou sem conta.">
          <ListaDeFios
            colunas={1}
            itens={abertos.map((c) => ({ title: c.titulo, text: c.resumo, href: `/cursos/${c.slug}` }))}
          />
        </SecaoDupla>
      )}

      {pontos && (
        <MeusPontos conta={pontos}>
          {elegivel?.pode && resgataveis.length > 0 && (
            <Resgatar cursos={resgataveis} restantes={elegivel.restantes} />
          )}
        </MeusPontos>
      )}

      <SecaoDupla titulo="Sobre esta conta" apoio={<div className="mt-7"><SairDaConta /></div>}>
        <p className="leading-relaxed text-muted">
          Ela guarda o seu nome, o seu e-mail
          {haFechados ? ", as aulas que você marcou como assistidas" : ""} e o extrato de pontos. Não
          guarda senha e não dá acesso a nenhum dado clínico: a conta dos cursos e o cadastro de
          paciente ficam separados.
        </p>
        <p className="mt-4 leading-relaxed text-muted">
          Para apagar a conta, escreva para{" "}
          <a href={`mailto:${site.email}`} className="text-[var(--accent)] underline underline-offset-4">
            {site.email}
          </a>
          . Os detalhes estão na{" "}
          <Link
            href="/politica-de-privacidade#conta"
            className="text-[var(--accent)] underline underline-offset-4"
          >
            política de privacidade
          </Link>{" "}
          e nos{" "}
          <Link href="/termos-dos-cursos" className="text-[var(--accent)] underline underline-offset-4">
            termos dos cursos
          </Link>
          .
        </p>
      </SecaoDupla>
    </>
  );
}
