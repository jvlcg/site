"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Estetoscopio } from "@/components/ui/Estetoscopio";
import { site, whatsappLink } from "@/lib/site-config";
import { desligarAtras } from "@/lib/atras-do-painel";
import { FAQ_CHAT, CATEGORIAS, pedacos, recuoDaLinha, type FaqEntry } from "@/lib/chat-faq";
import { recortar, type Mensagem as Msg } from "@/lib/chat-limites";

/**
 * O assistente tem nome e cara: é o Estetô, o mesmo que convida ao cadastro.
 *
 * A apresentação diz logo que quem responde é um programa. Quem chega ao site
 * de um médico precisa saber que não está falando com ele.
 */
const SAUDACAO = `Oi! Eu sou o Estetô, o assistente virtual do consultório do ${site.shortName}. Quem responde aqui é um programa, e não o médico.\n\nEscolha uma pergunta ou escreva a sua.`;

/** Separa a marca [AGENDAR] do texto da resposta. */
function parse(content: string) {
  const cta = /\[AGENDAR\]/i.test(content);
  return { text: content.replace(/\[AGENDAR\]/gi, "").trim(), cta };
}

/** Negrito, links e quebras de parágrafo das respostas. */
function RichText({ text, aoSair }: { text: string; aoSair: () => void }) {
  return (
    <>
      {text.split("\n").map((linha, i) => (
        <span key={i} className={`block ${i > 0 ? "mt-2" : ""} ${recuoDaLinha(linha)}`}>
          {pedacos(linha).map((p, j) =>
            p.negrito ? (
              <strong key={j} className="font-semibold text-[var(--fg)]">
                {p.texto}
              </strong>
            ) : p.href ? (
              <Link
                key={j}
                href={p.href}
                onClick={aoSair}
                className="text-[var(--accent)] underline underline-offset-4"
              >
                {p.texto}
              </Link>
            ) : (
              p.texto
            )
          )}
        </span>
      ))}
    </>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: SAUDACAO }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [unread, setUnread] = useState(false);
  const [cat, setCat] = useState<(typeof CATEGORIAS)[number]>("Agendamento");
  const [showFaq, setShowFaq] = useState(true);
  const [descendo, setDescendo] = useState(false);
  /** A resposta escrita é anunciada; a pronta recebe o foco, e seria lida duas vezes. */
  const [anunciar, setAnunciar] = useState(true);
  /** Para onde o foco vai quando o botão que a pessoa apertou some. */
  const focarEm = useRef<"resposta" | "perguntas" | null>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const ultimaPergunta = useRef<HTMLDivElement>(null);
  const ultimaResposta = useRef<HTMLDivElement>(null);
  const primeiraPronta = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);

  // convite discreto após alguns segundos (uma vez por sessão)
  useEffect(() => {
    if (sessionStorage.getItem("chat-visto")) return;
    const t = setTimeout(() => setUnread(true), 12_000);
    return () => clearTimeout(t);
  }, []);

  /*
    No celular o botão recolhe enquanto a pessoa desce lendo, para não cobrir o
    fim das linhas, e volta quando ela sobe ou chega ao fim da página. O do
    WhatsApp fica: é por ele que se marca consulta.
  */
  useEffect(() => {
    let anterior = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      if (Math.abs(y - anterior) < 8) return;
      const noFim = y + window.innerHeight > document.documentElement.scrollHeight - 200;
      setDescendo(y > anterior && y > 420 && !noFim);
      anterior = y;
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  /*
    A conversa rola até a pergunta, e não até o fim. Rolando até o fim, uma
    resposta mais alta que a janela aparecia pela última linha, e a pessoa
    tinha de voltar para começar a ler.
  */
  useEffect(() => {
    const lista = listRef.current;
    const pergunta = ultimaPergunta.current;
    if (!lista || !pergunta) return;
    const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lista.scrollTo({ top: pergunta.offsetTop - 20, behavior: calmo ? "auto" : "smooth" });
  }, [msgs, loading]);

  /*
    Escolher uma pergunta pronta apaga a lista inteira, com o botão que tinha o
    foco. Quem usa teclado continua da resposta; quem pede as outras perguntas,
    da primeira delas.
  */
  useEffect(() => {
    if (focarEm.current === "resposta") ultimaResposta.current?.focus({ preventScroll: true });
    if (focarEm.current === "perguntas") primeiraPronta.current?.focus();
    focarEm.current = null;
  }, [msgs, showFaq]);

  useEffect(() => {
    if (!open) return;
    sessionStorage.setItem("chat-visto", "1");
    setUnread(false);
    // tira os outros botões e balões da frente, ver globals.css
    document.documentElement.dataset.chat = "aberto";
    /*
      No celular o painel ocupa a tela: a página atrás para de rolar e sai do
      Tab. O foco vai para o painel, e não para o campo, que abriria o teclado
      por cima das perguntas. Refeito ao girar o aparelho, porque deitado ele
      volta a ser uma janela no canto.
    */
    const telaCheia = window.matchMedia("(max-width: 639px)");
    let religar = () => {};
    const ajustar = () => {
      religar();
      religar = telaCheia.matches ? desligarAtras("#topo, #conteudo, #rodape") : () => {};
      document.documentElement.style.overflow = telaCheia.matches ? "hidden" : "";
    };
    ajustar();
    telaCheia.addEventListener("change", ajustar);
    if (telaCheia.matches) painelRef.current?.focus({ preventScroll: true });
    const t = telaCheia.matches ? 0 : window.setTimeout(() => inputRef.current?.focus(), 250);
    return () => {
      telaCheia.removeEventListener("change", ajustar);
      religar();
      delete document.documentElement.dataset.chat;
      document.documentElement.style.overflow = "";
      clearTimeout(t);
    };
  }, [open]);

  /** Fecha e devolve o foco ao botão que abriu, que só então volta à tela. */
  function fechar() {
    setOpen(false);
    requestAnimationFrame(() => botaoRef.current?.focus({ preventScroll: true }));
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && fechar();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  /** Resposta instantânea do FAQ — sem chamar a API. */
  function answerFaq(entry: FaqEntry) {
    focarEm.current = "resposta";
    setAnunciar(false);
    setShowFaq(false);
    setMsgs((prev) => [
      ...prev,
      { role: "user", content: entry.full ?? entry.q },
      { role: "assistant", content: entry.a + (entry.cta ? "\n[AGENDAR]" : "") },
    ]);
  }

  async function send(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;
    setAnunciar(true);
    setShowFaq(false);
    const next: Msg[] = [...msgs, { role: "user", content: clean }];
    setMsgs(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: recortar(next.filter((m) => m.content !== SAUDACAO)) }),
      });
      const data = (await res.json()) as { reply?: string };
      setMsgs([...next, { role: "assistant", content: data.reply ?? "Não consegui responder agora. Tente novamente." }]);
    } catch {
      setMsgs([
        ...next,
        {
          role: "assistant",
          content:
            "A conexão falhou. Tente de novo ou escreva para a secretaria pelo WhatsApp.\n[AGENDAR]",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const ultima = msgs.reduce((u, m, i) => (m.role === "user" ? i : u), -1);

  return (
    <>
      {/*
        Some com o painel aberto: o painel já tem o "×" dele no cabeçalho.
        O `aria-hidden` no desenho evita que o rótulo dele repita o do botão.
      */}
      <button
        ref={botaoRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Falar com o Estetô, assistente virtual"
        aria-expanded={open}
        /* sai da frente com o menu aberto e, no celular, com o aviso: ver globals.css */
        data-flutuante=""
        data-assistente=""
        className={`fixed bottom-[6.25rem] right-6 z-[70] h-14 w-14 items-center justify-center rounded-full border hairline bg-[var(--bg-elevated)] shadow-[0_6px_18px_-8px_rgba(0,0,0,0.45)] transition-[opacity,visibility] duration-200 ${
          open ? "hidden" : "flex"
        } ${descendo ? "max-sm:invisible max-sm:opacity-0" : ""}`}
      >
        <span aria-hidden="true" className="translate-y-[1px]">
          <Estetoscopio tamanho={34} recorte="cabeca" humor="feliz" />
        </span>
        {unread && (
          <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full bg-[var(--accent)]" />
        )}
      </button>

      <div
        ref={painelRef}
        role="dialog"
        tabIndex={-1}
        aria-label="Assistente virtual do consultório"
        data-painel=""
        /*
          `inert`, e não `aria-hidden`: fechado, o painel fica transparente mas
          continua na página, e o Tab entrava nos botões que ninguém vê.
        */
        inert={!open}
        className={`fixed inset-0 z-[80] flex flex-col overflow-hidden border-[var(--line)] bg-[var(--bg)] outline-none transition-[opacity,transform] duration-300 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[640px] sm:max-h-[calc(100dvh-7rem)] sm:w-[400px] sm:rounded-xl sm:border sm:shadow-[0_18px_50px_-20px_rgba(0,0,0,0.45)] ${
          open ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <header className="flex items-center gap-3 border-b hairline px-5 py-3.5">
          <span aria-hidden="true" className="shrink-0">
            <Estetoscopio tamanho={34} recorte="cabeca" humor="feliz" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-medium leading-tight">Estetô</p>
            <p className="text-sm leading-tight text-faint">Assistente automático do consultório</p>
          </div>
          <button type="button" onClick={fechar} aria-label="Fechar" className="botao-icone">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-2">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        {/* `relative` porque a rolagem até a pergunta usa `offsetTop` */}
        <div
          ref={listRef}
          aria-live={anunciar ? "polite" : "off"}
          className="relative flex-1 space-y-4 overflow-y-auto px-5 py-5"
        >
          {msgs.map((m, i) => {
            const { text, cta } = parse(m.content);
            const mine = m.role === "user";
            return (
              <div
                key={i}
                ref={i === ultima ? ultimaPergunta : undefined}
                className={mine ? "flex justify-end" : ""}
              >
                <div
                  ref={i === msgs.length - 1 ? ultimaResposta : undefined}
                  tabIndex={mine ? undefined : -1}
                  className={`leading-relaxed outline-none ${
                    mine
                      ? "max-w-[90%] whitespace-pre-wrap rounded-xl bg-[var(--faixa)] px-4 py-2.5"
                      : "text-muted"
                  }`}
                >
                  {mine ? text : <RichText text={text} aoSair={() => setOpen(false)} />}
                  {cta && (
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary btn-menor mt-4"
                    >
                      Agendar consulta
                    </a>
                  )}
                </div>
              </div>
            );
          })}

          {loading && <p className="text-faint">Respondendo…</p>}

          {showFaq && !loading && (
            <div>
              {/* em uma linha só, que corre para o lado: em duas, as abas tomavam o lugar das perguntas */}
              <div className="-mx-5 flex gap-5 overflow-x-auto border-b hairline px-5 [scrollbar-width:none]">
                {CATEGORIAS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(c)}
                    aria-pressed={cat === c}
                    className={`-mb-px shrink-0 border-b-2 py-2.5 text-sm font-semibold transition-colors ${
                      cat === c
                        ? "border-[var(--accent)] text-[var(--accent)]"
                        : "border-transparent text-muted hover:text-[var(--fg)]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div>
                {FAQ_CHAT.filter((f) => f.categoria === cat).map((f, i) => (
                  <button
                    key={f.q}
                    ref={i === 0 ? primeiraPronta : undefined}
                    type="button"
                    onClick={() => answerFaq(f)}
                    className="block w-full border-b hairline py-3 text-left leading-snug transition-colors hover:text-[var(--accent)]"
                  >
                    {f.q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!showFaq && !loading && (
            <button
              type="button"
              onClick={() => {
                focarEm.current = "perguntas";
                setShowFaq(true);
              }}
              className="font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
            >
              Ver outras perguntas
            </button>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="border-t hairline px-4 pb-3 pt-4"
        >
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escreva sua dúvida"
              aria-label="Sua mensagem"
              maxLength={500}
              className="campo min-w-0 flex-1"
            />
            <button type="submit" disabled={!input.trim() || loading} className="btn-primary">
              Enviar
            </button>
          </div>
          <p className="pt-2.5 text-xs leading-snug text-faint">
            Não faz diagnóstico. Em emergência, ligue 192. As mensagens passam por um serviço
            de inteligência artificial: não escreva dados de saúde.
          </p>
        </form>
      </div>
    </>
  );
}
