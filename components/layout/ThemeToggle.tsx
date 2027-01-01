"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

/**
 * Alternador de tema.
 *
 * `variant="linha"` é a versão do menu no celular, com o nome escrito. O ícone
 * sozinho basta no desktop, onde existe a dica ao passar o mouse; em tela de
 * toque não há dica, e sem o texto o botão passa despercebido.
 *
 * O ícone segue a classe `dark` do `<html>` pelo CSS, e não pelo estado do
 * React: assim ele já aparece certo no primeiro quadro.
 */
export function ThemeToggle({ variant = "icon" }: { variant?: "icon" | "linha" }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";
  const acao = mounted ? (isDark ? "Ativar modo claro" : "Ativar modo escuro") : "Alternar tema";
  const alternar = () => setTheme(isDark ? "light" : "dark");

  const icones = (
    <>
      {/* sol — visível no tema escuro, porque o clique leva ao claro */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] -rotate-90 scale-50 opacity-0 transition-all duration-500 dark:rotate-0 dark:scale-100 dark:opacity-100"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      {/* lua — visível no tema claro, porque o clique leva ao escuro */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] transition-all duration-500 dark:rotate-90 dark:scale-50 dark:opacity-0"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </>
  );

  if (variant === "linha") {
    return (
      <button type="button" onClick={alternar} className="inline-flex min-h-12 items-center gap-2">
        <span className="relative flex h-5 w-5 items-center justify-center">{icones}</span>
        {mounted && !isDark ? "Modo escuro" : "Modo claro"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label={acao}
      /* dica nativa ao passar o mouse — jeito mais barato de revelar o que o ícone faz */
      title={acao}
      onClick={alternar}
      className="botao-icone"
    >
      {icones}
    </button>
  );
}
