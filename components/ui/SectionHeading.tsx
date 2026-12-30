import { Reveal } from "./Reveal";

type Props = {
  title: React.ReactNode;
  lede?: string;
  align?: "left" | "center";
};

/**
 * Título de seção, com uma linha de apoio opcional.
 *
 * Não tem rótulo pequeno acima do título: ele aparecia em toda seção do site
 * ("Método", "Galeria", "Serviços"), quase sempre repetindo o que o título já
 * dizia. Ficou só no topo das páginas, em `PageHero`. A linha de apoio também
 * já acendeu palavra por palavra na rolagem; quem parava no meio via a frase
 * metade cinza, metade preta.
 */
export function SectionHeading({ title, lede, align = "left" }: Props) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {/*
        Título maior e com espacejamento mais apertado, na mesma medida do
        `display-apple` dos heróis — para que a hierarquia do site inteiro
        fale a mesma língua.
      */}
      <Reveal as="h2" delay={60} className="display-apple text-[1.9rem] sm:text-[2.3rem] lg:text-[2.6rem]">
        {title}
      </Reveal>
      {lede && <p className="mt-5 text-lg leading-relaxed text-muted">{lede}</p>}
    </div>
  );
}
