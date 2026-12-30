import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";

const data = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

type Props = {
  artigo: Article;
  /** Largura real da foto na tela, para o navegador baixar o tamanho certo. */
  sizes: string;
  titulo?: "h2" | "h3";
  /** `linha`: no celular, foto pequena ao lado do título. Para listas longas. */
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
 */
export function CartaoArtigo({ artigo, sizes, titulo: Titulo = "h2", formato = "cartao" }: Props) {
  const destaque = formato === "destaque";
  const linha = formato === "linha";

  return (
    <article
      className={
        destaque
          ? "group relative grid items-center gap-6 lg:grid-cols-[7fr_5fr] lg:gap-12"
          : linha
            ? "group relative grid grid-cols-[7.5rem_1fr] items-start gap-4 sm:block"
            : "group relative"
      }
    >
      <Image
        src={artigo.capa.src}
        alt=""
        width={1200}
        height={800}
        sizes={sizes}
        priority={destaque}
        className="aspect-[3/2] w-full rounded-xl object-cover"
      />
      <div className={destaque ? "" : linha ? "sm:mt-4" : "mt-4"}>
        <p className="text-sm font-semibold text-[var(--accent)]">{artigo.category}</p>
        <Titulo
          className={`font-display mt-1 font-semibold leading-snug ${
            destaque
              ? "text-2xl sm:text-3xl lg:text-[2.35rem] lg:leading-tight"
              : linha
                ? "text-lg sm:text-[1.35rem]"
                : "text-[1.35rem]"
          }`}
        >
          <Link
            href={`/blog/${artigo.slug}`}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {artigo.title}
          </Link>
        </Titulo>
        <p
          className={`leading-relaxed text-muted ${
            destaque ? "mt-3 text-lg" : linha ? "mt-2 hidden text-base sm:block" : "mt-2"
          }`}
        >
          {artigo.description}
        </p>
        <p className={`text-sm text-faint ${linha ? "mt-1.5 sm:mt-3" : "mt-3"}`}>
          <time dateTime={artigo.date} className={linha ? "hidden sm:inline" : ""}>
            {data(artigo.date)} ·{" "}
          </time>
          {artigo.readingMinutes} min de leitura
        </p>
      </div>
    </article>
  );
}
