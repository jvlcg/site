import Link from "next/link";
import { whatsappLink } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./MagneticButton";

type Props = {
  title?: string;
  lede?: string;
  message?: string;
};

export function CtaSection({
  title = "Agende sua consulta",
  lede = "Atendimento presencial em Goiânia-GO ou por telemedicina para todo o Brasil. O primeiro contato é feito diretamente pelo WhatsApp.",
  message,
}: Props) {
  return (
    <section className="relative mx-auto mt-28 max-w-7xl px-5 sm:px-8">
      {/* Campo de cor cheia, e não mais um cartão claro no meio de cartões
          claros: é o convite principal da página e o único bloco escuro dela. */}
      <div className="cta-campo grid items-end gap-8 rounded-xl px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Reveal as="h2" className="display-apple max-w-2xl text-3xl sm:text-[2.6rem]">
            {title}
          </Reveal>
          <Reveal as="p" delay={100} className="mt-4 max-w-xl text-lg leading-relaxed opacity-90">
            {lede}
          </Reveal>
        </div>
        <Reveal delay={200} className="flex flex-wrap gap-3 lg:justify-end">
          <MagneticButton>
            <a
              href={whatsappLink("particular", message)}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-principal"
            >
              Agendar pelo WhatsApp
            </a>
          </MagneticButton>
          <Link href="/contato" className="cta-secundario">
            Informações de contato
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
