import type { ReactNode } from "react";

export type SecaoLegal = { id: string; titulo: string; texto: ReactNode };

/**
 * Política de privacidade e termos: índice à esquerda, texto à direita.
 *
 * A numeração sai da ordem da lista. No celular o índice fica recolhido, para
 * o texto começar na primeira tela.
 */
export function TextoLegal({ secoes, atualizado }: { secoes: SecaoLegal[]; atualizado: string }) {
  const indice = (
    <ol className="space-y-2.5">
      {secoes.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="text-muted underline-offset-4 hover:text-[var(--accent)] hover:underline">
            {i + 1}. {s.titulo}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <section className="mx-auto grid max-w-7xl gap-x-20 gap-y-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
      <nav aria-label="Nesta página" className="fixa-lateral">
        <details className="border-y hairline lg:hidden">
          <summary className="cursor-pointer py-4 font-semibold">Nesta página</summary>
          <div className="pb-5">{indice}</div>
        </details>
        <div className="hidden lg:block">
          <p className="font-display mb-4 text-lg font-medium">Nesta página</p>
          {indice}
        </div>
      </nav>
      <div className="prose-medical max-w-[65ch] min-w-0">
        {secoes.map((s, i) => (
          <section key={s.id} aria-labelledby={s.id}>
            <h2 id={s.id} className={`scroll-mt-28 ${i === 0 ? "!mt-0" : ""}`}>
              {i + 1}. {s.titulo}
            </h2>
            {s.texto}
          </section>
        ))}
        <p className="text-sm text-faint">Última atualização: {atualizado}.</p>
      </div>
    </section>
  );
}
