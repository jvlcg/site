/** Acima disto a linha é prosa, e recuo de verso só atrapalha. */
const VERSO_MAIS_LONGO = 140;

/**
 * O texto de um poema, com as quebras de verso que o autor escreveu.
 *
 * Cada verso é uma linha própria. O que não cabe continua na linha de baixo com
 * recuo, como em livro de poesia: sem ele, no celular, o resto de um verso
 * comprido parecia o verso seguinte.
 *
 * Letra um pouco maior e entrelinha mais aberta que o resto do site: verso pede
 * ar em volta.
 */
export function Versos({ texto }: { texto: string }) {
  return (
    <div className="space-y-[1.85em] text-lg leading-[1.85]">
      {texto
        .trim()
        .split(/\n\s*\n/)
        .map((estrofe, i) => (
          <p key={i}>
            {estrofe.split("\n").map((verso, j) => (
              <span key={j} className={verso.length > VERSO_MAIS_LONGO ? "block" : "block pl-5 -indent-5"}>
                {verso.trim()}
                {"\n"}
              </span>
            ))}
          </p>
        ))}
    </div>
  );
}
