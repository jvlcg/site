"use client";

import { useEffect, useRef, useState } from "react";
import { Estetoscopio } from "@/components/ui/Estetoscopio";
import { site, whatsappLink } from "@/lib/site-config";
import { FAQ_CHAT, CATEGORIAS, type FaqEntry } from "@/lib/chat-faq";

type Msg = { role: "user" | "assistant"; content: string };

/**
 * O assistente tem nome e cara. Um "assistente virtual" anônimo é uma caixa de
 * texto; o Estetô é alguém a quem se pergunta — e a diferença aparece na
 * disposição da pessoa em escrever a primeira dúvida.
 *
 * A apresentação diz o que ele é logo na primeira linha, de propósito: quem
 * chega ao site de um médico precisa saber, sem ambiguidade, que não está
 * falando com o Dr. José Victor.
 */
const SAUDACAO = `Oi! Eu sou o Estetô, o assistente virtual do consultório do ${site.shortName}.\n\nEscolha uma pergunta abaixo para uma resposta detalhada — ou escreva a sua dúvida no campo de texto.`;

/** Separa a marca [AGENDAR] do texto da resposta. */
function parse(content: string) {
  const cta = /\[AGENDAR\]/i.test(content);
  return { text: content.replace(/\[AGENDAR\]/gi, "").trim(), cta };
}

/** Renderiza **negrito** e quebras de parágrafo das respostas do FAQ. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i} className={i > 0 ? "mt-2 block" : "block"}>
          {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
            part.startsWith("**") && part.endsWith("**") ? (
              <strong key={j} className="font-semibold text-[var(--fg)]">
                {part.slice(2, -2)}
              </strong>
            ) : (
              <span key={j}>{part}</span>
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
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);

  // convite discreto após alguns segundos (uma vez por sessão)
  useEffect(() => {
    if (sessionStorage.getItem("chat-visto")) return;
    const t = setTimeout(() => setUnread(true), 12_000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    // Só acompanha a conversa depois que ela começa. Na abertura o painel fica
    // no topo, senão a lista de perguntas empurra a saudação e as abas de
    // categoria para fora da área visível.
    if (msgs.length <= 1 && !loading) return;
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, loading]);

  useEffect(() => {
    if (!open) return;
    sessionStorage.setItem("chat-visto", "1");
    setUnread(false);
    // trava o scroll do fundo só no mobile (painel ocupa a tela)
    const isMobile = window.matchMedia("(max-width: 639px)").matches;
    if (isMobile) document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    return () => {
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
    setShowFaq(false);
    setMsgs((prev) => [
      ...prev,
      { role: "user", content: entry.full ?? entry.q },
    ]);
    setLoading(true);
    // pequeno atraso dá naturalidade à conversa
    setTimeout(() => {
      setMsgs((prev) => [
        ...prev,
        { role: "assistant", content: entry.a + (entry.cta ? "\n[AGENDAR]" : "") },
      ]);
      setLoading(false);
    }, 380);
  }

  async function send(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;
    setShowFaq(false);
    const next: Msg[] = [...msgs, { role: "user", content: clean }];
    setMsgs(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m.content !== SAUDACAO) }),
      });
      const data = (await res.json()) as { reply?: string };
      setMsgs([...next, { role: "assistant", content: data.reply ?? "Não consegui responder agora. Tente novamente." }]);
    } catch {
      setMsgs([
        ...next,
        {
          role: "assistant",
          content:
            "Estou com dificuldade de conexão. Se preferir, fale direto com o consultório pelo WhatsApp.\n[AGENDAR]",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/*
        Some com o painel aberto. Ficava um segundo "×" por cima da conversa, e
        o painel já tem o dele no cabeçalho.

        O personagem no lugar do balãozinho genérico: é o mesmo Estetô que
        convida ao cadastro, então quem clica aqui já sabe com quem vai falar.
        O `aria-hidden` evita que o rótulo dele repita o do botão.
      */}
      <button
        ref={botaoRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Falar com o Estetô, assistente virtual"
        aria-expanded={open}
        /* sai da frente com o menu de toque aberto — ver globals.css */
        data-flutuante=""
        className={`glass fixed bottom-[6.25rem] right-6 z-[70] h-14 w-14 items-center justify-center rounded-full shadow-[0_6px_18px_-8px_rgba(0,0,0,0.45)] ${
          open ? "hidden" : "flex"
        }`}
      >
        <span aria-hidden="true" className="translate-y-[1px]">
          <Estetoscopio tamanho={34} recorte="cabeca" humor="feliz" />
        </span>
        {unread && (
          <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full bg-[var(--accent)]" />
        )}
      </button>

      {/* Painel */}
      <div
        role="dialog"
        aria-label="Assistente virtual do consultório"
        /*
          `inert`, e não `aria-hidden`: fechado, o painel fica transparente mas
          continua na página, e o Tab entrava nos botões que ninguém vê.
        */
        inert={!open}
        /* sai da frente com o menu de toque aberto — ver globals.css */
        data-flutuante=""
        className={`fixed z-[69] flex flex-col overflow-hidden transition-all duration-400 ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        } inset-0 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[640px] sm:max-h-[calc(100dvh-7rem)] sm:w-[400px] sm:rounded-3xl`}
        style={{ background: "var(--bg)" }}
      >
        <div className="glass flex h-full flex-col sm:rounded-3xl">
          {/* cabeçalho */}
          <header className="flex items-center gap-3 border-b hairline px-5 py-4">
            <span aria-hidden="true" className="shrink-0">
              <Estetoscopio tamanho={34} recorte="cabeca" humor="feliz" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display font-medium">Estetô · assistente do consultório</p>
              <p className="text-sm text-faint">
                Tira dúvidas · não substitui consulta
              </p>
            </div>
            <button
              type="button"
              onClick={fechar}
              aria-label="Fechar"
              className="botao-icone flex text-xl"
            >
              ×
            </button>
          </header>

          {/* mensagens */}
          <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
            {msgs.map((m, i) => {
              const { text, cta } = parse(m.content);
              const mine = m.role === "user";
              return (
                <div key={i} className={mine ? "flex justify-end" : ""}>
                  <div
                    className={`text-[0.95rem] leading-relaxed ${
                      mine
                        ? "max-w-[90%] whitespace-pre-wrap rounded-2xl bg-[var(--accent-soft)] px-4 py-3 text-[var(--fg)]"
                        : "text-muted"
                    }`}
                  >
                    {mine ? text : <RichText text={text} />}
                    {cta && (
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary mt-4 w-full"
                      >
                        Agendar pelo WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="inline-flex items-center gap-1.5 py-3">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--accent)]"
                    style={{ animationDelay: `${d * 130}ms` }}
                  />
                ))}
              </div>
            )}

            {/* FAQ clicável */}
            {showFaq && !loading && (
              <div className="pt-1">
                <p className="mb-2.5 text-sm text-faint">Perguntas frequentes</p>

                {/* categorias */}
                <div className="mb-3 flex flex-wrap gap-x-5 gap-y-1">
                  {CATEGORIAS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCat(c)}
                      aria-pressed={cat === c}
                      className={`py-1.5 text-sm font-semibold underline-offset-[6px] transition-colors ${
                        cat === c
                          ? "text-[var(--accent)] underline decoration-2"
                          : "text-muted hover:text-[var(--fg)]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                {/* perguntas da categoria */}
                <div className="border-b hairline">
                  {FAQ_CHAT.filter((f) => f.categoria === cat).map((f) => (
                    <button
                      key={f.q}
                      type="button"
                      onClick={() => answerFaq(f)}
                      className="block w-full border-t hairline py-3 text-left text-[0.95rem] leading-snug transition-colors hover:text-[var(--accent)]"
                    >
                      {f.q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* reabrir o FAQ depois de uma resposta */}
            {!showFaq && !loading && (
              <button
                type="button"
                onClick={() => setShowFaq(true)}
                className="font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
              >
                Ver todas as perguntas
              </button>
            )}
          </div>

          {/* entrada */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t hairline p-3"
          >
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escreva sua dúvida…"
                aria-label="Sua mensagem"
                maxLength={500}
                className="min-w-0 flex-1 rounded-lg bg-transparent px-3 py-2.5 outline-none placeholder:text-faint"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="btn-primary !px-4 !py-2.5 disabled:opacity-40"
              >
                Enviar
              </button>
            </div>
            <p className="px-3 pt-2 text-[0.8rem] leading-snug text-faint">
              Assistente automático. Não realiza diagnóstico nem orientação de tratamento.
              Em emergências, ligue 192.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
