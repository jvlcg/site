"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { TITULO_DE_ITEM } from "./ListaDeFios";
import { buscar, type ItemBusca } from "@/lib/busca-comum";

/** Quantos aparecem antes do botão "Ver os outros". */
const PRIMEIROS = 12;

/** Assuntos que a pessoa pode tocar em vez de digitar. */
const EXEMPLOS = ["insônia", "dor crônica", "check-up", "telemedicina", "cansaço", "voltar a treinar"];

/**
 * A busca do site.
 *
 * ## Decisões que valem explicação
 *
 * **O índice chega pronto, do servidor.** São poucos quilobytes de títulos e
 * resumos que já estavam na página. Buscar no próprio navegador responde a
 * cada tecla sem ida à rede, funciona em conexão ruim e não conta a ninguém o
 * que a pessoa procurou — num site de médico, o que se busca é assunto dela.
 *
 * **O termo vai para a URL.** `/busca?q=insonia` pode ser compartilhado,
 * guardado e encontrado no histórico, e o botão "voltar" faz o que se espera.
 * Sem isso a busca existiria só enquanto a aba estivesse aberta. Na volta, o
 * Next devolve a página como ela foi aberta, com o termo antigo ou sem nenhum:
 * por isso, no navegador, quem manda é o endereço, e não `inicial`.
 *
 * **O resultado é anunciado.** Quem usa leitor de tela não vê a lista mudar;
 * o `aria-live` diz quantos resultados apareceram. Sem ele, digitar no campo
 * não produz retorno nenhum.
 */
export function Busca({ itens, inicial = "" }: { itens: ItemBusca[]; inicial?: string }) {
  const [consulta, setConsulta] = useState(
    () =>
      (typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("q")) ??
      inicial
  );
  const [todos, setTodos] = useState(false);
  const campo = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLUListElement>(null);

  const resultados = useMemo(() => buscar(itens, consulta), [itens, consulta]);
  const visiveis = todos ? resultados : resultados.slice(0, PRIMEIROS);
  const procurou = consulta.trim().length > 1;

  useEffect(() => {
    campo.current?.focus();
  }, []);

  /*
    A URL acompanha a digitação, mas com `replaceState`: cada tecla criando
    uma entrada no histórico faria o botão "voltar" percorrer letra por letra
    o que a pessoa escreveu, em vez de sair da busca.

    Nunca num efeito da montagem: ali o Next ainda não acompanha o histórico,
    a entrada fica sem os dados dele, e o "voltar" troca o endereço sem trocar
    a página.
  */
  function procurar(termo: string) {
    setConsulta(termo);
    setTodos(false);
    const url = new URL(window.location.href);
    if (termo) url.searchParams.set("q", termo);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }

  /** O foco vai para o primeiro resultado novo; o botão que o tinha some. */
  function verTodos() {
    setTodos(true);
    requestAnimationFrame(() => {
      lista.current?.querySelectorAll<HTMLAnchorElement>("a")[PRIMEIROS]?.focus();
    });
  }

  return (
    <div>
      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 fill-none stroke-current stroke-2 text-faint"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <input
          ref={campo}
          type="search"
          value={consulta}
          onChange={(e) => procurar(e.target.value)}
          placeholder="Ex.: insônia, dor crônica"
          aria-label="Buscar no site"
          className="campo min-h-14 pl-12 text-lg"
        />
      </div>

      {/*
        `aria-live="polite"` e não `assertive`: a contagem muda a cada tecla, e
        o modo assertivo interromperia a própria digitação da pessoa a cada
        letra.
      */}
      <p aria-live="polite" className="mt-5 min-h-6 text-muted">
        {procurou && resultados.length > 0
          ? `${resultados.length} resultado${resultados.length === 1 ? "" : "s"} para “${consulta.trim()}”`
          : procurou
            ? `Nada encontrado para “${consulta.trim()}”`
            : "Alguns assuntos do site:"}
      </p>

      {!procurou && (
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {EXEMPLOS.map((e) => (
            <li key={e}>
              <button
                type="button"
                onClick={() => {
                  procurar(e);
                  campo.current?.focus();
                }}
                className="btn-ghost btn-menor"
              >
                {e}
              </button>
            </li>
          ))}
        </ul>
      )}

      {visiveis.length > 0 && (
        <ul ref={lista} className="mt-3 border-b hairline">
          {visiveis.map((r) => (
            <li key={r.url} className="border-t hairline">
              <Link href={r.url} className="group block py-5">
                <span className={`block ${TITULO_DE_ITEM} group-hover:text-[var(--accent)]`}>{r.titulo}</span>
                <span className="mt-1.5 block leading-relaxed text-muted">{r.resumo}</span>
                <span className="mt-2 block text-sm text-faint">{r.tipo}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {resultados.length > visiveis.length && (
        <button type="button" onClick={verTodos} className="btn-ghost mt-8">
          {resultados.length - visiveis.length === 1
            ? "Ver o último resultado"
            : `Ver os outros ${resultados.length - visiveis.length}`}
        </button>
      )}

      {procurou && resultados.length === 0 && (
        /*
          Uma busca sem resultado não pode ser um beco. Quem procurou algo que o
          site não tem provavelmente quer falar com alguém.
        */
        <p className="mt-3 leading-relaxed text-muted">
          Tente uma palavra mais curta, veja o{" "}
          <Link href="/mapa-do-site" className="text-[var(--accent)] underline underline-offset-4">
            mapa do site
          </Link>{" "}
          ou{" "}
          <Link href="/contato" className="text-[var(--accent)] underline underline-offset-4">
            fale com o consultório
          </Link>
          .
        </p>
      )}
    </div>
  );
}
