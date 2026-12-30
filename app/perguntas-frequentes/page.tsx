import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Pergunta } from "@/components/ui/FaqAccordion";
import { ListaDeFios } from "@/components/ui/ListaDeFios";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaSection } from "@/components/ui/CtaSection";
import { FAQ_COMPLETO, CATEGORIAS, faqForSchema } from "@/lib/chat-faq";
import { DESTINOS, repartirComLinks } from "@/lib/auto-links";
import { site, whatsappLink } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, faqSchema, medicalWebPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Perguntas frequentes",
  description:
    "Respostas diretas sobre agendamento, valores, convênios, telemedicina e consultório em Goiânia — sem precisar ligar para perguntar.",
  alternates: { canonical: "/perguntas-frequentes" },
};

/**
 * Trecho de texto comum, com os hiperlinks internos automáticos aplicados.
 * O `usados` é compartilhado por toda a página (ver `linkados` abaixo), então
 * cada destino é citado uma única vez — o leitor não vê a mesma palavra virar
 * link em resposta após resposta.
 */
function Texto({ children, usados }: { children: string; usados: Set<string> }) {
  const trechos = repartirComLinks(children, usados, "/perguntas-frequentes", DESTINOS.length);
  return (
    <>
      {trechos.map((t, i) =>
        t.href ? (
          <Link
            key={i}
            href={t.href}
            className="text-[var(--accent)] underline decoration-[color-mix(in_oklab,var(--accent)_40%,transparent)] underline-offset-4"
          >
            {t.texto}
          </Link>
        ) : (
          <span key={i}>{t.texto}</span>
        )
      )}
    </>
  );
}

/** Converte **negrito** e listas em elementos, preservando parágrafos. */
function Answer({ text, usados }: { text: string; usados: Set<string> }) {
  return (
    <div className="space-y-3">
      {text.split("\n\n").map((par, i) => (
        <p key={i} className="leading-relaxed text-muted">
          {par.split("\n").map((line, k) => (
            <span key={k} className={k > 0 ? "mt-1.5 block" : ""}>
              {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
                part.startsWith("**") && part.endsWith("**") ? (
                  <strong key={j} className="font-semibold text-[var(--fg)]">
                    {part.slice(2, -2)}
                  </strong>
                ) : (
                  <Texto key={j} usados={usados}>
                    {part}
                  </Texto>
                )
              )}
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
  // destinos já linkados nesta página — ver `Texto`
  const linkados = new Set<string>();

  return (
    <>
      <PageHero
        fundo="pendulo"
        semente="/perguntas-frequentes"
        eyebrow="Dúvidas"
        title={
          <>
            Perguntas frequentes
          </>
        }
        lede="Respostas diretas sobre agendamento, atendimento presencial em Goiânia, telemedicina e as áreas de atuação — sem rodeios e sem promessas."
        breadcrumbs={[
          { name: "Início", path: "/" },
          { name: "Perguntas frequentes", path: "/perguntas-frequentes" },
        ]}
      >
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Não achou sua dúvida? Fale conosco
        </a>
      </PageHero>

      {/* índice de categorias */}
      <nav aria-label="Assuntos" className="mx-auto max-w-7xl px-5 sm:px-8">
        <ul className="flex flex-wrap gap-x-8 gap-y-3 border-y hairline py-5">
          {CATEGORIAS.map((c) => (
            <li key={c}>
              <a
                href={`#${ancora(c)}`}
                className="font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
              >
                {c}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* perguntas por categoria */}
      {CATEGORIAS.map((categoria) => {
        const itens = FAQ_COMPLETO.filter((f) => f.categoria === categoria);
        if (!itens.length) return null;
        return (
          <SecaoDupla key={categoria} id={ancora(categoria)} titulo={categoria} className="mt-20">
            <div className="border-t hairline">
              {itens.map((f, i) => (
                <Pergunta key={f.q} titulo={<h3>{f.full ?? f.q}</h3>} aberta={i === 0}>
                  <Answer text={f.a} usados={linkados} />
                  {f.cta && (
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                    >
                      Agendar consulta pelo WhatsApp
                    </a>
                  )}
                </Pergunta>
              ))}
            </div>
          </SecaoDupla>
        );
      })}

      {/* páginas relacionadas — ajuda buscadores a entender o contexto */}
      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <SectionHeading title="Páginas relacionadas" />
        <ListaDeFios
          className="mt-10"
          colunas={4}
          itens={[
            { href: "/consultorio", title: "Consultório em Goiânia", text: "Fotos da estrutura, mapa e como chegar." },
            { href: "/telemedicina", title: "Telemedicina", text: "Passo a passo da consulta por vídeo." },
            { href: "/clinica-medica", title: "Clínica médica e check-up", text: "Consulta aprofundada, prevenção e acompanhamento." },
            { href: "/artigos", title: "Artigos científicos", text: "Produção publicada em periódicos e congressos." },
          ]}
        />
      </section>

      <CtaSection
        title="Ainda ficou com dúvida?"
        lede="Toda dúvida que envolve o seu caso específico merece uma avaliação médica. Fale com o consultório e agende sua consulta."
        message="Olá! Vi as perguntas frequentes no site e gostaria de agendar uma consulta."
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
