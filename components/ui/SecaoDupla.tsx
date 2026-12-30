import type { ReactNode } from "react";
import { SectionHeading } from "./SectionHeading";

/**
 * Título à esquerda, conteúdo à direita: o desenho de toda seção que tem uma
 * lista (etapas, perguntas, linha do tempo, publicações).
 *
 * As margens são as do topo das páginas (`PageHero`). Antes cada seção
 * escolhia a própria largura e centralizava, e a borda esquerda do texto
 * mudava de lugar três ou quatro vezes na mesma página.
 *
 * No computador o título acompanha a rolagem enquanto a lista passa.
 */
export function SecaoDupla({
  titulo,
  lede,
  apoio,
  faixa = false,
  id,
  className = "mt-28",
  children,
}: {
  titulo: ReactNode;
  lede?: string;
  /** Um botão ou uma nota, abaixo do título. */
  apoio?: ReactNode;
  /** Fundo de cor, de ponta a ponta. No máximo uma por página. */
  faixa?: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-28 ${className} ${faixa ? "bg-[var(--faixa)] py-20" : ""}`}>
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="fixa-lateral">
          <SectionHeading title={titulo} lede={lede} />
          {apoio}
        </div>
        {/* `min-w-0`: sem isto, uma palavra comprida alarga a coluna além da tela. */}
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
