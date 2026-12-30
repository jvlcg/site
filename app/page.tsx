import Image from "next/image";
import Link from "next/link";
import { ThreeScene } from "@/components/three/ThreeScene";
import { Reveal } from "@/components/ui/Reveal";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ListaComMargem, ListaDeFios, ListaSimples } from "@/components/ui/ListaDeFios";
import { CtaSection } from "@/components/ui/CtaSection";
import { GoogleReviews } from "@/components/ui/GoogleReviews";
import { CartaoArtigo } from "@/components/blog/CartaoArtigo";
import { OrigemDasFotos } from "@/components/blog/OrigemDasFotos";
import { Triptico } from "@/components/ui/Triptico";
import { fotoDa } from "@/lib/gallery";
import { getAllArticles } from "@/lib/articles";
import { faqForSchema } from "@/lib/chat-faq";
import { publicationStats } from "@/lib/publications";
import { site, whatsappLink } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { variacaoDoFundo, desenhoDoFundo } from "@/lib/fundos";

const areas = [
  {
    href: "/clinica-medica",
    title: "Clínica médica e check-up",
    text: "Avaliação clínica, prevenção e acompanhamento ao longo do tempo, com exames pedidos conforme a sua história.",
  },
  {
    href: "/medicina-esportiva",
    title: "Medicina esportiva",
    text: "Para quem treina ou quer começar: avaliação antes do exercício, investigação de dor e retorno depois de lesão.",
  },
  {
    href: "/telemedicina",
    title: "Telemedicina",
    text: "Consulta por vídeo para todo o Brasil, com receita digital. Quando o exame físico faz diferença, a consulta passa a ser presencial.",
  },
];

const steps = [
  {
    title: "Primeiro contato",
    text: "Você escreve para a secretaria pelo WhatsApp e escolhe entre consulta presencial em Goiânia ou por vídeo.",
  },
  {
    title: "Consulta",
    text: "Histórico, exames, hábitos e objetivos, com tempo para ouvir e investigar. Tudo fica registrado em prontuário eletrônico, sob sigilo médico.",
  },
  {
    title: "Plano de cuidado",
    text: "A conduta parte de diretrizes e estudos atuais e é explicada em linguagem comum. Receitas e pedidos de exame têm assinatura digital, aceita em todo o país.",
  },
  {
    title: "Retorno",
    text: "Uma reavaliação em data combinada, para ver os exames, medir a resposta e ajustar o que for preciso.",
  },
];

const formacao = [
  "Graduação em Medicina pela PUC Goiás, com distinção Magna Cum Laude",
  `${publicationStats.artigos} artigos publicados em periódicos científicos`,
  `${publicationStats.apresentacoes} trabalhos apresentados em congressos médicos`,
  "Suporte Avançado de Vida (ACLS), pela American Heart Association",
];

/**
 * Os três artigos da home: os mais recentes, um por assunto.
 *
 * Com `slice(0, 3)` puro, três textos seguidos sobre o mesmo tema ocupavam a
 * vitrine inteira. E os de cannabis medicinal não entram: o médico pediu para
 * não dar destaque ao tema (ver item 4 do AGENTS.md). Eles continuam no blog.
 */
function tresArtigosVariados() {
  const vistas = new Set(["Cannabis medicinal"]);
  return getAllArticles()
    .filter((a) => {
      if (vistas.has(a.category)) return false;
      vistas.add(a.category);
      return true;
    })
    .slice(0, 3);
}

export default function HomePage() {
  const articles = tresArtigosVariados();

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
        {/*
          Quatro camadas de fundo em velocidades diferentes, do mais distante
          ao mais próximo: aurora, mesh, cena neural, véu. A paralaxe entre
          elas — `camada-fundo` desliza mais devagar que a página — é o que dá
          a sensação de profundidade sem custar quadro nenhum de CPU: quem
          desloca é a GPU, por `transform`.
        */}
        <div className="camada-fundo absolute inset-0">
          {/*
            A home usa "orbita" — a rede de nós girando, que é a mesma ideia da
            cena neural em WebGL logo atrás. As duas camadas passam a contar a
            mesma história em vez de disputar a atenção.
          */}
          <div className="aurora" data-fundo="orbita" data-desenho={desenhoDoFundo("/")} style={variacaoDoFundo("/")} />
          <div className="mesh-bg" />
        </div>
        <ThreeScene kind="neural" className="absolute inset-0" />
        <div className="scrim" />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
          style={{ background: "linear-gradient(to top, var(--bg), transparent)" }}
        />

        {/*
          `heroi-recua` envolve a grade inteira — texto e foto juntos.

          Testado só na coluna de texto: o texto desfocava e encolhia enquanto
          a foto continuava nítida e imóvel ao lado, o que parece defeito de
          renderização, não intenção. O gesto só lê como "a câmera se afastou"
          quando a cena inteira se afasta.
        */}
        <div className="heroi-recua relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <Reveal
              imediato
              as="h1"
              delay={80}
              className="display-apple text-[2.4rem] sm:text-5xl lg:text-[3.9rem]"
            >
              Clínica médica e medicina esportiva, com tempo para ouvir você
            </Reveal>
            <Reveal imediato as="p" delay={170} className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Consultas em Goiânia, no Setor Sul, ou por vídeo para todo o
              Brasil. Você sai sabendo o que foi investigado, o que falta e qual
              é o próximo passo.
            </Reveal>
            <Reveal imediato delay={260} className="botoes mt-10">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Agendar consulta
              </a>
              <Link href="/sobre" className="btn-ghost">
                Conhecer o Dr. José Victor
              </Link>
            </Reveal>
            {/*
              CRM, formação e pesquisa: o que sustenta a confiança de quem
              chega pela primeira vez. No tamanho do texto, e não no das
              legendas.
            */}
            <Reveal as="ul" delay={340} className="mt-11 flex flex-col gap-x-8 gap-y-1.5 text-muted sm:flex-row sm:flex-wrap">
              <li>{site.crm}</li>
              <li>Médico pela PUC Goiás</li>
              <li>Pesquisa publicada em dor</li>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative mx-auto w-full max-w-sm lg:max-w-none">
            {/*
              A foto sozinha. Já teve moldura de vidro, dois selos por cima e
              um balanço contínuo; os selos repetiam o CRM e a telemedicina que
              estão escritos ao lado.

              Jaleco, e não traje social: é a primeira imagem que a pessoa vê,
              e precisa dizer "médico" antes de qualquer texto.
            */}
            <Image
              src="/images/dr-jaleco-de-lado.jpg"
              alt="Dr. José Victor Lisboa Cardoso Gomes de jaleco branco, com o nome e a inscrição Médico bordados"
              width={1300}
              height={1950}
              priority
              sizes="(max-width: 1024px) 90vw, 460px"
              className="max-h-[78svh] w-full rounded-xl object-cover object-top"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------- ÁREAS DE ATENDIMENTO ---------- */}
      <section className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Áreas de atendimento"
          lede="O mesmo médico acompanha você na consulta de rotina, no retorno ao treino e no atendimento por vídeo."
        />
        <ListaDeFios itens={areas} colunas={3} className="mt-10" />
      </section>

      {/* ---------- COMO FUNCIONA ---------- */}
      <SecaoDupla
        faixa
        titulo="Como funciona a consulta"
        lede="São quatro etapas, da primeira mensagem ao retorno."
      >
        <ListaComMargem itens={steps} numerada />
      </SecaoDupla>

      {/* ---------- FORMAÇÃO ---------- */}
      <section className="mx-auto mt-28 grid max-w-7xl items-center gap-x-20 gap-y-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Image
          src="/images/dr-jaleco-no-braco.jpg"
          alt="Dr. José Victor sorrindo, com o jaleco médico no braço"
          width={1300}
          height={1950}
          sizes="(min-width: 1280px) 455px, (min-width: 1024px) 36vw, 92vw"
          className="aspect-[5/4] w-full rounded-xl object-cover object-[50%_8%] lg:aspect-[9/10]"
        />
        <div>
          <SectionHeading
            title="Formação e pesquisa"
            lede="Médico desde 2025, com estudos sobre dor, intervenção guiada por imagem e trauma publicados desde a graduação."
          />
          <div className="mt-8">
            <ListaSimples itens={formacao} />
          </div>
          <div className="botoes mt-8">
            <Link href="/sobre" className="btn-ghost btn-menor">
              Ver formação e publicações
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- CONSULTÓRIO ---------- */}
      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
          <SectionHeading
            title="Consultório no Setor Sul"
            lede="Na Clínica Fisiogyn, na Rua 94, em Goiânia, com recepção climatizada e sala de raio X no mesmo endereço."
          />
          <div className="botoes">
            <Link href="/consultorio" className="btn-ghost btn-menor">
              Ver fotos e como chegar
            </Link>
          </div>
        </div>
        <Triptico className="mt-10" fotos={[fotoDa("recepcao-clinica"), fotoDa("fachada"), fotoDa("sala-de-atendimento")]} />
      </section>

      {/* ---------- PROVA SOCIAL ---------- */}
      <GoogleReviews className="mt-28" />

      {/* ---------- ARTIGOS ---------- */}
      {articles.length > 0 && (
        <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
            <SectionHeading
              title="Do blog"
              lede="Textos para entender exames, sintomas e tratamentos antes ou depois da consulta."
            />
            <div className="botoes">
              <Link href="/blog" className="btn-ghost btn-menor">
                Ver todos os artigos
              </Link>
            </div>
          </div>
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {articles.map((a) => (
              <CartaoArtigo
                key={a.slug}
                artigo={a}
                titulo="h3"
                sizes="(min-width: 1280px) 384px, (min-width: 768px) 30vw, 92vw"
              />
            ))}
          </div>
          <OrigemDasFotos capas={articles.map((a) => a.capa)} />
        </section>
      )}

      <CtaSection />
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Início", path: "/" }]),
          faqSchema(faqForSchema()),
        ]}
      />
    </>
  );
}
