import type { ReactNode } from "react";
import { site } from "@/lib/site-config";
import { SecaoDupla } from "./SecaoDupla";

/** Endereço à esquerda, mapa à direita. O mesmo no Contato e no Consultório. */
export function ComoChegar({ titulo, children }: { titulo: string; children?: ReactNode }) {
  const { clinic, street, city, cityLine, mapsUrl } = site.address;
  return (
    <SecaoDupla
      titulo={titulo}
      apoio={
        <>
          <address className="mt-5 text-lg not-italic leading-relaxed text-muted">
            {clinic}
            <br />
            {street}
            <br />
            {cityLine}
          </address>
          <div className="botoes mt-7">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-menor">
              Traçar rota
            </a>
            {children}
          </div>
        </>
      }
    >
      <div className="overflow-hidden rounded-xl border hairline">
        <iframe
          title={`Mapa da localização do consultório na ${clinic}, ${street}, ${city}`}
          src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&output=embed`}
          className="mapa block h-[360px] w-full lg:h-[420px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </SecaoDupla>
  );
}
