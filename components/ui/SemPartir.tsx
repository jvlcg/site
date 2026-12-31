/**
 * Título em que palavra com hífen não se parte no fim da linha.
 *
 * No celular, "Exames para check-up: como escolher" virava "check-" numa linha
 * e "up" na outra. O caractere de hífen que não quebra (U+2011) resolveria,
 * mas não existe nas fontes do site e sairia emprestado de outra, mais grosso.
 */
export function SemPartir({ children }: { children: string }) {
  return children.split(/(\p{L}+(?:-\p{L}+)+)/u).map((parte, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {parte}
      </span>
    ) : (
      parte
    ),
  );
}
