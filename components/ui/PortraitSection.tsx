import Image from "next/image";
import { SectionHeading } from "./SectionHeading";

type Props = {
  title: React.ReactNode;
  lede: string;
  image: string;
  alt: string;
  /** Foto à esquerda (padrão) ou à direita. */
  reverse?: boolean;
};

/**
 * Retrato inteiro ao lado de um texto. Empilha no celular.
 *
 * A coluna da foto tem a largura da foto, e não uma fração da tela: assim a
 * borda dela cai na margem da página, alinhada com os títulos.
 */
export function PortraitSection({ title, lede, image, alt, reverse = false }: Props) {
  return (
    <section
      className={`mx-auto mt-28 grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:gap-20 ${
        reverse ? "lg:grid-cols-[1fr_26rem]" : "lg:grid-cols-[26rem_1fr]"
      }`}
    >
      <Image
        src={image}
        alt={alt}
        width={650}
        height={975}
        sizes="(min-width: 1024px) 416px, (min-width: 640px) 448px, 92vw"
        className={`h-auto w-full max-w-md rounded-xl ${reverse ? "lg:order-2" : ""}`}
      />
      <SectionHeading title={title} lede={lede} />
    </section>
  );
}
