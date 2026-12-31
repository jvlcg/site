"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { normalizar } from "@/lib/busca-comum";

/** Cinco fileiras de três no computador. */
const POR_VEZ = 15;

export type ItemDaLista = { slug: string; assunto: string; cartao: ReactNode };

/** "Dor crônica" vira "dor-cronica" no endereço. */
const noEndereco = (assunto: string) => normalizar(assunto).replace(/\s+/g, "-");

/**
 * A lista do blog, com os assuntos no alto e quinze artigos por vez.
 *
 * Eram 86 cartões de uma vez: 17 mil pixels de rolagem para achar um texto.
 *
 * Todos continuam no HTML, os que passam da conta com `hidden`. O Google segue
 * os links, e o navegador não baixa a foto do que está escondido. Sem
 * JavaScript, o `<noscript>` mostra todos e tira os botões, que não fariam nada.
 *
 * O assunto e a quantidade ficam no endereço (`/blog?assunto=sono&n=30`). Sem
 * isso, quem abria um artigo e voltava encontrava a lista no começo, sem o
 * artigo que tinha acabado de ler.
 */
export function ListaDeArtigos({
  abertura,
  itens,
  assuntos,
}: {
  /** O cartão grande do topo. Some quando a pessoa escolhe um assunto. */
  abertura: ItemDaLista;
  /** Todos os artigos, inclusive o da abertura. */
  itens: ItemDaLista[];
  assuntos: string[];
}) {
  const [assunto, setAssunto] = useState<string | null>(null);
  const [quantos, setQuantos] = useState(POR_VEZ);
  const lista = useRef<HTMLUListElement>(null);

  const doAssunto = itens.filter((i) => (assunto ? i.assunto === assunto : i.slug !== abertura.slug));
  const mostrados = new Set(doAssunto.slice(0, quantos).map((i) => i.slug));
  const total = doAssunto.length + (assunto ? 0 : 1);
  const naTela = mostrados.size + (assunto ? 0 : 1);

  /*
    Antes da primeira pintura: na volta de um artigo, a página já aparece com a
    altura que tinha, e o navegador consegue devolver a rolagem ao lugar.
  */
  useLayoutEffect(() => {
    const busca = new URLSearchParams(window.location.search);
    setAssunto(assuntos.find((a) => noEndereco(a) === busca.get("assunto")) ?? null);
    setQuantos(Math.max(POR_VEZ, Number(busca.get("n")) || 0));
    // só na chegada: depois disso quem manda são os botões
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function mostrar(novo: string | null, n: number) {
    setAssunto(novo);
    setQuantos(n);
    const url = new URL(window.location.href);
    url.search = "";
    if (novo) url.searchParams.set("assunto", noEndereco(novo));
    if (n > POR_VEZ) url.searchParams.set("n", String(n));
    window.history.replaceState(null, "", url);
  }

  /*
    Quem usa teclado continua do primeiro artigo que acabou de aparecer. Sem
    isto, o foco ficava no botão, depois de todos eles.
  */
  function verMais() {
    mostrar(assunto, quantos + POR_VEZ);
    requestAnimationFrame(() => {
      lista.current
        ?.querySelectorAll<HTMLAnchorElement>("li:not([hidden]) a")
        [quantos]?.focus({ preventScroll: true });
    });
  }

  return (
    <div data-lista-do-blog="">
      <noscript>
        {/* `@layer theme`: o Tailwind esconde `[hidden]` com `!important` na camada seguinte */}
        <style>
          {`@layer theme{[data-lista-do-blog] li[hidden]{display:block!important}[data-lista-do-blog] :is(button,.botoes){display:none!important}}`}
        </style>
      </noscript>
      <div className="flex flex-wrap items-center gap-x-6 border-b hairline">
        <div role="group" aria-label="Assunto" className="flex flex-wrap gap-x-6">
          {[null, ...assuntos].map((nome) => (
            <button
              key={nome ?? "todos"}
              type="button"
              aria-pressed={assunto === nome}
              onClick={() => mostrar(nome, POR_VEZ)}
              className={`-mb-px min-h-11 border-b-2 font-medium transition-colors ${
                assunto === nome
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-transparent text-muted hover:text-[var(--fg)]"
              }`}
            >
              {nome ?? "Todos"}
            </button>
          ))}
        </div>
        <Link
          href="/busca"
          className="inline-flex min-h-11 items-center text-[var(--accent)] underline underline-offset-4 lg:ml-auto"
        >
          Buscar no site
        </Link>
      </div>
      <p aria-live="polite" className="sr-only">
        {assunto ? `${total} artigos de ${assunto}` : ""}
      </p>

      <div hidden={assunto !== null} className="mt-10">
        {abertura.cartao}
      </div>

      <ul
        ref={lista}
        className={`grid gap-x-8 gap-y-7 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3 ${assunto ? "mt-10" : "mt-14"}`}
      >
        {itens.map((i) => (
          <li key={i.slug} hidden={!mostrados.has(i.slug)}>
            {i.cartao}
          </li>
        ))}
      </ul>

      {naTela < total && (
        <div className="botoes mt-12">
          <button type="button" onClick={verMais} className="btn-ghost">
            Ver mais artigos
          </button>
          <p className="text-center text-sm text-faint sm:text-left">
            {naTela} de {total}
          </p>
        </div>
      )}
    </div>
  );
}
