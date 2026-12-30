import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Título de seção, com uma linha de apoio opcional.
 *
 * Todo título de seção do site sai daqui, no mesmo tamanho. Título menor que
 * este só dentro de texto corrido e em item de lista.
 */
export function SectionHeading({ title, lede }: { title: ReactNode; lede?: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <Reveal as="h2" delay={60} className="display-apple text-[1.9rem] sm:text-[2.3rem] lg:text-[2.6rem]">
        {title}
      </Reveal>
      {lede && <p className="mt-5 text-lg leading-relaxed text-muted">{lede}</p>}
    </div>
  );
}
