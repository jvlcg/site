import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { ThreeScene } from "@/components/three/ThreeScene";
import { variacaoDoFundo, desenhoDoFundo, type Fundo } from "@/lib/fundos";

type Crumb = { name: string; path: string };

/** A foto ao lado do título. Uma diferente em cada página. */
export type FotoDoTopo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  legenda?: string;
};

type Props = {
  title: React.ReactNode;
  lede: string;
  scene?: "particles" | "network" | "wave" | "none";
  /**
   * A animação do fundo desta página.
   *
   * Vinte e uma variações, uma por assunto — ver o bloco "UM FUNDO POR PÁGINA"
   * em globals.css, onde cada movimento está justificado pelo tema da página.
   *
   * A lista mora em `lib/fundos.ts` porque duas coisas a usam: este herói e o
   * `FundoDaPagina`, das páginas de herói próprio. Escrita nos dois lugares,
   * ela divergiria.
   *
   * É prop e não dedução a partir da rota de propósito: `PageHero` roda no
   * servidor e não conhece o caminho. Descobrir isso exigiria um componente
   * de cliente só para ler o `usePathname` — JavaScript novo em todas as
   * páginas para escolher um `keyframes`, o que é caro demais pelo que
   * entrega. Passar explicitamente custa uma palavra por página.
   */
  fundo?: Fundo;
  /**
   * O `slug`, quando muitas páginas dividem o mesmo `fundo`.
   *
   * Só faz sentido nas rotas dinâmicas — hoje, a de curso. Nas páginas fixas o
   * fundo já é único, e semear não teria o que desempatar. Ver
   * `variacaoDoFundo` em `lib/fundos.ts`.
   */
  semente?: string;
  /** Começa sempre em "Início". É a trilha que diz em que página se está. */
  breadcrumbs: Crumb[];
  /** Título menor e topo mais baixo: páginas cujo assunto é a lista logo abaixo. */
  compacto?: boolean;
  foto?: FotoDoTopo;
  children?: React.ReactNode;
};

/** A trilha "Início / Página". Também usada pelas páginas de topo próprio. */
export function Trilha({ itens }: { itens: Crumb[] }) {
  return (
    <nav aria-label="Trilha de navegação" className="mb-8">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-faint">
        {itens.map((item, i) => (
          <li key={item.path} className="flex items-center gap-2">
            {i === itens.length - 1 ? (
              <span aria-current="page" className="text-[var(--accent)]">
                {item.name}
              </span>
            ) : (
              <>
                <Link href={item.path} className="transition-colors hover:text-[var(--fg)]">
                  {item.name}
                </Link>
                <span aria-hidden="true">/</span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Hero padrão das páginas internas.
 *
 * Quase todas as páginas passam por aqui, o que faz deste arquivo o único
 * lugar onde uma mudança visual alcança o site inteiro de uma vez.
 *
 * O que ele monta, de trás para frente:
 *
 *   aurora        o desenho e o movimento próprios da página
 *   camada-fundo  paralaxe por rolagem, em CSS puro, sem ouvinte de scroll
 *   cena 3D       só onde foi pedida (ver a nota sobre custo, abaixo)
 *   scrim         garante o contraste do texto sobre tudo isso
 *   heroi-recua   ao rolar, o topo encolhe e some, texto e foto juntos
 *
 * Não tem mais rótulo acima do título: ele repetia a trilha de navegação, que
 * está uma linha acima dele.
 *
 * **A cena WebGL continua sendo exceção, e de propósito.** Medido no
 * `ThreeScene`: com ela, o bloqueio da thread principal vai de 163 ms para
 * 12.518 ms. A profundidade aqui vem de `transform` e degradê, que a GPU
 * compõe sem passar pela thread principal — mesmo efeito percebido, sem a
 * conta.
 */
export function PageHero({
  title,
  lede,
  scene = "none",
  fundo,
  semente,
  breadcrumbs,
  compacto = false,
  foto,
  children,
}: Props) {
  const deitada = foto && foto.width > foto.height;

  return (
    <section
      className={`relative overflow-hidden pt-32 sm:pt-36 ${compacto ? "pb-10 sm:pb-14" : "pb-20 sm:pb-28"}`}
    >
      <div className="camada-fundo absolute inset-0">
        <div
          className="aurora"
          data-fundo={fundo}
          data-desenho={semente ? desenhoDoFundo(semente) : undefined}
          style={semente ? variacaoDoFundo(semente) : undefined}
        />
        <div className="mesh-bg" />
      </div>
      {scene !== "none" && (
        <>
          <ThreeScene kind={scene} className="absolute inset-0 opacity-60" />
          <div className="scrim" />
        </>
      )}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Trilha itens={breadcrumbs} />
        {/*
          `heroi-recua` envolve texto e foto para que tudo recue junto, como
          uma peça só. Separados, cada um sairia no seu tempo e o efeito
          viraria bagunça em vez de movimento de câmera.
        */}
        <div
          className={`heroi-recua ${
            foto
              ? `grid items-center gap-x-20 gap-y-12 ${deitada ? "lg:grid-cols-2" : "lg:grid-cols-[1.2fr_0.8fr]"}`
              : ""
          }`}
        >
          <div className="max-w-3xl">
            <Reveal
              imediato
              as="h1"
              delay={70}
              className={`display-apple ${
                compacto ? "text-[2.2rem] sm:text-[2.8rem]" : "text-[2.4rem] sm:text-5xl lg:text-[3.9rem]"
              }`}
            >
              {title}
            </Reveal>
            <Reveal
              imediato
              as="p"
              delay={150}
              className={`max-w-2xl leading-relaxed text-muted ${compacto ? "mt-5 text-lg" : "mt-7 text-lg sm:text-xl"}`}
            >
              {lede}
            </Reveal>
            {children && (
              <Reveal imediato delay={230} className="mt-9">
                {children}
              </Reveal>
            )}
          </div>
          {foto && (
            <Reveal imediato as="figure" delay={150}>
              {/*
                O retrato é cortado em 9:10 (5:4 no celular) para caber ao lado
                do título. Foto da clínica é deitada e aparece inteira.
              */}
              <Image
                src={foto.src}
                alt={foto.alt}
                width={foto.width}
                height={foto.height}
                priority
                sizes={
                  deitada
                    ? "(min-width: 1280px) 568px, (min-width: 1024px) 45vw, 92vw"
                    : "(min-width: 1280px) 455px, (min-width: 1024px) 36vw, 92vw"
                }
                className={
                  deitada
                    ? "h-auto w-full rounded-xl"
                    : "aspect-[5/4] w-full rounded-xl object-cover object-[50%_12%] lg:aspect-[9/10]"
                }
              />
              {foto.legenda && <figcaption className="mt-2.5 text-sm text-faint">{foto.legenda}</figcaption>}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
