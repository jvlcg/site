import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

export type ItemDeFio = {
  title: string;
  text: ReactNode;
  /** Quando existe, o título vira link. */
  href?: string;
  /** Âncora do item na página. */
  id?: string;
};

const COLUNAS = {
  1: "",
  2: "sm:grid-cols-2 sm:gap-x-16",
  3: "sm:gap-x-12 lg:grid-cols-3",
  4: "sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4",
};

/** O tamanho de todo título de item do site. */
export const TITULO_DE_ITEM = "font-display text-[1.45rem] font-medium leading-snug";

/*
  `-mb-9` devolve o respiro de baixo da última linha. Sem isto, a seção
  seguinte a uma lista ficava 36 px mais longe que as outras.
*/
const FECHO = "-mb-9";

/**
 * Itens do mesmo peso, separados por um fio, sem caixa em volta.
 *
 * Substitui a grade de cartões, que o site repetia em quase toda página. O fio
 * é de cada item, em cima, e não da lista: assim as colunas ficam iguais e a
 * última linha não termina num traço solto.
 *
 * Escolha `colunas` pela quantidade de itens, para a última linha fechar.
 */
export function ListaDeFios({
  itens,
  colunas = 2,
  titulo: Titulo = "h3",
  className = "",
}: {
  itens: ItemDeFio[];
  colunas?: 1 | 2 | 3 | 4;
  /** Nível do título. Não pule nível: leitor de tela navega por eles. */
  titulo?: "h2" | "h3";
  className?: string;
}) {
  // três colunas viram duas no tablet só quando a conta fecha
  const noTablet = colunas === 3 && itens.length % 2 === 0 ? "sm:grid-cols-2" : "";
  return (
    <ul className={`grid ${COLUNAS[colunas]} ${noTablet} ${FECHO} ${className}`}>
      {itens.map((item) => (
        <li key={item.title} id={item.id} className="scroll-mt-28 border-t hairline pt-5 pb-9">
          <Titulo className={TITULO_DE_ITEM}>
            {item.href ? (
              <Link href={item.href} className="text-[var(--accent)] underline-offset-4 hover:underline">
                {item.title}
              </Link>
            ) : (
              item.title
            )}
          </Titulo>
          <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export type ItemComMargem = {
  /** O ano, o período. Numa lista `numerada`, o número entra sozinho. */
  margem?: string;
  title: string;
  /** Linha curta entre o título e o texto: um lugar, um periódico. */
  local?: ReactNode;
  text?: ReactNode;
  id?: string;
};

/**
 * Uma linha por item, com o número da etapa, o ano ou o período na margem
 * esquerda, como em lista bibliográfica.
 */
export function ListaComMargem({
  itens,
  largura = "8rem",
  numerada = false,
  titulo: Titulo = "h3",
  className = "",
}: {
  itens: ItemComMargem[];
  /** Largura da margem, para o texto mais comprido dela caber numa linha. */
  largura?: string;
  /** Etapas em ordem. */
  numerada?: boolean;
  titulo?: "h2" | "h3";
  className?: string;
}) {
  const Lista = numerada ? "ol" : "ul";
  return (
    <Lista className={`${FECHO} ${className}`} style={{ "--margem": numerada ? "2.75rem" : largura } as CSSProperties}>
      {itens.map((item, i) => (
        <li
          key={item.title}
          id={item.id}
          className={`grid scroll-mt-28 gap-y-1 border-t hairline pt-5 pb-9 ${
            numerada ? "grid-cols-[var(--margem)_1fr]" : "gap-x-6 sm:grid-cols-[var(--margem)_1fr]"
          }`}
        >
          {numerada ? (
            <span aria-hidden="true" className="font-display text-[1.45rem] leading-snug text-[var(--accent)]">
              {i + 1}
            </span>
          ) : (
            <p className="font-mono-tech font-semibold text-[var(--accent)] sm:pt-1">{item.margem}</p>
          )}
          <div>
            <Titulo className={TITULO_DE_ITEM}>{item.title}</Titulo>
            {item.local && <p className="mt-1 text-sm text-faint">{item.local}</p>}
            {item.text && <p className="mt-2 leading-relaxed text-muted">{item.text}</p>}
          </div>
        </li>
      ))}
    </Lista>
  );
}

/** Frases soltas, uma por linha, separadas por fio. */
export function ListaSimples({ itens }: { itens: string[] }) {
  return (
    <ul className="border-t hairline">
      {itens.map((item) => (
        <li key={item} className="border-b hairline py-5 text-lg leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  );
}
