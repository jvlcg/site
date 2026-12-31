"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";

/**
 * Comentários esperando aprovação, e os que já estão no ar.
 *
 * A fila só existe porque o comentário nasce pendente — e ele nasce pendente
 * porque este é o site de um médico. O motivo completo está em
 * `lib/interacoes.ts`; em resumo: dado de saúde escrito pela própria pessoa num
 * campo público, terceiro dando conduta debaixo de um texto assinado por
 * médico, e a responsabilidade do canal pela Resolução CFM 2.336/2023.
 *
 * Os publicados aparecem embaixo para poderem sair: a política de privacidade
 * promete apagar um comentário a pedido de quem escreveu.
 *
 * O que esta tela precisa ser, e é: rápida de varrer. Cada item mostra o texto
 * inteiro (nada de "ver mais" — moderar sem ler é o mesmo que não moderar), o
 * artigo de origem e os botões.
 */

type Comentario = {
  id: string;
  slug: string;
  titulo: string;
  nome: string;
  texto: string;
  criadoEm: string;
  aluno?: boolean;
  suspeito?: boolean;
};

type Listas = { pendentes: Comentario[]; publicados: Comentario[] };

export function PainelModeracao() {
  const [listas, setListas] = useState<Listas | null>(null);
  const [disponivel, setDisponivel] = useState(true);
  const [ocupado, setOcupado] = useState<string | null>(null);
  const [falha, setFalha] = useState("");

  const carregar = useCallback(async () => {
    try {
      const r = await fetch("/api/moderacao");
      if (!r.ok) throw new Error();
      const { disponivel, pendentes, publicados } = (await r.json()) as Listas & { disponivel: boolean };
      setDisponivel(disponivel);
      setListas({ pendentes, publicados });
    } catch {
      setFalha("Não foi possível carregar os comentários. Atualize a página.");
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function decidir(c: Comentario, acao: "aprovar" | "remover") {
    setOcupado(c.id);
    setFalha("");
    try {
      const r = await fetch("/api/moderacao", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug: c.slug, id: c.id, acao }),
      });
      if (!r.ok) throw new Error();
      /*
        Tira da lista aqui em vez de recarregar tudo: recarregar reordena a
        fila embaixo do dedo de quem está moderando, e o item seguinte pula
        para onde estava o botão que a pessoa acabou de clicar.
      */
      const semEste = (l: Comentario[]) => l.filter((x) => x.id !== c.id);
      setListas(
        (l) =>
          l && {
            pendentes: semEste(l.pendentes),
            publicados: acao === "aprovar" ? [c, ...semEste(l.publicados)] : semEste(l.publicados),
          }
      );
    } catch {
      setFalha("Não foi possível gravar. O comentário continua como estava; tente de novo.");
    } finally {
      setOcupado(null);
    }
  }

  if (!disponivel) {
    return (
      <div className="rounded-2xl border border-amber-500/40 bg-amber-500/5 p-5">
        <p className="font-display font-semibold text-amber-400">Banco não configurado</p>
        <p className="mt-1.5 text-[0.86rem] leading-relaxed text-muted">
          Sem o Redis, o bloco de reações e comentários não aparece nos artigos. Nada
          quebra no site — o recurso apenas não existe até o banco ser ligado.
        </p>
      </div>
    );
  }

  const aviso = (
    <p role="alert" className="texto-erro empty:hidden">
      {falha}
    </p>
  );
  if (!listas) return falha ? aviso : <p className="text-sm text-faint">Carregando…</p>;
  const { pendentes, publicados } = listas;

  return (
    <div className="space-y-4">
      {aviso}
      {pendentes.length === 0 ? (
        <div className="rounded-2xl border hairline p-8 text-center">
          <p className="font-display font-semibold">Nada na fila</p>
          <p className="mt-1.5 text-sm text-muted">
            Comentários novos aparecem aqui antes de ficarem públicos.
          </p>
        </div>
      ) : (
        <p className="text-sm text-muted">
          {pendentes.length} {pendentes.length === 1 ? "comentário aguardando" : "comentários aguardando"}.
          O mais antigo vem primeiro.
        </p>
      )}
      {pendentes.map((c) => (
        <Item key={c.id} comentario={c}>
          <button
            type="button"
            disabled={ocupado === c.id}
            onClick={() => decidir(c, "aprovar")}
            className="btn-primary btn-menor disabled:opacity-50"
          >
            Publicar
          </button>
          <button
            type="button"
            disabled={ocupado === c.id}
            onClick={() => decidir(c, "remover")}
            className="btn-ghost btn-menor disabled:opacity-50"
          >
            Descartar
          </button>
        </Item>
      ))}

      {publicados.length > 0 && (
        <p className="pt-8 text-sm text-muted">
          {publicados.length} {publicados.length === 1 ? "comentário publicado" : "comentários publicados"}.
          O mais recente vem primeiro.
        </p>
      )}
      {publicados.map((c) => (
        <Item key={c.id} comentario={c}>
          <button
            type="button"
            disabled={ocupado === c.id}
            onClick={() => {
              if (confirm("Tirar este comentário do site? Ele é apagado de vez.")) decidir(c, "remover");
            }}
            className="btn-ghost btn-menor disabled:opacity-50"
          >
            Remover do site
          </button>
        </Item>
      ))}
    </div>
  );
}

function Item({ comentario: c, children }: { comentario: Comentario; children: ReactNode }) {
  return (
    <article className="rounded-2xl border hairline p-6">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-semibold">{c.nome || "Anônimo"}</span>
        {c.aluno && (
          <span className="font-mono-tech rounded-full border hairline px-2 py-0.5 text-[0.88rem] text-[var(--accent)]">
            com conta
          </span>
        )}
        <time dateTime={c.criadoEm} className="text-xs text-faint">
          {new Date(c.criadoEm).toLocaleString("pt-BR")}
        </time>
        {/*
          Marca do filtro: não é acusação, é ordem de leitura. Costuma ser spam
          ou pedido de conduta em público — e também costuma ser pergunta
          legítima de paciente, por isso não foi recusado.
        */}
        {c.suspeito && (
          <span className="font-mono-tech rounded-full border border-amber-500/50 px-2 py-0.5 text-[0.88rem] text-amber-500">
            ler com atenção
          </span>
        )}
      </div>
      <p className="mt-1 text-xs text-faint">
        em <strong className="font-medium">{c.titulo}</strong>
      </p>
      <p className="mt-4 whitespace-pre-line text-[0.95rem] leading-relaxed">{c.texto}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {children}
        <a
          href={`/blog/${c.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="self-center text-sm text-faint underline underline-offset-4 hover:text-[var(--fg)]"
        >
          Ver o artigo
        </a>
      </div>
    </article>
  );
}
