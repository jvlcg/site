import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";
import { SemPartir } from "@/components/ui/SemPartir";
import { dataPorExtenso } from "@/lib/datas";

type Props = {
  artigo: Article;
  /** Largura real da foto na tela, para o navegador baixar o tamanho certo. */
  sizes: string;
  titulo?: "h2" | "h3";
  /**
   * `linha`: no celular, foto pequena ao lado do título. Para listas longas.
   * `destaque`: ocupa as três colunas da grade do blog, a foto em duas delas.
   */
  formato?: "cartao" | "linha" | "destaque";
};

/**
 * Artigo com a foto do assunto.
 *
 * `alt=""` de propósito: a foto fica ao lado do próprio título, e o leitor de
 * tela anunciaria a mesma coisa duas vezes. A descrição está na página do
 * artigo, onde a foto aparece sozinha.
 *
 * Só o título é link, esticado por cima do cartão inteiro (`after:inset-0`):
 * o alvo do clique é grande e o nome do link continua curto.
 *
 * Os cartões da mesma fileira têm a mesma altura, com o assunto e a data
 * encostados embaixo, tenha o título uma ou três linhas.
 */
export function CartaoArtigo({ artigo, sizes, titulo: Titulo = "h2", formato = "cartao" }: Props) {
  const destaque = formato === "destaque";
  const linha = formato === "linha";

  return (
    <article
      className={
        destaque
          ? "group relative grid gap-x-8 gap-y-5 lg:grid-cols-3"
          : linha
            ? "group relative grid h-full grid-cols-[7.5rem_1fr] items-start gap-x-4 sm:flex sm:flex-col sm:items-stretch"
            : "group relative flex h-full flex-col"
      }
    >
      <Image
        src={artigo.capa.src}
        alt=""
        width={1200}
        height={800}
        sizes={sizes}
        priority={destaque}
        className={`aspect-[3/2] w-full rounded-xl object-cover ${destaque ? "lg:col-span-2" : ""}`}
      />
      <div className={destaque ? "" : `flex flex-1 flex-col ${linha ? "sm:mt-4" : "mt-4"}`}>
        <Titulo
          className={`font-display font-medium leading-snug ${
            destaque
              ? "text-2xl sm:text-3xl lg:text-[2rem] lg:leading-tight"
              : linha
                ? "text-lg sm:text-[1.35rem]"
                : "text-[1.35rem]"
          }`}
        >
          <Link
            href={`/blog/${artigo.slug}`}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            <SemPartir>{artigo.title}</SemPartir>
          </Link>
        </Titulo>
        <p
          className={`leading-relaxed text-muted ${
            destaque ? "mt-3 text-lg" : linha ? "mt-2 hidden sm:line-clamp-4" : "mt-2 line-clamp-4"
          }`}
        >
          {artigo.description}
        </p>
        <p className={`text-sm text-faint ${destaque ? "mt-4" : linha ? "mt-1.5 sm:mt-auto sm:pt-3" : "mt-auto pt-3"}`}>
          {artigo.category}
          <span className={linha ? "hidden sm:inline" : ""}>
            {" · "}
            <time dateTime={artigo.date}>{dataPorExtenso(artigo.date)}</time>
          </span>
        </p>
      </div>
    </article>
  );
}
