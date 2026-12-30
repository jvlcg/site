import type { ReactNode } from "react";
import { SecaoDupla } from "./SecaoDupla";

export type FaqItem = { question: string; answer: string };

/** Uma pergunta que abre e fecha. Usada em toda lista de perguntas do site. */
export function Pergunta({
  titulo,
  children,
  aberta = false,
  grupo,
}: {
  titulo: ReactNode;
  children: ReactNode;
  aberta?: boolean;
  /** Perguntas do mesmo grupo se fecham quando outra abre. */
  grupo?: string;
}) {
  return (
    <details className="group border-b hairline" name={grupo} open={aberta}>
      <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-medium leading-snug transition-colors hover:text-[var(--accent)] [&::-webkit-details-marker]:hidden">
        {titulo}
        <span
          aria-hidden="true"
          className="shrink-0 text-2xl font-normal leading-none text-faint transition-transform duration-300 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="max-w-[65ch] pb-7 leading-relaxed text-muted">{children}</div>
    </details>
  );
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t hairline">
      {items.map((item) => (
        <Pergunta key={item.question} titulo={item.question} grupo="faq">
          <p>{item.answer}</p>
        </Pergunta>
      ))}
    </div>
  );
}

export function SecaoPerguntas({
  titulo = "Perguntas frequentes",
  itens,
}: {
  titulo?: string;
  itens: FaqItem[];
}) {
  return (
    <SecaoDupla titulo={titulo}>
      <FaqAccordion items={itens} />
    </SecaoDupla>
  );
}
