import { site } from "@/lib/site-config";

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
          <span className="font-display text-[1.45rem] font-medium">Avaliações no Google</span>
          <span className="mt-1 block text-muted">
            Leia a experiência de pacientes reais no perfil verificado do consultório.
          </span>
        </span>
        <span className="font-semibold text-[var(--accent)] underline-offset-4 group-hover:underline">
          Ver no Google
        </span>
      </a>
    </div>
  );
}
