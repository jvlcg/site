import Link from "next/link";
import type { ReactNode } from "react";

export type ItemDeFio = {
  title: string;
  text: ReactNode;
  /** Linha curta acima do título: um período, um número de etapa. */
  antes?: string;
  /** Linha curta entre o título e o texto: um lugar. */
  local?: string;
  /** Quando existe, o título vira link. */
  href?: string;
  /** Âncora do item na página. */
  id?: string;
};

const COLUNAS = {
  2: "sm:grid-cols-2 sm:gap-x-16",
  3: "sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3",
  4: "sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4",
};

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
  numerada = false,
  className = "",
}: {
  itens: ItemDeFio[];
  colunas?: 2 | 3 | 4;
  /** Nível do título. Não pule nível: leitor de tela navega por eles. */
  titulo?: "h2" | "h3";
  /** Etapas em ordem. */
  numerada?: boolean;
  className?: string;
}) {
  const Lista = numerada ? "ol" : "ul";
  return (
    <Lista className={`grid ${COLUNAS[colunas]} ${className}`}>
      {itens.map((item, i) => (
        <li key={item.title} id={item.id} className="scroll-mt-28 border-t hairline pt-5 pb-9">
          {numerada && (
            <span aria-hidden="true" className="font-display mb-2 block text-2xl text-[var(--accent)]">
              {i + 1}
            </span>
          )}
          {item.antes && <p className="mb-1 text-sm text-faint">{item.antes}</p>}
          <Titulo className="font-display text-[1.45rem] font-medium leading-snug text-[var(--fg)]">
            {item.href ? (
              <Link href={item.href} className="underline-offset-4 hover:text-[var(--accent)] hover:underline">
                {item.title}
              </Link>
            ) : (
              item.title
            )}
          </Titulo>
          {item.local && <p className="mt-1 text-sm text-faint">{item.local}</p>}
          <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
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
