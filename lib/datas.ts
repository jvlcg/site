/**
 * "5 de setembro de 2026".
 *
 * Aceita a data do artigo ("2026-09-05") e a de um comentário, que vem com
 * hora. O meio-dia na primeira evita que o fuso puxe a data para a véspera.
 */
export function dataPorExtenso(iso: string): string {
  return new Date(iso.length === 10 ? `${iso}T12:00:00` : iso).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
