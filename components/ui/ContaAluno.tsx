"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * A entrada da conta de aluno, no cabeçalho.
 *
 * Leva sempre a `/minha-conta`, logado ou não. Quem está logado vê a área dele;
 * quem não está vê a tela de entrar, que é o que essa página mostra por si.
 *
 * Já apontou para `/cursos` enquanto ninguém estivesse logado, com a ideia de
 * levar a pessoa a ver antes o que existe do lado de dentro. Era errado pelo
 * motivo mais simples: o botão diz **"Entrar"**, e botão tem de fazer o que
 * está escrito nele. Quem toca ali quer a tela de login, não uma vitrine — e
 * quem quer a vitrine tem "Cursos" no menu, além do link que a própria tela de
 * entrar oferece logo abaixo do botão do Google.
 *
 * ## Por que busca no cliente, e não no servidor
 *
 * Saber quem está logado exige ler o cookie, e ler cookie torna a rota
 * dinâmica. O cabeçalho aparece em **todas** as páginas: fazer isso no servidor
 * tiraria o site inteiro do cache estático para exibir um nome — trocaria a
 * velocidade de todas as visitas por um detalhe que interessa a poucas.
 *
 * Buscando depois que a página já está na tela, o HTML continua estático e
 * cacheável, e quem está logado vê o nome aparecer um instante depois. É o
 * lado certo da troca.
 *
 * ## Por que o espaço não muda
 *
 * O botão tem largura mínima fixa. Sem isso, o nome chegando depois empurraria
 * o resto do cabeçalho para o lado — salto de layout, que conta contra o site
 * no Core Web Vitals e incomoda mesmo quando não conta.
 */

type Aluno = { nome: string; email: string };

/** Rotas onde a conta não vem ao caso, e o cabeçalho já está cheio. */
const SEM_CONTA = ["/area-restrita", "/agendar"];

export function ContaAluno({ variant = "topo" }: { variant?: "topo" | "linha" }) {
  const caminho = usePathname();
  const [aluno, setAluno] = useState<Aluno | null>(null);
  const [carregou, setCarregou] = useState(false);

  useEffect(() => {
    let vivo = true;
    fetch("/api/aluno")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!vivo) return;
        setAluno(d?.aluno ?? null);
        setCarregou(true);
      })
      .catch(() => vivo && setCarregou(true));
    return () => {
      vivo = false;
    };
    // refaz na troca de rota: entrar num curso muda quem está logado
  }, [caminho]);

  if (SEM_CONTA.some((r) => caminho.startsWith(r))) return null;

  const primeiroNome = aluno?.nome?.split(" ")[0] ?? "Minha conta";

  if (variant === "linha") {
    /* Dentro do menu de toque, onde há espaço e o rótulo pode ser inteiro. */
    return (
      <Link
        href="/minha-conta"
        className="border-b hairline py-4 font-display text-2xl font-medium"
      >
        {aluno ? `Minha conta · ${primeiroNome}` : "Entrar"}
      </Link>
    );
  }

  return (
    <Link
      href="/minha-conta"
      /*
        `min-w` fixo reserva o espaço antes de saber quem é. Sem ele, o nome
        chegando depois da resposta empurraria os botões vizinhos.
      */
      /*
        O rótulo aparece **em toda tela**, inclusive no celular.

        Já foi só um ícone no celular, e um bonequinho sozinho não diz que ali
        se entra na conta — quem não conhece o site não clica. Escrito, o botão
        se explica, e dispensa o desenho.

        A largura mínima reserva o espaço antes de a resposta do servidor
        chegar, para o nome não empurrar os vizinhos quando aparecer. No
        celular ela é menor porque "Entrar" é curto e o nome vem truncado.
      */
      className="inline-flex h-10 min-w-[4rem] items-center justify-center rounded-lg px-2 text-sm font-semibold text-muted transition-colors hover:bg-[var(--faixa)] hover:text-[var(--fg)]"
      title={aluno ? `Entrou como ${aluno.email}` : "Entrar na sua conta"}
    >
      {/*
        Antes da resposta o rótulo fica vazio, e não "Entrar". Mostrar "Entrar"
        e trocar por um nome meio segundo depois pisca a informação errada na
        cara de quem já está logado.
      */}
      {/*
        No celular o nome de quem entrou é cortado em 4,5rem: ali disputa
        espaço com a marca, dois alternadores, o botão de agendar e o menu.
        "Entrar" cabe inteiro, e é o rótulo que importa para quem ainda não
        entrou — que é quem precisa do botão.
      */}
      <span className="max-w-[4.5rem] truncate md:max-w-[7rem]">
        {carregou ? (aluno ? primeiroNome : "Entrar") : ""}
      </span>
    </Link>
  );
}
