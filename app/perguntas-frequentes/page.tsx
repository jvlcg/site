import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Pergunta } from "@/components/ui/FaqAccordion";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { CtaSection } from "@/components/ui/CtaSection";
import { FAQ_COMPLETO, CATEGORIAS, faqForSchema, pedacos, recuoDaLinha } from "@/lib/chat-faq";
import { repartirComLinks } from "@/lib/auto-links";
import { site, whatsappLink } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, faqSchema, medicalWebPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Perguntas frequentes",
  description:
    "Respostas sobre agendamento, convênio, telemedicina, o consultório em Goiânia e o que levar na primeira consulta com o Dr. José Victor.",
  alternates: { canonical: "/perguntas-frequentes" },
};

const LINK = "text-[var(--accent)] underline underline-offset-4";

/**
 * A resposta, com negrito, listas e links.
 *
 * Além dos links escritos no texto, a primeira menção a um assunto com página
 * própria vira link sozinha (`lib/auto-links.ts`). `usados` vale para a página
 * inteira: cada destino é ligado uma vez só.
 */
function Resposta({ texto, usados }: { texto: string; usados: Set<string> }) {
  const linha = (l: string) =>
    pedacos(l).map((p, i) => {
      if (p.negrito) {
        return (
          <strong key={i} className="font-semibold text-[var(--fg)]">
            {p.texto}
          </strong>
        );
      }
      if (p.href) {
        usados.add(p.href);
        return (
          <Link key={i} href={p.href} className={LINK}>
            {p.texto}
          </Link>
        );
      }
      return repartirComLinks(p.texto, usados, "/perguntas-frequentes", Infinity).map((t, j) =>
        t.href ? (
          <Link key={`${i}-${j}`} href={t.href} className={LINK}>
            {t.texto}
          </Link>
        ) : (
          t.texto
        )
      );
    });

  return (
    <div className="space-y-3">
      {texto.split("\n\n").map((par, i) => (
        <p key={i}>
          {par.split("\n").map((l, k) => (
            <span key={k} className={`block ${k > 0 ? "mt-1.5" : ""} ${recuoDaLinha(l)}`}>
              {linha(l)}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

/** "Consultório" vira "consultorio", para o link do índice. */
const ancora = (categoria: string) =>
  categoria.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function PerguntasFrequentesPage() {
  // destinos já ligados nesta página, ver `Resposta`
  const usados = new Set<string>();

  return (
    <>
      <PageHero
        compacto
        fundo="pendulo"
        semente="/perguntas-frequentes"
        title="Perguntas frequentes"
        lede="Agendamento, consultório em Goiânia, telemedicina e o que é atendido na consulta."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Perguntas frequentes", path: "/perguntas-frequentes" },
        ]}
      >
        <nav aria-label="Assuntos">
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {CATEGORIAS.map((c) => (
              <li key={c}>
                <a
                  href={`#${ancora(c)}`}
                  className="inline-block py-2 font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                >
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {CATEGORIAS.map((categoria, n) => (
        <SecaoDupla
          key={categoria}
          id={ancora(categoria)}
          titulo={categoria}
          className={n === 0 ? "" : undefined}
        >
          <div className="border-t hairline">
            {FAQ_COMPLETO.filter((f) => f.categoria === categoria).map((f, i) => (
              <Pergunta key={f.q} titulo={<h3>{f.full ?? f.q}</h3>} aberta={i === 0}>
                <Resposta texto={f.a} usados={usados} />
                {f.cta && (
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                  >
                    Agendar consulta
                  </a>
                )}
              </Pergunta>
            ))}
          </div>
        </SecaoDupla>
      ))}

      <CtaSection
        title="Não achou a sua dúvida?"
        lede="Escreva para a secretaria pelo WhatsApp. Dúvida sobre o seu caso é assunto de consulta."
        message="Olá! Vi as perguntas frequentes no site e fiquei com uma dúvida."
        botao="Falar pelo WhatsApp"
      />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Perguntas frequentes", path: "/perguntas-frequentes" },
          ]),
          medicalWebPageSchema({
            title: "Perguntas frequentes",
            description: metadata.description as string,
            path: "/perguntas-frequentes",
          }),
          faqSchema(faqForSchema()),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            url: `${site.url}/perguntas-frequentes`,
            citation: `${site.name} (${site.crm}). Perguntas frequentes. ${site.url}/perguntas-frequentes`,
          },
        ]}
      />
    </>
  );
}
