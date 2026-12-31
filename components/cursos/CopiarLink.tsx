"use client";

import { useEffect, useState } from "react";

/**
 * Copiar e compartilhar o link de indicação.
 *
 * O botão de compartilhar só aparece onde `navigator.share` existe — celular,
 * na prática. No computador ele só copiava o link, igual ao botão ao lado.
 *
 * A checagem é num efeito, e não na renderização: consultar a API ali faria o
 * servidor e o navegador desenharem coisas diferentes, e o React reclama disso
 * com razão.
 */
export function CopiarLink({ link }: { link: string }) {
  const [copiado, setCopiado] = useState(false);
  const [compartilha, setCompartilha] = useState(false);

  useEffect(() => setCompartilha(typeof navigator.share === "function"), []);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const campo = document.createElement("textarea");
      campo.value = link;
      campo.style.position = "fixed";
      campo.style.opacity = "0";
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      campo.remove();
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  }

  async function compartilhar() {
    try {
      await navigator.share({
        title: "Site do Dr. José Victor",
        text: "Artigos e aulas do Dr. José Victor:",
        url: link,
      });
    } catch {
      /* cancelar o compartilhamento não é erro */
    }
  }

  return (
    <div className="mt-4 flex flex-wrap gap-3">
      <button type="button" onClick={copiar} className="btn-ghost btn-menor">
        {copiado ? "Link copiado" : "Copiar link"}
      </button>
      {compartilha && (
        <button type="button" onClick={compartilhar} className="btn-ghost btn-menor">
          Compartilhar
        </button>
      )}
    </div>
  );
}
