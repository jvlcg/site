"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { guardar, lerGuardado } from "@/lib/guardado";
import { useDescendo } from "./useDescendo";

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
  const descendo = useDescendo();
  const [rotulo, setRotulo] = useState(false);

  useEffect(() => {
    // aparece junto com o botão do WhatsApp, depois da primeira rolagem
    const aoRolar = () => setVisivel(window.scrollY > 420);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    if (!visivel || lerGuardado(CHAVE) === "1") return;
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
      /* sai da frente com o menu ou o assistente aberto, ver globals.css */
      data-flutuante=""
      className={`fixed bottom-[11rem] right-6 z-40 hidden items-center gap-3 transition-all duration-500 md:flex ${
        visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      } ${descendo ? "max-[1375px]:invisible max-[1375px]:opacity-0" : ""}`}
    >
      <span
        aria-hidden="true"
        className={`glass whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium shadow-lg transition-all duration-500 ${
          rotulo ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-3 opacity-0"
        }`}
      >
        Cadastro de pacientes
      </span>

      <Link
        href="/cadastro"
        aria-label="Cadastro de pacientes"
        title="Cadastro de pacientes"
        /* invisível, sai também do Tab e do leitor de tela, como o do WhatsApp */
        tabIndex={visivel ? undefined : -1}
        aria-hidden={visivel ? undefined : true}
        onClick={() => guardar(CHAVE, "1")}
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
          {/* ficha de cadastro */}
          <path d="M15.5 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z" />
          <path d="M15 3v4.5h5" />
          <path d="M8 12h8M8 16h5" />
        </svg>
      </Link>
    </div>
  );
}
