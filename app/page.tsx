import Image from "next/image";
import Link from "next/link";
import { ThreeScene } from "@/components/three/ThreeScene";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { CtaSection } from "@/components/ui/CtaSection";
import { GoogleReviews } from "@/components/ui/GoogleReviews";
import { Counter } from "@/components/ui/Counter";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Parallax } from "@/components/ui/Parallax";
import { BentoTech } from "@/components/sections/BentoTech";
import { clinicPhotos, doctorPhotos } from "@/lib/gallery";
import { getAllArticles } from "@/lib/articles";
import { faqForSchema } from "@/lib/chat-faq";
import { site, whatsappLink } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { variacaoDoFundo, desenhoDoFundo } from "@/lib/fundos";

const areas = [
  {
    href: "/clinica-medica",
    title: "Clínica médica e check-up",
    text: "Avaliação clínica completa, prevenção e acompanhamento longitudinal — um médico de referência que enxerga sua saúde como um todo.",
  },
  {
    href: "/medicina-esportiva",
    title: "Medicina esportiva",
    text: "Saúde de quem treina: avaliação funcional, manejo de dor, retorno seguro ao esporte e otimização de rotina com base em evidências.",
  },
  /*
    Telemedicina entrou nesta lista quando a página de cannabis medicinal saiu
    dela — e não é tapa-buraco. A seção se chama "Três frentes" e o arranjo
    reserva um cartão grande e dois menores: com duas áreas, sobrava uma célula
    vazia no canto do grid. A telemedicina já era área de atuação declarada no
    `llms.txt`, no Schema e no menu; só não aparecia aqui.
  */
  {
    href: "/telemedicina",
    title: "Telemedicina",
    text: "Consulta por vídeo para todo o Brasil, com receita digital assinada. Quando o exame físico faz diferença, a consulta passa a ser presencial.",
  },
];

const steps = [
  {
    title: "Primeiro contato",
    text: "Você fala diretamente com o consultório pelo WhatsApp e escolhe entre atendimento presencial em Goiânia ou teleconsulta.",
  },
  {
    title: "Consulta aprofundada",
    text: "Avaliação clínica detalhada: histórico completo, exames, hábitos e objetivos — tempo de consulta dedicado a ouvir e investigar.",
  },
  {
    title: "Plano individualizado",
    text: "Conduta terapêutica personalizada e explicada com transparência, fundamentada em evidências científicas atuais.",
  },
  {
    title: "Acompanhamento contínuo",
    text: "Reavaliações programadas, ajustes de conduta e canal direto com o consultório ao longo de todo o tratamento.",
  },
];

const credentials = [
  { value: "PUC-GO", label: "Graduação em Medicina · Magna Cum Laude" },
  { value: "6", label: "Artigos publicados em periódicos científicos" },
  { value: "13", label: "Trabalhos apresentados em congressos médicos" },
  { value: "ACLS", label: "Suporte Avançado de Vida — American Heart Association" },
];

/**
 * Os três artigos da home: os mais recentes, **um por assunto**.
 *
 * Antes era `slice(0, 3)` puro, e o resultado no HTML servido era dois dos
 * três cartões sobre cannabis medicinal — porque 22 dos 86 artigos são desse
 * assunto e os dois mais novos caíram juntos no topo. A página inteira foi
 * ajustada para não dar destaque ao tema, e a vitrine da home desfazia isso
 * sozinha, sem ninguém ter escrito nada.
 *
 * A regra não nomeia assunto nenhum: vale para qualquer categoria que venha a
 * ficar numerosa. É também o que uma vitrine de três cartões deveria fazer de
 * qualquer jeito — mostrar três coisas diferentes, não três variações da mesma.
 *
 * Se as categorias acabarem (não vai acontecer: são sete), ela completa com os
 * mais recentes que sobraram, para a home nunca ficar com menos de três.
 */
function tresArtigosVariados() {
  const todos = getAllArticles();
  const vistas = new Set<string>();
  const escolhidos = todos.filter((a) => {
    if (vistas.has(a.category)) return false;
    vistas.add(a.category);
    return true;
  });
  if (escolhidos.length < 3) {
    for (const a of todos) {
      if (escolhidos.length >= 3) break;
      if (!escolhidos.includes(a)) escolhidos.push(a);
    }
  }
  return escolhidos.slice(0, 3);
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
        <div className="heroi-recua relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal
              imediato
              as="h1"
              delay={80}
              className="display-apple text-[2.6rem] sm:text-[3.4rem] lg:text-[4.1rem]"
            >
              Clínica médica e medicina esportiva, com tempo para ouvir você.
            </Reveal>
            <Reveal imediato as="p" delay={170} className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Consultas em Goiânia, no Setor Sul, ou por vídeo para todo o
              Brasil. Você sai sabendo o que foi investigado, o que falta e qual
              é o próximo passo.
            </Reveal>
            <Reveal imediato delay={260} className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Agendar consulta
                </a>
              </MagneticButton>
              <Link href="/sobre" className="btn-ghost">
                Conhecer o Dr. José Victor
              </Link>
            </Reveal>
            {/*
              Sobe de `faint` para `muted`.

              Esta linha é a prova de credencial do hero — CRM, formação,
              produção científica. É o que sustenta a confiança de quem chega
              pela primeira vez, e estava no tom mais apagado da página, abaixo
              até das legendas decorativas. Detalhe secundário pode ser
              discreto; credencial de médico, não.
            */}
            <Reveal delay={340} className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[0.82rem] text-muted">
              <span>{site.crm}</span>
              <span>Formação PUC-GO · Magna Cum Laude</span>
              <span>Pesquisador com publicações em dor e intervenção</span>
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
              src="/images/dr-jaleco-classico.jpg"
              alt="Dr. José Victor Lisboa Cardoso Gomes de jaleco branco, com o nome e a inscrição Médico bordados"
              width={650}
              height={975}
              priority
              sizes="(max-width: 1024px) 90vw, 460px"
              className="max-h-[78svh] w-full rounded-xl object-cover object-top"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------- ÁREAS DE ATUAÇÃO ---------- */}
      <section className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Áreas de atendimento"
          lede="O mesmo médico acompanha você na consulta de rotina, no retorno ao treino e no atendimento por vídeo."
        />
        {/*
          Três tratamentos diferentes, e não três cartões iguais.

          Antes eram três retângulos de vidro do mesmo tamanho, lado a lado —
          o arranjo mais copiado da web e o que mais denuncia modelo pronto.
          Pior: sem hierarquia, os três disputavam a atenção igualmente, e
          quem chegava lia os três de uma vez em vez de escolher um.

          Agora o primeiro é grande e **fotográfico**, ocupando duas colunas e
          duas linhas; os outros dois são placas sólidas, sem vidro e sem
          ícone, com o assunto em tipo grande. A foto entra aqui porque era o
          ativo mais desperdiçado do site: há dezessete fotografias
          profissionais no repositório e a home usava uma.
        */}
        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
          <Reveal className="lg:col-span-2 lg:row-span-2">
            {/*
              Divisão em duas metades — texto de um lado, retrato do outro — e
              **não** texto por cima da foto.

              Tentei primeiro com a foto ao fundo e véu escuro por cima. Duas
              coisas mataram a ideia. A primeira: as fotos da clínica são
              instantâneos amadores (uma delas está torta, com cadeira de
              plástico, extintor e ar-condicionado no enquadramento) — pôr
              qualquer uma delas em destaque derruba mais a percepção do que
              qualquer efeito levanta.

              A segunda: os retratos que prestam são de **estúdio, verticais e
              de fundo claro**. Escurecer um retrato desses com véu joga fora
              exatamente o que ele tem de bom, e cortá-lo em faixa larga
              decepa a composição.

              Divididos, cada metade fica no formato que lhe serve: o retrato
              inteiro em pé, o texto em coluna estreita e legível.
            */}
            <Link
              href={areas[0].href}
              className="group grid h-full overflow-hidden rounded-3xl border hairline sm:grid-cols-[1.05fr_0.95fr]"
              style={{ background: "var(--bg-elevated)" }}
            >
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <h3 className="display-apple text-3xl sm:text-[2.4rem]">
                  {areas[0].title}
                </h3>
                <p className="mt-5 text-[0.98rem] leading-relaxed text-muted">
                  {areas[0].text}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                  Ver clínica médica e check-up
                </span>
              </div>
              {/*
                `foto-revela` no recipiente e `scale` no hover: a imagem se
                aproxima devagar quando o cursor entra, dentro de um recorte
                que não se mexe.
              */}
              <div className="foto-revela relative min-h-[18rem] sm:min-h-full">
                <Image
                  src="/images/dr-poltrona-pensativo.jpg"
                  alt="Dr. José Victor sentado em poltrona, em atitude reflexiva, de terno"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover object-top transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
                />
              </div>
            </Link>
          </Reveal>

          {areas.slice(1).map((area, i) => (
            <Reveal key={area.href} delay={90 + i * 90}>
              {/*
                Placa sólida: fundo elevado, sem vidro, sem ícone e sem
                inclinação no hover. É deliberadamente o oposto do cartão
                grande ao lado — se os três tivessem o mesmo acabamento, a
                assimetria do tamanho não bastaria para quebrar a monotonia.
              */}
              <Link
                href={area.href}
                className="group flex h-full flex-col justify-between rounded-3xl border hairline p-7 transition-colors duration-500 hover:border-[color-mix(in_oklab,var(--accent)_50%,transparent)]"
                style={{ background: "var(--bg-elevated)" }}
              >
                <div>
                  <h3 className="font-display text-2xl font-medium">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{area.text}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                  Ver {area.title.toLowerCase()}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- TECNOLOGIA (BENTO) ---------- */}
      <BentoTech />

      {/* ---------- COMO FUNCIONA ---------- */}
      <section className="mt-28 py-20" style={{ background: "var(--faixa)" }}>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="fixa-lateral">
            <SectionHeading
              title="Do primeiro contato ao retorno"
              lede="São quatro etapas. A primeira é uma mensagem no WhatsApp, respondida por gente do consultório."
            />
            <div className="mt-8 hidden lg:block">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Começar pelo WhatsApp
              </a>
            </div>
          </div>
          {/*
            Lista numerada de verdade, separada por fios. Eram quatro cartões
            de vidro com um algarismo gigante atrás de cada texto.
          */}
          <ol className="border-t hairline">
            {steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                className="grid grid-cols-[2.5rem_1fr] border-b hairline py-7 sm:grid-cols-[4rem_1fr]"
              >
                <span aria-hidden="true" className="font-display text-2xl text-[var(--accent)]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium">{step.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>


      {/* ---------- AUTORIDADE ---------- */}
      <section className="mx-auto mt-8 max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative order-2 mx-auto w-full max-w-sm lg:order-1">
            <div>
              {/*
                `foto-revela`: a imagem chega 8% maior e assenta conforme sobe
                na tela. Como o recorte não se move e quem cresce é a foto
                dentro dele, a leitura é de câmera se aproximando.
              */}
              <div className="foto-revela rounded-xl">
              <Parallax speed={0.16}>
              <Image
                src="/images/dr-jaleco-braco.jpg"
                alt="Dr. José Victor sorrindo, com o jaleco médico no braço"
                width={650}
                height={975}
                sizes="(max-width: 1024px) 90vw, 420px"
                className="scale-[1.12] object-cover"
              />
              </Parallax>
              </div>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              title="Formação e pesquisa"
              lede="Médico formado pela PUC Goiás com honraria Magna Cum Laude, autor de publicações científicas em dor, intervenção guiada por imagem e trauma, e revisor de periódico internacional da área da saúde."
            />
            <dl className="mt-10 grid grid-cols-2 gap-x-8 border-t hairline">
              {credentials.map((c, i) => (
                <Reveal key={c.label} delay={i * 80} className="flex flex-col border-b hairline py-5">
                  <dt className="order-2 mt-1 text-[0.95rem] leading-snug text-muted">
                    {c.label}
                  </dt>
                  <dd className="font-display font-mono-tech order-1 text-3xl font-medium text-[var(--accent)]">
                    <Counter value={c.value} />
                  </dd>
                </Reveal>
              ))}
            </dl>
            <Reveal delay={160} className="mt-8">
              <Link href="/sobre" className="btn-ghost text-sm">
                Ver trajetória completa e publicações
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- UNIDADE PRESENCIAL ---------- */}
      <section className="mx-auto mt-32 max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHeading
              title="O consultório, no Setor Sul"
              lede="Atendimento na Clínica Fisiogyn, na Rua 94, em Goiânia, com recepção climatizada e apoio diagnóstico no mesmo endereço."
            />
            <Reveal delay={160} className="mt-8 flex flex-wrap gap-4">
              <MagneticButton>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Agendar presencial
                </a>
              </MagneticButton>
              <Link href="/consultorio" className="btn-ghost">
                Ver fotos e localização
              </Link>
            </Reveal>
          </div>

          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            {[clinicPhotos[0], doctorPhotos[1], clinicPhotos[2], clinicPhotos[3]].map((p, i) => (
              <Link
                key={p.src}
                href="/consultorio"
                className={`glass group relative block overflow-hidden rounded-2xl ${
                  i === 0 ? "col-span-2" : ""
                }`}
              >
                <span className={`block overflow-hidden ${i === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes="(max-width: 1024px) 45vw, 300px"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- PROVA SOCIAL ---------- */}
      <GoogleReviews className="mt-28" />

      {/* ---------- ARTIGOS ---------- */}
      {articles.length > 0 && (
        <section className="mx-auto mt-32 max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              title="Do blog"
              lede="Textos para entender exames, sintomas e tratamentos antes ou depois da consulta."
            />
            <Reveal>
              <Link href="/blog" className="btn-ghost text-sm">
                Todos os artigos
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 90}>
                <Link
                  href={`/blog/${a.slug}`}
                  className="glass card-hover group flex h-full flex-col rounded-3xl p-7"
                >
                  <p className="text-[0.88rem] font-semibold text-[var(--accent)]">
                    {a.category}
                  </p>
                  <h3 className="font-display mt-4 text-lg font-semibold leading-snug tracking-tight">
                    {a.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {a.description}
                  </p>
                  <p className="mt-5 text-xs text-faint">
                    {new Date(a.date + "T12:00:00").toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}{" "}
                    · {a.readingMinutes} min de leitura
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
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
