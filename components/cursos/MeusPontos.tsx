import type { ReactNode } from "react";
import { TITULO_DE_ITEM } from "@/components/ui/ListaDeFios";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { NIVEIS, nivelDe } from "@/lib/niveis";
import type { Conta } from "@/lib/pontos";
import { site } from "@/lib/site-config";
import { CopiarLink } from "./CopiarLink";

/**
 * O placar do aluno: nível, pontos e o link de indicação.
 *
 * ## O aviso que não é letra miúda
 *
 * "Valem só dentro deste site" aparece em texto normal, não em rodapé cinza. É
 * a diferença entre um programa de cortesia e algo que pareça moeda — e a
 * segunda coisa é regulada. Vale para quem lê e vale para quem audita.
 *
 * ## Por que não há ranking público
 *
 * A tentação óbvia num sistema de pontos é mostrar os primeiros colocados.
 * Aqui isso significaria publicar que fulano é paciente ou aluno de um médico
 * — e, dependendo do curso, insinuar a condição de saúde dele. Não existe
 * versão segura disso num site de consultório.
 */
export function MeusPontos({ conta, children }: { conta: Conta; children?: ReactNode }) {
  const nivel = nivelDe(conta.total);
  const link = `${site.url}/r/${conta.codigo}`;
  /*
    Do zero ao próximo nível, e não só o trecho entre um nível e outro: com 60
    pontos, quem tinha acabado de chegar ao Bronze via a barra vazia.
  */
  const cheio = nivel.proximo ? Math.min(100, Math.round((conta.total / nivel.proximo.minimo) * 100)) : 100;

  return (
    <>
      <SecaoDupla titulo="Seus pontos">
        <p className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <span className={TITULO_DE_ITEM}>Nível {nivel.nome}</span>
          <span className="font-mono-tech text-muted">
            {conta.total} {conta.total === 1 ? "ponto" : "pontos"}
          </span>
        </p>
        {nivel.proximo && (
          <>
            <div
              aria-hidden="true"
              className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--fg)_14%,transparent)]"
            >
              <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${cheio}%` }} />
            </div>
            <p className="mt-3 text-muted">
              Faltam {nivel.faltam} para o nível {nivel.proximo.nome}, que começa em{" "}
              {nivel.proximo.minimo} pontos.
            </p>
          </>
        )}

        <table className="mt-9 w-full border-collapse text-left">
          <caption className={`pb-3 text-left ${TITULO_DE_ITEM}`}>Os níveis</caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Nível</th>
              <th scope="col">Pontos</th>
              <th scope="col">O que dá</th>
            </tr>
          </thead>
          <tbody>
            {NIVEIS.map((n) => {
              const atual = n.nome === nivel.nome;
              return (
                <tr
                  key={n.nome}
                  className={`border-t hairline align-baseline ${atual ? "text-[var(--accent)]" : "text-muted"}`}
                >
                  <th scope="row" className="py-3 pr-6 font-semibold">
                    {n.nome}
                    {atual && <span className="block text-sm font-normal">você está aqui</span>}
                  </th>
                  <td className="font-mono-tech whitespace-nowrap py-3 pr-6">{n.minimo}</td>
                  <td className="py-3">{n.beneficio}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {conta.eventos.length > 0 && (
          <div className="mt-9">
            <h3 className={TITULO_DE_ITEM}>Como você somou</h3>
            <ul className="mt-3 border-b hairline">
              {conta.eventos.slice(0, 8).map((e, i) => (
                <li key={i} className="flex items-baseline justify-between gap-4 border-t hairline py-3">
                  <span className="min-w-0 text-muted">
                    {ROTULOS[e.tipo] ?? e.tipo}
                    {/* Extratos antigos têm aqui o nome de quem se cadastrou. */}
                    {e.nota && e.tipo !== "indicacaoConfirmada" && `: ${e.nota}`}
                  </span>
                  <span className="font-mono-tech shrink-0">+{e.pontos}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {children}

        <p className="mt-9 leading-relaxed text-muted">
          Os pontos são uma cortesia do consultório e{" "}
          <strong className="text-[var(--fg)]">valem só dentro deste site</strong>. Não são
          dinheiro, não podem ser vendidos, trocados nem transferidos, e não dão prioridade na
          agenda nem vantagem no atendimento. A tabela pode mudar, mas ponto lançado não é
          retirado.
        </p>
      </SecaoDupla>

      <SecaoDupla titulo="Seu link de indicação">
        <p className="leading-relaxed text-muted">
          Cada cadastro feito por este link soma 50 pontos para você. O extrato mostra os pontos,
          sem dizer quem se cadastrou.
        </p>
        <p className="mt-4 break-all rounded-lg border hairline px-4 py-3">{link}</p>
        <CopiarLink link={link} />
      </SecaoDupla>
    </>
  );
}

const ROTULOS: Record<string, string> = {
  contaCriada: "Conta criada",
  cadastroCompleto: "Cadastro preenchido",
  indicacaoConfirmada: "Cadastro feito pelo seu link",
  cursoConcluido: "Curso concluído",
  reconhecimento: "Reconhecimento do consultório",
};
