export const site = {
  /**
   * Domínio registrado do consultório.
   *
   * A barra final é removida porque todo o resto do site monta endereços como
   * `${site.url}/caminho`. Uma barra sobrando na variável de ambiente geraria
   * `https://dominio.com.br//caminho` no sitemap, no robots.txt e no llms.txt —
   * apontando o Google para URLs que não existem.
   *
   * `||`, e não `??`: uma variável criada sem valor chega como texto vazio, e o
   * `??` só cobre a ausente. A exceção é o Analytics, mais abaixo, em que o
   * vazio desliga a medição.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://drjosevictor.com").replace(/\/+$/, ""),
  name: "Dr. José Victor Lisboa Cardoso Gomes",
  shortName: "Dr. José Victor",
  brand: "Dr.JV",
  crm: "CRM-GO 38508",
  tagline: "Medicina de precisão, do consultório à telemedicina",
  /**
   * A descrição que o Google mostra abaixo do título, na home.
   *
   * Sem o nome e o CRM no começo, de propósito. Eles ocupavam trinta e cinco
   * caracteres de uma frase que o Google corta em cerca de cento e cinquenta —
   * e são redundantes ali: o título do resultado já termina em "Dr. José
   * Victor", e o CRM aparece no rodapé de todas as páginas, que é onde a
   * exigência do CFM se cumpre. O espaço liberado foi para o bairro e para a
   * abrangência da telemedicina, que são o que a pessoa procura.
   *
   * Serve também ao `manifest`, ao `llms.txt` e ao Schema, onde nome e CRM já
   * são campos próprios.
   */
  description:
    "Clínica médica, check-up e medicina esportiva em Goiânia-GO. Atendimento presencial no Setor Sul e por telemedicina para todo o Brasil.",
  email: "jvlcg.work@gmail.com",
  /**
   * Chave PIX das doações do conteúdo gratuito.
   *
   * Não é segredo: chave PIX serve justamente para ser divulgada, e ela só
   * permite **enviar** dinheiro para a conta, nunca retirar.
   */
  pixChave: "jvlcg.work@gmail.com",
  /**
   * Nome que aparece no aplicativo de quem vai doar.
   *
   * O padrão do Banco Central corta em 25 caracteres, e o nome completo tem
   * mais que isso — abreviado aqui, e não deixado para o corte automático,
   * porque "JOSE VICTOR LISBOA CARDOS" na tela do banco de outra pessoa parece
   * erro do site.
   */
  pixNome: "Jose Victor L C Gomes",
  instagram: "https://instagram.com/dr.josevlcg",
  instagramHandle: "@dr.josevlcg",
  /** Avaliações reais no Google (link do perfil compartilhado pelo médico). */
  googleReviewsUrl: "https://share.google/D00DatArA69xbY1ho",
  /** Place ID do perfil do Dr. José Victor no Google (público, não é segredo). */
  googlePlaceId: "ChIJl84fCu3xXpMR_l6BFBpBuhc",
  /**
   * ID de medição do Google Analytics 4. Também é público — aparece no
   * código-fonte de qualquer site que use GA.
   */
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID ?? "G-5E4R1QLD2V",
  /**
   * ID do cliente OAuth, usado no botão "Continuar com Google" do cadastro.
   *
   * Também público, e por construção: ele viaja dentro do JavaScript que todo
   * visitante baixa, e o Google conta com isso — a proteção não está em
   * escondê-lo, e sim na lista de origens autorizadas do console, que só
   * aceita `drjosevictor.com`.
   *
   * O `client_secret` do mesmo cliente é outra história e **não existe neste
   * projeto**. Ele só serviria ao fluxo de acesso continuado à conta do
   * visitante, que o site não faz. Ver `lib/google-identidade.ts`.
   */
  googleClientId:
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
    "148201884967-0s8mrmv85h0cssrsum36d68mofp9asps.apps.googleusercontent.com",
  /**
   * WhatsApp em formato internacional (sem "+").
   *
   * **Número único, o da secretaria.** Antes havia dois — o pessoal do médico
   * para atendimento particular e o da secretaria para convênios. Todo contato
   * do site passa a cair na secretaria, particular ou convênio.
   *
   * O número pessoal saiu do repositório inteiro, e não só dos botões: um
   * telefone que aparece no código-fonte de um site público está publicado,
   * ainda que nenhuma página o exiba.
   */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "5562999961365",
  /**
   * WhatsApp dos cursos — o número pessoal do médico, e não o da secretaria.
   *
   * Ele havia saído do repositório inteiro quando todo o atendimento passou a
   * cair na secretaria, e volta aqui por um motivo específico: **curso não é
   * consulta**. Quem pergunta sobre uma videoaula, sobre pagamento ou sobre
   * acesso não tem assunto com a agenda do consultório, e mandar isso para a
   * secretária significaria ela repassar tudo — ou, pior, tratar interesse em
   * curso como pedido de consulta.
   *
   * A separação também mantém limpa a medição: contato de curso não é
   * conversão de agendamento, e misturar os dois inutilizaria o número que
   * mede o retorno dos anúncios.
   *
   * Este número aparece no código-fonte do site, como qualquer outro aqui. É
   * uma decisão consciente de publicá-lo, não um descuido.
   */
  whatsappCursos: process.env.NEXT_PUBLIC_WHATSAPP_CURSOS || "5562999758034",
  whatsappMessage:
    "Olá! Encontrei o site do Dr. José Victor e gostaria de agendar uma consulta particular.",
  whatsappMessagePlanos:
    "Olá! Gostaria de informações sobre atendimento por plano de saúde com o Dr. José Victor.",
  address: {
    clinic: "Clínica Fisiogyn",
    street: "Rua 94, nº 408, Setor Sul",
    streetShort: "Rua 94, 408",
    neighborhood: "Setor Sul",
    city: "Goiânia",
    state: "GO",
    stateName: "Goiás",
    zip: "74080-100",
    /** A linha da cidade, igual em todo lugar. Os espaços não quebram linha. */
    cityLine: "Goiânia\u00a0–\u00a0GO, CEP\u00a074080\u2011100",
    country: "BR",
    /** Link de rota para o ponto exato (confirmado via Google Places). */
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=-16.6829899,-49.2529214&destination_place_id=ChIJl84fCu3xXpMR_l6BFBpBuhc",
  },
  /** Coordenadas exatas do consultório (Google Places, confirmadas). */
  geo: { lat: -16.6829899, lng: -49.2529214 },
  /** Abrangência para SEO local + telemedicina nacional. */
  areaServed: ["Goiânia", "Aparecida de Goiânia", "Goiás", "Brasil"],
  /** Horários — placeholder editável (o usuário optou por não exibir publicamente). */
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
  ],
  sameAs: [
    "http://lattes.cnpq.br/5293466472803267",
    "https://orcid.org/0000-0003-2242-2469",
    "https://instagram.com/dr.josevlcg",
  ],
} as const;

/**
 * Para onde o contato vai, e com que mensagem.
 *
 * `particular` e `planos` caem no mesmo número — o da secretaria — e o que
 * muda entre eles é só o texto já preenchido, para ela saber de onde a pessoa
 * veio antes de responder.
 *
 * `cursos` é o único que vai para outro número. Ver `site.whatsappCursos`.
 */
type WhatsAppKind = "particular" | "planos" | "cursos";

/**
 * O endereço real do WhatsApp. Usado pela página `/agendar`, que é quem de
 * fato leva a pessoa para lá.
 */
export function whatsappDireto(
  kind: WhatsAppKind = "particular",
  message?: string
): string {
  const number = kind === "cursos" ? site.whatsappCursos : site.whatsapp;
  const text =
    message ??
    (kind === "planos" ? site.whatsappMessagePlanos : site.whatsappMessage);
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/**
 * O que os botões do site apontam: `/agendar`, que redireciona para o
 * WhatsApp.
 *
 * A volta extra existe por uma razão só, e ela é medição. Um link para
 * `wa.me` sai do site sem deixar rastro: não há como saber quantas pessoas
 * clicaram em "Agendar", de qual página vieram, nem se o anúncio que trouxe
 * a visita gerou contato. Sem uma URL própria, o Google Ads não tem o que
 * contar como conversão — e campanha sem conversão medida é dinheiro gasto
 * às cegas.
 *
 * O custo é um instante de carregamento antes de o WhatsApp abrir. A página
 * é estática e minúscula, e o redirecionamento dispara assim que ela monta.
 * Quem tiver JavaScript desligado vê um botão e segue no mesmo clique.
 */
export function whatsappLink(
  kind: WhatsAppKind = "particular",
  message?: string
): string {
  const busca = new URLSearchParams({ via: kind });
  if (message) busca.set("msg", message);
  return `/agendar?${busca.toString()}`;
}

export const navLinks = [
  { href: "/sobre", label: "Sobre" },
  { href: "/clinica-medica", label: "Clínica médica" },
  { href: "/medicina-esportiva", label: "Medicina esportiva" },
  { href: "/telemedicina", label: "Telemedicina" },
  { href: "/consultorio", label: "Consultório em Goiânia" },
  { href: "/cursos", label: "Cursos" },
  { href: "/blog", label: "Blog" },
  { href: "/artigos", label: "Artigos científicos" },
  { href: "/voluntariado", label: "Projetos voluntários" },
  { href: "/perguntas-frequentes", label: "Perguntas frequentes" },
  { href: "/contato", label: "Contato" },
] as const;

/** O que todo link compartilhado leva, além do título e da imagem da página. */
export const ogBase = { siteName: site.shortName, locale: "pt_BR" };
