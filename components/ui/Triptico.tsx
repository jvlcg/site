import Image from "next/image";
import { Reveal } from "./Reveal";
import type { Photo } from "@/lib/gallery";

/**
 * Três fotos na mesma altura, a deitada no meio e uma em pé de cada lado.
 *
 * As larguras 4 : 9 : 4 não são gosto: são a conta que iguala as alturas sem
 * cortar nada. As fotos da clínica são todas 2:3 ou 3:2, então a em pé tem
 * altura 4 × 3/2 = 6 e a deitada, 9 × 2/3 = 6.
 *
 * No celular a deitada vem primeiro, na largura toda, e as duas em pé dividem
 * a linha de baixo.
 */
export function Triptico({
  fotos,
  className = "",
}: {
  /** Em pé, deitada, em pé. */
  fotos: [Photo, Photo, Photo];
  className?: string;
}) {
  return (
    <Reveal className={`grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-[4fr_9fr_4fr] sm:gap-4 ${className}`}>
      {fotos.map((f, i) => (
        <figure key={f.src} className={i === 1 ? "order-first col-span-2 sm:order-none sm:col-span-1" : ""}>
          <Image
            src={f.src}
            alt={f.alt}
            width={f.width}
            height={f.height}
            sizes={
              i === 1
                ? "(min-width: 1280px) 630px, (min-width: 640px) 50vw, 92vw"
                : "(min-width: 1280px) 280px, (min-width: 640px) 22vw, 45vw"
            }
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-2 text-sm text-faint">{f.caption}</figcaption>
        </figure>
      ))}
    </Reveal>
  );
}
