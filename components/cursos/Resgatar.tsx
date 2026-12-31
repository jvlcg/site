"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { TITULO_DE_ITEM } from "@/components/ui/ListaDeFios";

/**
 * Resgatar um curso pago com o nível conquistado.
 *
 * Aparece só quando o resgate está ligado **e** a pessoa tem nível para isso —
 * quem decide as duas coisas é o servidor. Um botão que aparece e recusa é
 * pior que botão nenhum: promete e nega no mesmo gesto.
 *
 * A confirmação existe porque o nível Prata dá **um** resgate. Clicar sem
 * querer no curso errado gastaria o direito inteiro, e não haveria como
 * desfazer sem eu mexer no banco à mão.
 */
export function Resgatar({
  cursos,
  restantes,
}: {
  cursos: { slug: string; titulo: string }[];
  restantes: number | "todos";
}) {
  const router = useRouter();
  const [escolhido, setEscolhido] = useState(cursos[0]?.slug ?? "");
  const [estado, setEstado] = useState<"parado" | "enviando">("parado");
  const [erro, setErro] = useState("");

  if (cursos.length === 0) return null;

  const titulo = cursos.find((c) => c.slug === escolhido)?.titulo ?? "";

  return (
    <div className="mt-9">
      <h3 className={TITULO_DE_ITEM}>
        {restantes === "todos" ? "Você pode liberar todos os cursos pagos" : "Você pode liberar um curso pago"}
      </h3>
      <label htmlFor="curso-do-resgate" className="mt-2 block leading-relaxed text-muted">
        {restantes === "todos"
          ? "Escolha qual liberar agora. Dá para voltar depois e liberar os outros."
          : "O nível Prata dá um curso só, e a escolha não pode ser desfeita."}
      </label>

      <select
        id="curso-do-resgate"
        value={escolhido}
        onChange={(e) => setEscolhido(e.target.value)}
        className="campo mt-3"
      >
        {cursos.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.titulo}
          </option>
        ))}
      </select>

      {erro && (
        <p role="alert" className="texto-erro mt-3">
          {erro}
        </p>
      )}

      <button
        type="button"
        disabled={estado === "enviando" || !escolhido}
        onClick={async () => {
          if (!confirm(`Liberar "${titulo}"?${restantes === "todos" ? "" : " Você só pode liberar um."}`)) return;
          setEstado("enviando");
          setErro("");
          try {
            const r = await fetch("/api/resgate", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ curso: escolhido }),
            });
            const d = await r.json().catch(() => ({}));
            if (!r.ok) return setErro(d.erro ?? "Não foi possível liberar agora.");
            router.refresh();
          } catch {
            setErro("Sem conexão com o servidor.");
          } finally {
            setEstado("parado");
          }
        }}
        className="btn-primary btn-menor mt-4"
      >
        {estado === "enviando" ? "Liberando…" : "Liberar este curso"}
      </button>
    </div>
  );
}
