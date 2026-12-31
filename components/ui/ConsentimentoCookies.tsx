"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Aviso de cookies e medição de audiência.
 *
 * ## Por que isto existe, e por que num site de médico existe com mais razão
 *
 * O site usa Google Analytics. Até agora ele subia sozinho, sem avisar
 * ninguém — o que é o padrão da internet brasileira e continua sendo um risco
 * desnecessário aqui.
 *
 * A LGPD não exige "banner de cookie" com essas palavras; o que ela exige é
 * **base legal e transparência** para tratar dado pessoal, e identificador de
 * navegação é dado pessoal. Para medição de audiência caberia legítimo
 * interesse — mas legítimo interesse pede, no mínimo, aviso claro e um jeito
 * de recusar, e nenhum dos dois existia.
 *
 * O que muda o cálculo é o contexto: **quem visita este site pode estar
 * pesquisando a própria doença.** A página visitada revela, por dedução, um
 * interesse de saúde — e dado de saúde é categoria especial na LGPD, com
 * exigência maior. Não é que o Analytics receba diagnóstico; é que o rastro
 * "esta pessoa leu três vezes a página de cannabis medicinal" é mais sensível
 * num consultório do que numa loja de sapatos.
 *
 * Por isso aqui a escolha é **consentimento antes**, e não aviso depois: o
 * Analytics só sobe se a pessoa disser sim.
 *
 * ## O que NÃO fica atrás do consentimento
 *
 * Nada que o site precise para funcionar. Tema, som, sessão de aluno, o
 * identificador de quem já votou num artigo — tudo isso é cookie estritamente
 * necessário, não vai para terceiro nenhum, e continua funcionando com o aviso
 * na tela ou recusado. Pedir permissão para lembrar que a pessoa escolheu tema
 * escuro seria transformar transparência em burocracia.
 *
 * ## Detalhes de implementação que não são detalhe
 *
 * **Nada aparece antes da montagem.** Renderizar o aviso no HTML e escondê-lo
 * depois faria a barra piscar em toda visita, inclusive para quem já
 * respondeu — e piscar é pior do que aparecer.
 *
 * **A escolha fica em `localStorage`, não em cookie.** Guardar a recusa num
 * cookie seria responder "não quero ser marcado" criando uma marca.
 *
 * **Dá para mudar de ideia.** A decisão é revogável a qualquer momento pelo
 * link no rodapé — é direito expresso da LGPD, e sem caminho de volta o "sim"
 * vale menos.
 */

const CHAVE = "consentimento-medicao";

export type Escolha = "aceito" | "recusado";

/** Lê a escolha guardada. `null` = ainda não respondeu. */
export function escolhaGuardada(): Escolha | null {
  try {
    const v = localStorage.getItem(CHAVE);
    return v === "aceito" || v === "recusado" ? v : null;
  } catch {
    // navegação anônima com armazenamento bloqueado: trata como "não respondeu"
    return null;
  }
}

/**
 * Evento disparado quando a escolha muda.
 *
 * É o que permite ao Analytics subir **no mesmo instante** em que a pessoa
 * aceita, em vez de só na próxima página. Sem isso, quem aceita e sai não é
 * contado — e a pessoa teria clicado em "aceitar" para nada.
 */
export const EVENTO = "consentimento-mudou";

export function ConsentimentoCookies() {
  const [mostrar, setMostrar] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);

  /*
    No celular ele espera a pessoa rolar. Aberto de cara, cobria inteiros os
    dois botões da primeira tela, "Agendar consulta" e "Conhecer". Esperar não
    tem custo: nada é medido antes da resposta.
  */
  useEffect(() => {
    if (escolhaGuardada() !== null) return;
    if (window.matchMedia("(min-width: 640px)").matches) return setMostrar(true);

    const aoRolar = () => {
      if (window.scrollY > window.innerHeight * 0.4) setMostrar(true);
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    // página que cabe na tela não tem o que rolar
    const curta = setTimeout(() => {
      if (document.documentElement.scrollHeight - window.innerHeight < 80) setMostrar(true);
    }, 1500);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      clearTimeout(curta);
    };
  }, []);

  /*
    Conta à folha de estilo a altura que ele ocupa. É o que impede o foco do
    teclado de parar embaixo dele e, no celular, o que levanta o botão do
    WhatsApp (ver `--aviso` em globals.css).
  */
  useEffect(() => {
    const aviso = caixa.current;
    if (!mostrar || !aviso) return;
    const raiz = document.documentElement;
    const vigia = new ResizeObserver(() =>
      raiz.style.setProperty("--aviso", `${aviso.offsetHeight + 16}px`)
    );
    vigia.observe(aviso);
    raiz.dataset.aviso = "aberto";
    return () => {
      vigia.disconnect();
      raiz.style.removeProperty("--aviso");
      delete raiz.dataset.aviso;
    };
  }, [mostrar]);

  const responder = useCallback((escolha: Escolha) => {
    try {
      localStorage.setItem(CHAVE, escolha);
    } catch {
      /* sem armazenamento, a escolha vale só nesta página */
    }
    window.dispatchEvent(new CustomEvent(EVENTO, { detail: escolha }));
    setMostrar(false);
  }, []);

  if (!mostrar) return null;

  return (
    /*
      `data-flutuante` faz o aviso sumir junto com os outros quando o menu de
      toque abre — senão ele cobriria os últimos itens da lista em 390 px, que
      é o mesmo defeito já corrigido com o balão do mascote.

      `z-[70]`: acima dos mascotes e do WhatsApp, porque em celular ele divide
      a faixa de baixo com eles e precisa ser o que se lê primeiro.

      Uma barra baixa e larga, e não um cartão alto no canto: em notebook o
      cartão tapava os botões do início de cada página. À direita sobra a coluna
      do WhatsApp e do assistente.
    */
    <div
      ref={caixa}
      data-flutuante=""
      role="dialog"
      aria-label="Aviso sobre medição de audiência"
      className="glass-solido fixed inset-x-3 bottom-3 z-[70] flex flex-wrap items-center gap-x-8 gap-y-3 rounded-xl border hairline px-5 py-3.5 shadow-lg sm:bottom-4 sm:left-8 sm:right-28 sm:max-w-4xl md:flex-nowrap"
    >
      <p className="text-sm leading-relaxed">
        Uma ferramenta mede quais páginas são mais lidas. Ela não recebe seu nome nem o que você
        escreve, e o site funciona igual se você recusar.{" "}
        <Link href="/politica-de-privacidade" className="underline underline-offset-2">
          Política de privacidade
        </Link>
      </p>
      <div className="flex shrink-0 gap-2.5">
        <button type="button" onClick={() => responder("aceito")} className="btn-primary btn-menor">
          Aceitar
        </button>
        {/*
          "Recusar" com o mesmo peso visual de "Aceitar", e não escondido num
          link cinza. Consentimento obtido por botão difícil de achar não é
          consentimento livre — e é exatamente o que a ANPD aponta como vício
          nos avisos que vê por aí.
        */}
        <button type="button" onClick={() => responder("recusado")} className="btn-ghost btn-menor">
          Recusar
        </button>
      </div>
    </div>
  );
}
