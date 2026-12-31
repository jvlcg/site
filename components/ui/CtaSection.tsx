import Link from "next/link";
import { whatsappLink } from "@/lib/site-config";
import { Reveal } from "./Reveal";

type Props = {
  title?: string;
  lede?: string;
  message?: string;
  /**
   * O nome do botão é o mesmo no site inteiro: "Agendar consulta". Só muda
   * onde o assunto não é agendar, como no fim das perguntas frequentes.
   */
  botao?: string;
  /** Na largura do texto, para o fim de artigo e de poema. */
  coluna?: boolean;
};

export function CtaSection({
  title = "Agende sua consulta",
  lede = "Atendimento presencial em Goiânia ou por telemedicina para todo o Brasil. O agendamento é feito pelo WhatsApp, com a secretaria.",
  message,
  botao = "Agendar consulta",
  coluna = false,
}: Props) {
  return (
    <section className={`relative mx-auto mt-28 px-5 sm:px-8 ${coluna ? "max-w-3xl" : "max-w-7xl"}`}>
      {/* Campo de cor cheia, e não mais um cartão claro no meio de cartões
          claros: é o convite principal da página e o único bloco escuro dela. */}
      <div
        className={`cta-campo grid items-center gap-8 rounded-xl px-6 py-12 sm:px-12 ${
          coluna ? "" : "sm:py-16 lg:grid-cols-[1.4fr_1fr]"
        }`}
      >
        <div>
          <Reveal
            as="h2"
            className={`display-apple max-w-2xl text-[1.9rem] sm:text-[2.3rem] ${coluna ? "" : "lg:text-[2.6rem]"}`}
          >
            {title}
          </Reveal>
          <Reveal as="p" delay={100} className="mt-4 max-w-xl text-lg leading-relaxed">
            {lede}
          </Reveal>
        </div>
        <Reveal delay={200} className={`botoes ${coluna ? "" : "lg:justify-end"}`}>
          <a
            href={whatsappLink("particular", message)}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-principal"
          >
            {botao}
          </a>
          <Link href="/contato" className="cta-secundario">
            Endereço e contato
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
