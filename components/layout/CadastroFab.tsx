"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Atalho flutuante para o cadastro de pacientes.
 *
 * Fica acima do assistente de IA, formando uma coluna à direita:
 * WhatsApp (embaixo) → assistente → cadastro.
 *
 * Só em tela larga. No celular três círculos empilhados cobriam o fim das
 * linhas do texto, e ali o convite ao cadastro já é feito pelo Estetô e pelo
 * link do rodapé.
 *
 * O rótulo escrito aparece sozinho depois de alguns segundos e some — ícone
 * solto não diz a que veio, e um balão que fica para sempre vira ruído. Some de
 * vez assim que a pessoa toca nele ou já está na página de cadastro.
 */

const CHAVE = "cadastro-convite-visto";

export function CadastroFab() {
  const caminho = usePathname();
  const [visivel, setVisivel] = useState(false);
  const [rotulo, setRotulo] = useState(false);

  useEffect(() => {
    // aparece junto com o botão do WhatsApp, depois da primeira rolagem
    const aoRolar = () => setVisivel(window.scrollY > 420);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    if (!visivel || localStorage.getItem(CHAVE) === "1") return;
    const abre = setTimeout(() => setRotulo(true), 2500);
    const fecha = setTimeout(() => setRotulo(false), 11000);
    return () => {
      clearTimeout(abre);
      clearTimeout(fecha);
    };
  }, [visivel]);

  // na própria página de cadastro o atalho não tem função
  if (caminho === "/cadastro") return null;

  return (
    <div
      /* sai da frente com o menu de toque aberto — ver globals.css */
      data-flutuante=""
      className={`fixed bottom-[11rem] right-6 z-40 hidden items-center gap-3 transition-all duration-500 md:flex ${
        visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span
        aria-hidden="true"
        className={`glass whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium shadow-lg transition-all duration-500 ${
          rotulo ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-3 opacity-0"
        }`}
      >
        Cadastre-se e tenha canal direto
      </span>

      <Link
        href="/cadastro"
        aria-label="Cadastro de pacientes — canal direto com o consultório"
        title="Cadastro de pacientes"
        onClick={() => localStorage.setItem(CHAVE, "1")}
        className="glass flex h-14 w-14 items-center justify-center rounded-full shadow-[0_6px_18px_-8px_rgba(0,0,0,0.45)]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-6 w-6 text-[var(--accent)]"
        >
          {/* ficha de cadastro com uma estrela: identificação + condição própria */}
          <path d="M15.5 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z" />
          <path d="M15 3v4.5h5" />
          <path d="m11 10.5 1.05 2.13 2.35.34-1.7 1.66.4 2.34-2.1-1.11-2.1 1.1.4-2.33-1.7-1.66 2.35-.34z" />
        </svg>
      </Link>
    </div>
  );
}
