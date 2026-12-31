"use client";

import Link from "next/link";

import { useCallback, useEffect, useRef, useState } from "react";
import { LIMITE_NOME, LIMITE_TEXTO, type ComentarioPublico } from "@/lib/interacoes";
import { repartirComLinks } from "@/lib/auto-links";
import { dataPorExtenso } from "@/lib/datas";

/**
 * Reações e comentários no fim do post.
 *
 * ## Por que tudo carrega depois, e não junto com a página
 *
 * O post é estático (SSG) e é assim que ele fica rápido no Google. Contagem de
 * joinha e lista de comentários mudam a toda hora — pedi-los durante a
 * geração congelaria números velhos no HTML, e pedi-los no servidor a cada
 * visita transformaria uma página estática em dinâmica, jogando fora o cache
 * da borda no artigo inteiro por causa de um bloco no rodapé.
 *
 * Buscando pelo navegador, o artigo continua estático e só este bloco é
 * dinâmico.
 *
 * ## Quando o banco não está configurado
 *
 * O bloco inteiro some. A rota responde `disponivel: false` e aqui isso vira
 * "não renderiza nada" — quem lê o artigo não tem o que fazer com um aviso de
 * infraestrutura, e um esqueleto vazio de comentários passa a impressão de que
 * o site quebrou.
 */

type Dados = {
  disponivel: boolean;
  positivos: number;
  negativos: number;
  meu: 1 | -1 | null;
  comentarios: ComentarioPublico[];
};

export function Reacoes({ slug }: { slug: string }) {
  const [dados, setDados] = useState<Dados | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [texto, setTexto] = useState("");
  const [nome, setNome] = useState("");
  const [aviso, setAviso] = useState("");
  /** Separa "deu certo" de "foi recusado" — muda só a cor do aviso. */
  const [recusado, setRecusado] = useState(false);
  const campo = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let vivo = true;
    fetch(`/api/posts/${slug}`)
      .then((r) => r.json())
      .then((d: Dados) => vivo && setDados(d))
      .catch(() => {
        /* rede fora: o bloco simplesmente não aparece */
      });
    return () => {
      vivo = false;
    };
  }, [slug]);

  const votar = useCallback(
    async (voto: 1 | -1) => {
      if (!dados) return;
      /*
        Atualiza a tela antes da resposta do servidor.

        O gesto é um clique único e o resultado é um número: esperar a viagem
        de rede para ver o próprio joinha acender faz o botão parecer quebrado
        em conexão lenta, que é justamente onde está a maior parte das visitas.
        Se a chamada falhar, o estado volta ao que era.
      */
      const antes = dados;
      const desfazendo = dados.meu === voto;
      setDados({
        ...dados,
        meu: desfazendo ? null : voto,
        positivos:
          dados.positivos +
          (voto === 1 ? (desfazendo ? -1 : 1) : dados.meu === 1 ? -1 : 0),
        negativos:
          dados.negativos +
          (voto === -1 ? (desfazendo ? -1 : 1) : dados.meu === -1 ? -1 : 0),
      });
      try {
        const r = await fetch(`/api/posts/${slug}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ acao: "voto", voto }),
        });
        if (!r.ok) throw new Error();
        const novo = (await r.json()) as Omit<Dados, "disponivel" | "comentarios">;
        setDados((d) => (d ? { ...d, ...novo } : d));
      } catch {
        setDados(antes);
      }
    },
    [dados, slug]
  );

  const enviar = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (enviando) return;
      if (texto.trim().length < 2) {
        setRecusado(true);
        setAviso("Escreva o comentário antes de enviar.");
        campo.current?.focus();
        return;
      }
      setEnviando(true);
      setAviso("");
      try {
        const r = await fetch(`/api/posts/${slug}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ acao: "comentario", texto, nome }),
        });
        /*
          O 422 é a recusa do filtro de palavras, e vem com o motivo escrito.
          Ele merece tratamento próprio: dizer "não consegui enviar" a quem
          xingou faria a pessoa tentar de novo achando que foi falha de rede.
        */
        if (r.status === 422) {
          const d = (await r.json()) as { motivo?: string };
          setAviso(d.motivo ?? "Esse comentário não pode ser publicado assim.");
          setRecusado(true);
          return;
        }
        if (r.status === 429) {
          setAviso("Foram muitos comentários seguidos. Espere alguns minutos e tente de novo.");
          setRecusado(true);
          return;
        }
        if (!r.ok) throw new Error();
        setTexto("");
        setRecusado(false);
        setAviso("Recebido. O comentário aparece aqui depois de lido pelo consultório.");
      } catch {
        setRecusado(true);
        setAviso("Não consegui enviar agora. Tente de novo em instantes.");
      } finally {
        setEnviando(false);
      }
    },
    [texto, nome, slug, enviando]
  );

  if (!dados?.disponivel) return null;

  return (
    <section className="mx-auto mt-20 max-w-3xl px-5 sm:px-8" aria-labelledby="reacoes-titulo">
      <h2 id="reacoes-titulo" className={TITULO}>
        Este texto ajudou você?
      </h2>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <BotaoVoto
          ativo={dados.meu === 1}
          rotulo="Sim, ajudou"
          contagem={dados.positivos}
          onClick={() => votar(1)}
          icone="M7 11v9H3v-9h4Zm4-8 4 6h5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 18.8 20H9V11l2-8Z"
        />
        <BotaoVoto
          ativo={dados.meu === -1}
          rotulo="Nem tanto"
          contagem={dados.negativos}
          onClick={() => votar(-1)}
          espelhado
          icone="M7 11v9H3v-9h4Zm4-8 4 6h5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 18.8 20H9V11l2-8Z"
        />
      </div>

      <h2 className={`mt-14 ${TITULO}`}>
        Comentários
        {dados.comentarios.length > 0 && (
          <span className="ml-2 text-base font-normal text-faint">
            {dados.comentarios.length}
          </span>
        )}
      </h2>
      {/*
        Sem este aviso, alguém descreve o próprio caso achando que fala com o
        médico. O canal é público, e a dúvida clínica é assunto da consulta.
      */}
      <p id="comentario-aviso" className="mt-3 leading-relaxed text-muted">
        O comentário é público e só aparece depois de lido pelo consultório. Não escreva dados de
        saúde, exames nem informações pessoais.
      </p>

      <form onSubmit={enviar} className="mt-6 grid gap-5">
        <div>
          <label htmlFor="comentario" className="font-semibold">
            Comentário
          </label>
          <textarea
            ref={campo}
            id="comentario"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            maxLength={LIMITE_TEXTO}
            rows={4}
            aria-describedby="comentario-aviso"
            className="campo mt-1.5 resize-y leading-relaxed"
          />
        </div>
        <div>
          <label htmlFor="nome-comentario" className="font-semibold">
            Nome para aparecer <span className="font-normal text-faint">(opcional)</span>
          </label>
          <input
            id="nome-comentario"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            maxLength={LIMITE_NOME}
            autoComplete="off"
            aria-describedby="nome-comentario-dica"
            className="campo mt-1.5"
          />
          <p id="nome-comentario-dica" className="mt-1.5 text-sm text-faint">
            Em branco, o comentário sai como anônimo.
          </p>
        </div>
        <div className="botoes">
          {/* `aria-disabled`: desligar de verdade tiraria daqui o foco de quem usa teclado */}
          <button type="submit" aria-disabled={enviando} className="btn-primary">
            {enviando ? "Enviando…" : "Enviar comentário"}
          </button>
        </div>
        <p
          role="status"
          className={`leading-relaxed empty:hidden ${recusado ? "texto-erro" : "text-[var(--accent)]"}`}
        >
          {aviso}
        </p>
      </form>

      {dados.comentarios.length > 0 && (
        <ul className="mt-10 border-b hairline">
          {dados.comentarios.map((c) => (
            <li key={c.id} className="border-t hairline py-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-semibold">{c.nome || "Anônimo"}</span>
                <time dateTime={c.criadoEm} className="text-sm text-faint">
                  {dataPorExtenso(c.criadoEm)}
                </time>
              </div>
              {/* `whitespace-pre-line` preserva as quebras que a pessoa escreveu */}
              <p className="mt-2 whitespace-pre-line leading-relaxed text-muted">
                <TextoComLinks texto={c.texto} slug={slug} />
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const TITULO = "font-display text-[1.7rem] font-medium leading-tight";

function BotaoVoto({
  ativo,
  rotulo,
  contagem,
  onClick,
  icone,
  espelhado = false,
}: {
  ativo: boolean;
  rotulo: string;
  contagem: number;
  onClick: () => void;
  icone: string;
  espelhado?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={`inline-flex min-h-11 items-center gap-2.5 rounded-xl border px-5 py-2 font-medium transition-colors ${
        ativo
          ? "border-[var(--accent)] text-[var(--accent)]"
          : "hairline text-muted hover:text-[var(--fg)]"
      }`}
      style={ativo ? { background: "var(--accent-soft)" } : undefined}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-[1.05rem] w-[1.05rem]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        style={espelhado ? { transform: "rotate(180deg)" } : undefined}
      >
        <path d={icone} />
      </svg>
      {rotulo}
      {contagem > 0 && (
        <span className="font-mono-tech text-sm tabular-nums opacity-70">{contagem}</span>
      )}
    </button>
  );
}

/**
 * O texto do comentário, com as menções a assuntos do site virando link.
 *
 * ## Duas decisões que este trecho toma, e o motivo de cada uma
 *
 * **Só link INTERNO, e só a partir da nossa lista.** Nada do que a pessoa
 * escreveu vira link para fora. Transformar `http://…` digitado por um
 * visitante em link clicável num site de médico é abrir uma porta de spam com
 * a credibilidade do consultório atrás — e é o vetor número um de abuso em
 * qualquer caixa de comentário aberta.
 *
 * **Teto de dois, e não os seis do artigo.** Um comentário tem duas ou três
 * frases; seis links ali seriam mais link do que texto, e o comentário do
 * leitor viraria vitrine. Dois bastam para levar quem perguntou até a página
 * que responde.
 *
 * O conjunto `jaUsados` é criado por comentário, e não compartilhado entre
 * eles: cada comentário é um texto independente, e o segundo não deve perder
 * o link porque o primeiro já usou aquele destino.
 */
function TextoComLinks({ texto, slug }: { texto: string; slug: string }) {
  const trechos = repartirComLinks(texto, new Set<string>(), `/blog/${slug}`, 2);
  return (
    <>
      {trechos.map((t, i) =>
        t.href ? (
          <Link key={i} href={t.href} className="underline underline-offset-2 hover:text-[var(--accent)]">
            {t.texto}
          </Link>
        ) : (
          <span key={i}>{t.texto}</span>
        )
      )}
    </>
  );
}
