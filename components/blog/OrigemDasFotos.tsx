import { bancosDas, type Capa } from "@/lib/capas";

/** De onde vêm as fotos de uma lista de artigos. Exigência do CFM; ver `lib/capas.ts`. */
export function OrigemDasFotos({ capas, className = "mt-10" }: { capas: Capa[]; className?: string }) {
  const bancos = bancosDas(capas);
  if (!bancos) return null;
  return (
    <p className={`text-sm text-faint ${className}`}>
      Fotos dos artigos: {bancos}. O crédito de cada uma está na página do artigo.
    </p>
  );
}
