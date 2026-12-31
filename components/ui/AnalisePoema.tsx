import Link from "next/link";

type Props = {
  slug: string;
  titulo: string;
  paragrafos: string[];
};

/**
 * A leitura crítica que abre embaixo do poema, na listagem.
 *
 * É um `<details>` nativo, e não um acordeão em React, por três motivos que
 * pesam juntos: abre e fecha sem JavaScript nenhum (portanto funciona antes da
 * hidratação e para quem bloqueia scripts), o navegador já entrega a
 * semântica de "botão que revela conteúdo" para leitores de tela, e o Ctrl+F
 * do navegador encontra o texto mesmo com o bloco fechado — o Chrome abre o
 * `<details>` sozinho ao achar o termo dentro.
 *
 * O conteúdo fica no HTML mesmo fechado. Isso é de propósito: quem chega pelo
 * Google numa busca por um verso precisa que o texto esteja lá para ser
 * indexado.
 */
export function AnalisePoema({ slug, titulo, paragrafos }: Props) {
  if (paragrafos.length === 0) return null;

  return (
    <details className="group mt-6">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-[var(--accent)] underline-offset-4 marker:content-none hover:underline [&::-webkit-details-marker]:hidden">
        {/*
          Uma seta só, girando. Dois ícones trocados por CSS piscariam no
          instante da troca; um único glifo com `rotate` transiciona limpo.
        */}
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-open:rotate-90"
        >
          <path
            d="M6 3.5 10.5 8 6 12.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>
          <span className="group-open:hidden">Ler a análise</span>
          <span className="hidden group-open:inline">Fechar a análise</span>
          {/* o que está escrito no botão faz parte do nome dele: quem usa a voz diz o que vê */}
          <span className="sr-only"> de {titulo}</span>
        </span>
      </summary>

      <div className="mt-3 border-t hairline pt-5">
        <div className="space-y-4 leading-relaxed text-muted">
          {paragrafos.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <Link
          href={`/poemas/${slug}`}
          className="mt-4 inline-block font-medium text-[var(--accent)] underline-offset-4 hover:underline"
        >
          Abrir a página deste poema
        </Link>
      </div>
    </details>
  );
}
