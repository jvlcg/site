/**
 * A memória do navegador, sem quebrar quando ela está bloqueada.
 *
 * Com "bloquear todos os cookies", só encostar em `localStorage` já dá erro, e
 * um erro num componente do layout derruba a página inteira. Aqui, bloqueada,
 * ela só não lembra: cada página começa como se fosse a primeira.
 */

type Onde = "sempre" | "visita";

const memoria = (onde: Onde) => (onde === "visita" ? sessionStorage : localStorage);

export function lerGuardado(chave: string, onde: Onde = "sempre"): string | null {
  try {
    return memoria(onde).getItem(chave);
  } catch {
    return null;
  }
}

export function guardar(chave: string, valor: string, onde: Onde = "sempre") {
  try {
    memoria(onde).setItem(chave, valor);
  } catch {
    /* sem memória, vale só nesta página */
  }
}
