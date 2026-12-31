import Link from "next/link";
import { alunoAtual } from "@/lib/aluno";

/**
 * Um trecho de artigo que só quem tem conta lê.
 *
 * Uso dentro do `.mdx`:
 *
 * ```mdx
 * <SoParaAlunos>
 * Este parágrafo só aparece para quem entrou.
 * </SoParaAlunos>
 * ```
 *
 * ## O que **não** pode ir aqui dentro
 *
 * Nada que a pessoa precise para cuidar da própria saúde. Sinal de alarme,
 * quando procurar um médico, o que é seguro e o que não é — isso é orientação
 * essencial, e cobrar cadastro por ela é problema de ética médica, não de
 * produto. O que cabe aqui é **aprofundamento**: o detalhe do mecanismo, o
 * estudo por trás, o roteiro prático, o exemplo passo a passo.
 *
 * Um artigo em que o trecho fechado é a parte que importa é um artigo mal
 * dividido.
 *
 * ## Por que isto não é cloaking
 *
 * Cloaking é mostrar ao Google uma página e ao visitante outra — penalidade de
 * indexação, não advertência. Aqui o rastreador vê exatamente o que um
 * visitante deslogado vê: o mesmo aviso de conteúdo restrito, no mesmo lugar.
 * Ninguém é enganado.
 *
 * O que declara isso ao Google é o `hasPart` com `isAccessibleForFree: false`
 * apontando para a classe `.trecho-restrito` — montado em
 * `app/blog/[slug]/page.tsx`. É o mesmo mecanismo que jornais usam, e existe
 * justamente para que conteúdo fechado possa ser indexado sem punição.
 *
 * **A classe é contrato, não estilo.** Se ela mudar aqui, tem de mudar lá — do
 * contrário o Google passa a ver conteúdo escondido sem declaração, que é
 * exatamente o caso que ele pune.
 */
export async function SoParaAlunos({ children }: { children: React.ReactNode }) {
  const aluno = await alunoAtual();

  if (aluno) {
    return (
      <div className="trecho-restrito my-8 border-y hairline py-6">
        <p className="text-sm font-semibold text-[var(--accent)]">
          Conteúdo de aluno
        </p>
        {children}
      </div>
    );
  }

  return (
    <div className="trecho-restrito my-8 border-y hairline py-6">
      <p className="font-display text-xl font-medium text-[var(--fg)]">
        Esta parte é um aprofundamento, para quem tem conta
      </p>
      <p className="mt-2 leading-relaxed text-muted">
        O resto do artigo, inclusive quando procurar atendimento, está aberto e
        continua abaixo.
      </p>
      <Link href="/minha-conta" className="btn-primary mt-5">
        Entrar ou criar conta
      </Link>
      <p className="mt-3 text-sm leading-relaxed text-faint">
        A conta é gratuita e entra pelo Google. Guarda seu nome, seu e-mail, as
        aulas que você marcar e os seus pontos. Não dá acesso a dado de
        atendimento.
      </p>
    </div>
  );
}
