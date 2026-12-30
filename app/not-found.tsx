import Link from "next/link";
import { ListaDeFios } from "@/components/ui/ListaDeFios";
import { PAGINAS_FIXAS } from "@/content/paginas";

/**
 * A página de endereço não encontrado.
 *
 * ## O que ela era
 *
 * Um "404", uma frase e um botão para o início. Num site de setenta e sete
 * endereços, isso devolve a pessoa ao ponto de partida e a faz recomeçar a
 * procura — quando quem chega aqui quase sempre sabe o que queria: seguiu um
 * link antigo, digitou errado, ou veio de uma busca que apontava para um
 * endereço que mudou de nome.
 *
 * ## O que ela faz agora
 *
 * Oferece as saídas que resolvem cada um desses casos: a busca (para quem
 * sabe o assunto), os destinos mais procurados (para quem quer marcar
 * consulta) e o mapa (para quem quer ver tudo).
 *
 * Sem adivinhação a partir da URL, de propósito: um palpite errado no lugar
 * mais visível da página faz a pessoa clicar, esperar e cair em outro lugar
 * errado — pior do que não sugerir nada.
 */
export const metadata = {
  title: "Página não encontrada",
  /*
    O 404 não pode entrar no índice. Sem isto, cada endereço quebrado que o
    Google encontra vira mais uma página "sem conteúdo" no relatório — e o
    site já tem páginas demais nessa fila.
  */
  robots: { index: false, follow: true },
};

/** Os quatro destinos que resolvem a maioria das visitas perdidas. */
const ATALHOS = ["/contato", "/clinica-medica", "/blog", "/consultorio"]
  .map((href) => PAGINAS_FIXAS.find((p) => p.href === href))
  .filter((p): p is NonNullable<typeof p> => Boolean(p))
  .map((p) => ({ href: p.href, title: p.label, text: p.desc }));

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-32 sm:px-8 sm:pt-36">
      <p className="eyebrow">Erro 404</p>
      <h1 className="display-apple mt-4 text-[2.4rem] sm:text-5xl">Esta página não existe</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        O endereço pode ter mudado de nome ou sido digitado com um caractere a
        mais. O conteúdo do site continua todo no ar — abaixo estão as formas
        de chegar até ele.
      </p>
      <div className="botoes mt-8">
        <Link href="/busca" className="btn-primary">
          Buscar por assunto
        </Link>
        <Link href="/mapa-do-site" className="btn-ghost">
          Ver todas as páginas
        </Link>
      </div>

      <h2 className="font-display mt-16 text-2xl font-medium">Ou vá direto para</h2>
      <ListaDeFios itens={ATALHOS} colunas={4} className="mt-6" />
    </section>
  );
}
