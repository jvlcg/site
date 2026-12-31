"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTheme } from "next-themes";
import { CONTA_MUDOU } from "@/components/ui/ContaAluno";
import { EntrarComGoogle } from "@/components/ui/EntrarComGoogle";

/**
 * Entrada do aluno num curso.
 *
 * Reaproveita o mesmo botão do cadastro de pacientes — inclusive o aviso de que
 * o Google fica sabendo, e o cuidado de só baixar o script do Google depois do
 * toque. O que muda é o destino: aqui a credencial vai para `/api/aluno`, que
 * confere a assinatura e devolve o cookie de sessão.
 *
 * `router.refresh()` no fim, e não `window.location.reload()`: o servidor
 * re-renderiza a página já enxergando o cookie, sem descarregar o que já está
 * na tela. A aula aparece no lugar do bloqueio, sem piscar a página inteira.
 */
export function EntrarAluno({ curso, motivo }: { curso: string; motivo: string }) {
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const [estado, setEstado] = useState<"parado" | "entrando" | "erro">("parado");

  return (
    <div>
      <h2 className="font-display text-2xl font-medium">{motivo}</h2>
      <p className="mt-3 leading-relaxed text-muted">
        A conta guarda seu nome, seu e-mail{curso ? ", as aulas que você marcar como assistidas" : ""}{" "}
        e os seus pontos. Ela é separada do cadastro de pacientes e não dá acesso a nenhum dado de
        atendimento.
      </p>

      <div className="mt-4">
        <EntrarComGoogle
          uso="entrada"
          escuro={resolvedTheme === "dark"}
          aoIdentificar={async ({ credencial }) => {
            setEstado("entrando");
            try {
              const r = await fetch("/api/aluno", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ credencial, curso }),
              });
              if (!r.ok) return setEstado("erro");
              window.dispatchEvent(new Event(CONTA_MUDOU));
              router.refresh();
            } catch {
              setEstado("erro");
            }
          }}
        />
      </div>

      {estado === "entrando" && <p className="mt-3 text-sm text-faint">Entrando…</p>}
      {estado === "erro" && (
        <p role="alert" className="texto-erro mt-3">
          Não foi possível entrar agora. Tente de novo daqui a pouco.
        </p>
      )}
    </div>
  );
}
