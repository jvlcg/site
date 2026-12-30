"use client";

import { useSom } from "@/components/providers/SoundProvider";

/**
 * Liga e desliga o som da interface.
 *
 * `linha` é a do menu no celular, com o desenho; `texto` é a do rodapé, no
 * mesmo molde de "Medição de audiência". Já esteve na barra do topo, onde
 * ocupava o lugar do nome do médico para um ajuste que se faz uma vez.
 */
export function SoundToggle({ variant }: { variant: "linha" | "texto" }) {
  const { ativo, alternar } = useSom();

  if (variant === "texto") {
    return (
      <button
        type="button"
        onClick={alternar}
        aria-pressed={ativo}
        className="text-left transition-colors hover:text-[var(--accent)]"
      >
        Som dos botões: {ativo ? "ligado" : "desligado"}
      </button>
    );
  }

  return (
    <button type="button" onClick={alternar} aria-pressed={ativo} className="inline-flex min-h-12 items-center gap-2">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M11 5 6 9H3v6h3l5 4V5z" />
        {ativo ? (
          <>
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </>
        ) : (
          <path d="M17 9.5l4 5M21 9.5l-4 5" />
        )}
      </svg>
      {ativo ? "Som ligado" : "Som desligado"}
    </button>
  );
}
