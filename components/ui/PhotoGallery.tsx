"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Photo } from "@/lib/gallery";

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
 */
export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const next = useCallback(
    () => setOpen((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length]
  );
  const prev = useCallback(
    () => setOpen((i) => (i === null ? null : (i - 1 + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close, next, prev]);

  // swipe no mobile
  const [touchX, setTouchX] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-flow-dense grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-[4fr_9fr_4fr] sm:gap-x-4 sm:gap-y-7">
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

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[open].alt}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4"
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
          <button
            type="button"
            onClick={close}
            aria-label="Fechar"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-lg bg-black/60 text-2xl text-white transition-colors hover:bg-white/20"
          >
            ×
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Foto anterior"
            className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center rounded-lg bg-black/60 text-2xl text-white transition-colors hover:bg-white/20 sm:left-8"
          >
            ‹
          </button>
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={photos[open].src}
              alt={photos[open].alt}
              width={photos[open].width}
              height={photos[open].height}
              sizes="90vw"
              className="max-h-[78vh] w-auto rounded-2xl object-contain"
            />
            <figcaption className="mt-4 text-center text-sm text-white/80">
              {photos[open].caption}
              <span className="mx-2 opacity-40">·</span>
              <span className="font-mono-tech text-xs opacity-70">
                {open + 1}/{photos.length}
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
            className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center rounded-lg bg-black/60 text-2xl text-white transition-colors hover:bg-white/20 sm:right-8"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
