"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoLockup } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./SoundToggle";
import { ContaAluno } from "@/components/ui/ContaAluno";
import { desligarAtras } from "@/lib/atras-do-painel";
import { whatsappLink } from "@/lib/site-config";

/*
  Uma cor só, e a letra dos títulos (Newsreader), a pedido do médico. Cada item
  já teve a cor da sua página; virava uma faixa colorida que chamava mais
  atenção que o conteúdo. A cor de destaque fica para "você está aqui" e para o
  mouse por cima.

  `curto` é o rótulo da barra, onde dez itens dividem a linha com a marca e os
  botões. No menu de toque há espaço, e vai o nome inteiro.
*/
const headerLinks: { href: string; label: string; curto?: string }[] = [
  { href: "/sobre", label: "Sobre" },
  /*
    Não há item de cannabis medicinal aqui, e a ausência é deliberada.

    Havia um — "Endocanabinoide", apontando para uma página própria. Os dois
    saíram por decisão do médico: o CRM-GO e o CFM vêm fiscalizando de perto a
    divulgação do tema, e item de menu é a forma mais explícita de anunciar uma
    abordagem. O assunto continua no site como área de atuação, citado em
    `/clinica-medica` e em `/sobre`, e tratado no conteúdo educativo do blog.

    Não repor sem o médico pedir.
  */
  { href: "/clinica-medica", label: "Clínica médica" },
  { href: "/medicina-esportiva", label: "Medicina esportiva", curto: "Esportiva" },
  { href: "/telemedicina", label: "Telemedicina" },
  { href: "/consultorio", label: "Consultório" },
  { href: "/cursos", label: "Cursos" },
  { href: "/blog", label: "Blog" },
  /* "Artigos científicos" fica no rodapé, no mapa do site e na página Sobre. */
  { href: "/perguntas-frequentes", label: "Perguntas frequentes", curto: "Dúvidas" },
  { href: "/poemas", label: "Poemas" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /*
    Trava a rolagem e avisa o resto da página que o menu está aberto.

    O atributo é lido só pelo CSS (`html[data-menu="aberto"]` em globals.css),
    que tira da frente os botões flutuantes — mascotes, assistente, cadastro e
    WhatsApp. Sem isso, em 390 px o balão do mascote fica por cima do último
    item da lista e cobre o "Contato".
  */
  useEffect(() => {
    if (!open) return;
    const raiz = document.documentElement;
    raiz.style.overflow = "hidden";
    raiz.dataset.menu = "aberto";
    const religar = desligarAtras("#conteudo, #rodape");

    const noEsc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      botao.current?.focus();
    };
    /*
      A partir de 1280 px o menu inteiro está na barra, e este painel some com o
      botão de fechar. Um tablet deitado com o menu aberto ficava com a página
      travada.
    */
    const larga = window.matchMedia("(min-width: 1280px)");
    const aoAlargar = () => larga.matches && setOpen(false);

    document.addEventListener("keydown", noEsc);
    larga.addEventListener("change", aoAlargar);
    return () => {
      raiz.style.overflow = "";
      delete raiz.dataset.menu;
      religar();
      document.removeEventListener("keydown", noEsc);
      larga.removeEventListener("change", aoAlargar);
    };
  }, [open]);

  return (
    /*
      Fragmento, e não um só `<header>` envolvendo tudo.

      O menu de toque **precisa** ficar fora do `<header>`, e o motivo é um dos
      cantos mais escorregadios do CSS: ao rolar, o cabeçalho ganha
      `backdrop-filter` para o efeito de vidro — e `backdrop-filter` faz o
      elemento virar **bloco de referência** para todo `position: fixed` que
      esteja dentro dele.

      Com o menu como filho, ele deixava de se medir pela tela e passava a se
      medir pela barra de 72 px. `top: 72px` com `bottom: 0` dentro de uma
      caixa de 72 px dá **altura zero**. Medido: 772 px de altura no topo da
      página, 0 px depois de rolar.

      Era exatamente o sintoma relatado — o menu "só abre quando estou no topo".
    */
    <>
    <header
      id="topo"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        open || scrolled ? "hairline" : "border-transparent"
      } ${scrolled && !open ? "backdrop-blur-xl" : ""}`}
      style={{ background: open ? "var(--bg)" : scrolled ? "var(--header-bg)" : "transparent" }}
    >
      {/*
        A mesma margem do resto do site: a marca começa onde começam os títulos
        e o botão termina onde terminam as fotos.

        O menu inteiro aparece a partir de 1280 px, a largura de notebook. Dez
        itens, a marca e quatro botões cabem ali com pouca folga: item novo, ou
        rótulo mais comprido, pede medir de novo com a letra de reserva, que é
        mais larga, e com um nome comprido no lugar de "Entrar". O que não cabe
        não quebra linha, empurra o botão de agendar para fora da margem.
      */}
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
        {/*
          Sem `aria-label` aqui, de propósito. O nome deste link vem do texto
          dentro dele. Ver a explicação no `LogoLockup`.
        */}
        <Link href="/" onClick={() => setOpen(false)} className="shrink-0">
          <LogoLockup />
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center xl:flex">
          {headerLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap px-[0.42rem] py-2 font-display text-base font-medium decoration-[1.5px] underline-offset-[7px] transition-colors hover:text-[var(--accent)] ${
                  active ? "text-[var(--accent)] underline" : ""
                }`}
              >
                {link.curto ?? link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          {/* Abaixo de 1280 px a busca está no menu. */}
          <Link href="/busca" aria-label="Buscar no site" className="botao-icone hidden xl:flex">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-[1.05rem] w-[1.05rem] fill-none stroke-current stroke-2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </Link>
          {/*
            No celular, conta e tema estão no menu: a barra guarda o nome do
            médico, o botão de agendar e o menu. O som dos botões fica no menu
            e no rodapé.
          */}
          <span className="hidden sm:flex">
            <ContaAluno />
          </span>
          <span className="hidden sm:flex">
            <ThemeToggle />
          </span>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            /* `.btn-primary` vence o `hidden` do Tailwind (CSS fora de camada):
               para esconder este botão seria preciso `!hidden`. */
            className="btn-primary btn-menor ml-1 whitespace-nowrap"
          >
            Agendar
            <span className="sr-only"> consulta pelo WhatsApp</span>
          </a>
          <button
            ref={botao}
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="botao-icone -mr-2.5 flex-col gap-[5px] text-[var(--fg)] xl:hidden"
          >
            <span
              className={`h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[3.25px] rotate-45" : ""}`}
            />
            <span
              className={`h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>
    </header>

      {/*
        Menu de toque — irmão do cabeçalho, nunca filho. Ver a explicação
        acima; mexer nisto reintroduz o defeito.

        `z-40` contra os `z-50` do cabeçalho: a barra fica por cima, e é o que
        mantém o botão de fechar alcançável com o menu aberto.
      */}
      <div
        /*
          `inert` enquanto fechado — e isto conserta um defeito real.

          O painel some por opacidade, não por `display`. Medido no navegador
          com o menu fechado: `opacity: 0`, mas `visibility: visible` e os doze
          links ainda focáveis. Quem navega por teclado dava Tab e o foco
          entrava num menu invisível: doze paradas em elementos que a pessoa
          não vê, sem nenhuma forma de saber onde está.

          `inert` tira o ramo inteiro da ordem de tabulação e da árvore de
          acessibilidade, sem tocar na transição. `visibility: hidden` também
          resolveria, mas exigiria coordenar o atraso com a animação para o
          menu não sumir antes de terminar de desaparecer.
        */
        inert={!open}
        /*
          Todo link daqui fecha o menu. Sem isto, tocar no item da página em que
          a pessoa já está não fazia nada, e o menu parecia travado.
        */
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
        className={`fixed inset-0 top-[72px] z-40 flex flex-col transition-opacity duration-300 xl:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ background: "var(--bg)" }}
      >
        <nav aria-label="Navegação móvel" className="flex-1 overflow-y-auto px-5 pt-4 pb-4 sm:px-8">
          <Link
            href="/busca"
            className="mb-1 flex items-center gap-3 rounded-lg border hairline px-4 py-3 text-muted"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-[1.15rem] w-[1.15rem] shrink-0 fill-none stroke-current stroke-2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
            Buscar no site
          </Link>
          {headerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex min-h-12 items-center border-b hairline font-display text-xl font-medium ${
                pathname === link.href ? "text-[var(--accent)]" : ""
              }`}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          {/* Com o nome escrito: em tela de toque não há dica ao passar o mouse. */}
          <div className="mt-2 flex flex-wrap gap-x-6 text-muted">
            <ContaAluno variant="linha" />
            <ThemeToggle variant="linha" />
            <SoundToggle variant="linha" />
          </div>
        </nav>
        {/* Fora da parte que rola: em tela baixa o botão continua à vista. */}
        <div className="border-t hairline px-5 py-4 sm:px-8">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            Agendar consulta pelo WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
