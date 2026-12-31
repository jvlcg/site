"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/gallery";

/** Botões da foto ampliada: legíveis sobre foto clara e sobre o fundo escuro. */
const BOTAO =
  "absolute z-10 flex h-12 w-12 items-center justify-center rounded-lg border border-white/25 bg-black/70 text-white transition-colors hover:bg-black";

function Traco({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-6 w-6 fill-none stroke-current stroke-2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

/**
 * Fotos da clínica, inteiras, em fileiras simétricas (em pé, deitada, em pé),
 * que abrem em tela cheia. Navegação por teclado (setas/Esc) e por toque.
 *
 * As larguras 4 : 9 : 4 são as do `Triptico`, com a conta explicada lá. No
 * celular a deitada ocupa a linha toda e as em pé dividem a linha: o
 * `grid-flow-dense` sobe a segunda em pé para o espaço ao lado da primeira.
 *
 * Já foi um mosaico de alturas alternadas, com corte em 4:3 e 3:4: cortava
 * cabeça e deixava buraco entre as fotos.
 *
 * A foto ampliada é um `<dialog>` aberto com `showModal()`, e não uma camada
 * com `z-index`: a seção em volta tem animação de entrada, que cria contexto
 * de empilhamento próprio, e o cabeçalho e os botões flutuantes apareciam por
 * cima da foto por maior que fosse o número. O diálogo nativo fica acima de
 * tudo, prende o foco, fecha no Esc e devolve o foco à miniatura.
 */
export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);

  const close = useCallback(() => setOpen(null), []);
  const next = useCallback(
    () => setOpen((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length]
  );
  const prev = useCallback(
    () => setOpen((i) => (i === null ? null : (i - 1 + photos.length) % photos.length)),
    [photos.length]
  );

  const aberta = open !== null;
  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (aberta && !d.open) d.showModal();
    if (!aberta && d.open) d.close();
  }, [aberta]);

  useEffect(() => {
    if (!aberta) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [aberta, next, prev]);

  // swipe no mobile
  const [touchX, setTouchX] = useState<number | null>(null);

  /*
    Os bonecos flutuantes ficam no canto de baixo e cobririam as fotos. Enquanto
    a galeria passa pelos 40% de baixo da tela, `app/globals.css` os esconde.
  */
  const grade = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (!grade.current) return;
    const raiz = document.documentElement;
    const vigia = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) raiz.dataset.galeria = "visivel";
        else delete raiz.dataset.galeria;
      },
      { rootMargin: "-60% 0px 0px 0px" }
    );
    vigia.observe(grade.current);
    return () => {
      vigia.disconnect();
      delete raiz.dataset.galeria;
    };
  }, []);

  return (
    <>
      <ul
        ref={grade}
        className="grid grid-flow-dense grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-[4fr_9fr_4fr] sm:gap-x-4 sm:gap-y-7"
      >
        {photos.map((p, i) => {
          const deitada = p.width > p.height;
          return (
            <li key={p.src} className={deitada ? "col-span-2 sm:col-span-1" : ""}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Ampliar foto: ${p.caption}`}
                className="block w-full rounded-xl text-left"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes={
                    deitada
                      ? "(min-width: 1280px) 630px, (min-width: 640px) 50vw, 92vw"
                      : "(min-width: 1280px) 280px, (min-width: 640px) 22vw, 45vw"
                  }
                  className="h-auto w-full rounded-xl"
                />
                <span className="mt-2 block text-sm text-faint">{p.caption}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogo}
        aria-label={open === null ? undefined : photos[open].caption}
        className="m-0 h-dvh max-h-none w-screen max-w-none items-center justify-center bg-transparent p-4 backdrop:bg-black/95 open:flex"
        onClose={close}
        onClick={close}
        onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX === null) return;
          const dx = e.changedTouches[0].clientX - touchX;
          if (dx > 60) prev();
          else if (dx < -60) next();
          setTouchX(null);
        }}
      >
        {open !== null && (
          <>
            <button
              type="button"
              onClick={close}
              aria-label="Fechar"
              className={`${BOTAO} right-3 top-3 sm:right-6 sm:top-6`}
            >
              <Traco d="M6 6l12 12M18 6L6 18" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Foto anterior"
              className={`${BOTAO} left-3 sm:left-6`}
            >
              <Traco d="M15 5l-7 7 7 7" />
            </button>
            <figure onClick={(e) => e.stopPropagation()}>
              {/*
                A largura sai da proporção da foto, e não do arquivo: assim o
                espaço já existe antes de ela chegar, e a legenda não pula.
              */}
              <Image
                key={photos[open].src}
                src={photos[open].src}
                alt={photos[open].alt}
                width={photos[open].width}
                height={photos[open].height}
                sizes={
                  photos[open].width > photos[open].height
                    ? "(min-width: 1100px) 1024px, 92vw"
                    : "(min-width: 640px) 580px, 92vw"
                }
                className="h-auto rounded-xl bg-white/5"
                style={{
                  width: `min(92vw, 64rem, calc(78dvh * ${photos[open].width / photos[open].height}))`,
                }}
              />
              <figcaption
                aria-live="polite"
                aria-atomic="true"
                className="mt-4 text-center text-white/80"
              >
                {photos[open].caption}{" "}
                <span className="ml-2 text-sm text-white/70">
                  {open + 1} de {photos.length}
                </span>
              </figcaption>
            </figure>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Próxima foto"
              className={`${BOTAO} right-3 sm:right-6`}
            >
              <Traco d="M9 5l7 7-7 7" />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
