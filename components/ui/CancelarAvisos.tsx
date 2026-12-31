"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { site } from "@/lib/site-config";

type Estado = "pergunta" | "enviando" | "pronto" | "link" | "falha";

export function CancelarAvisos({ email, assinatura }: { email: string; assinatura: string }) {
  const [estado, setEstado] = useState<Estado>(email && assinatura ? "pergunta" : "link");

  async function cancelar() {
    setEstado("enviando");
    const r = await fetch("/api/avisos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, assinatura }),
    }).catch(() => null);
    /*
      Só o 400 quer dizer que o link está errado. Sem internet ou com o banco
      fora do ar o link continua bom, e dizer "link inválido" mandava a pessoa
      procurar outro e-mail.
    */
    setEstado(r?.ok ? "pronto" : r?.status === 400 ? "link" : "falha");
  }

  if (estado === "pronto") {
    return (
      <Tela titulo="Você saiu da lista de avisos">
        <p className={TEXTO}>
          Os e-mails sobre artigos e comunicados não chegam mais. Seu cadastro no consultório continua
          igual.
        </p>
        <Link href="/" className="btn-ghost mt-8">
          Voltar ao site
        </Link>
      </Tela>
    );
  }

  if (estado === "link") {
    return (
      <Tela titulo="Este link está incompleto">
        <p className={TEXTO}>
          Abra o link “cancelar” do e-mail mais recente, inteiro. Se preferir, escreva para{" "}
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Sair da lista de avisos")}`}
            className="text-[var(--accent)] underline underline-offset-4"
          >
            {site.email}
          </a>{" "}
          pedindo para sair da lista.
        </p>
      </Tela>
    );
  }

  return (
    <Tela titulo="Parar de receber os avisos?">
      <p className={TEXTO}>
        Você deixa de receber e-mails sobre artigos e comunicados. Seu cadastro no consultório não
        muda.
      </p>
      {estado === "falha" && (
        <p role="alert" className="texto-erro mt-5">
          Não foi possível cancelar agora. Confira a sua internet e tente de novo.
        </p>
      )}
      <div className="botoes mt-8">
        <button type="button" onClick={cancelar} disabled={estado === "enviando"} className="btn-primary">
          {estado === "enviando" ? "Cancelando…" : estado === "falha" ? "Tentar de novo" : "Parar de receber"}
        </button>
        <Link href="/" className="btn-ghost">
          Continuar recebendo
        </Link>
      </div>
    </Tela>
  );
}

const TEXTO = "mt-5 max-w-2xl text-lg leading-relaxed text-muted";

function Tela({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div>
      <h1 className="display-apple text-[2.2rem] sm:text-[2.8rem]">{titulo}</h1>
      {children}
    </div>
  );
}
