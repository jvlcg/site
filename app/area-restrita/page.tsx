import type { Metadata } from "next";
import { PainelRestrito } from "@/components/ui/PainelRestrito";

/**
 * Área restrita do Dr. José Victor.
 *
 * `noindex, nofollow` e sem link nenhum apontando para cá: quem não sabe o
 * endereço não chega. Isso não é a segurança — a segurança é a senha e o
 * cookie assinado na API —, é só uma camada a menos de exposição.
 */
export const metadata: Metadata = {
  title: "Área restrita",
  robots: { index: false, follow: false, nocache: true },
};

export default function AreaRestritaPage() {
  return (
    <section className="mx-auto min-h-screen max-w-7xl px-5 pt-32 pb-24 sm:px-8 sm:pt-36">
      <h1 className="display-apple text-[2.2rem] sm:text-[2.8rem]">Área restrita</h1>
      <div className="mt-8 max-w-4xl">
        <PainelRestrito />
      </div>
    </section>
  );
}
