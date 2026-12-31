import { site } from "@/lib/site-config";
import { TITULO_DE_ITEM } from "./ListaDeFios";

/**
 * Convite para ler as avaliações no próprio Google, onde o conteúdo é de
 * terceiros e não passa por edição do consultório.
 *
 * Sem nota, sem estrela (nem decorativa) e sem texto de paciente: publicar
 * qualquer um dos três aqui é o que as normas de publicidade médica vedam. Ver
 * `GoogleReviews.tsx`.
 */
export function GoogleRating({ className = "" }: { className?: string }) {
  return (
    <div className={`border-y hairline py-6 ${className}`}>
      <a
        href={site.googleReviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2"
      >
        <span>
          <span className={TITULO_DE_ITEM}>Avaliações no Google</span>
          <span className="mt-1 block text-muted">
            Ficam no perfil do consultório no Google, fora deste site.
          </span>
        </span>
        <span className="font-semibold text-[var(--accent)] underline-offset-4 group-hover:underline">
          Ver no Google
        </span>
      </a>
    </div>
  );
}
