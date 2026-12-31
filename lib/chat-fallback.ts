import { normalizar } from "./busca-comum";
import { FAQ_COMPLETO } from "./chat-faq";
import { site } from "./site-config";

/**
 * Assistente de reserva, usado quando não há chave de IA configurada ou quando
 * a API falha. Responde por palavras-chave, com as mesmas regras: nunca orienta
 * clinicamente e não promete resultado.
 *
 * As expressões são comparadas com o texto **sem acento e em minúsculas**, e a
 * primeira que casar responde. Por isso os assuntos específicos vêm antes:
 * "quanto custa a consulta?" contém "consulta", e com o agendamento na frente a
 * pessoa que perguntava o preço recebia o convite para marcar.
 */

/**
 * O que manda para o pronto-socorro, antes de qualquer outra resposta.
 *
 * Quem está passando mal não escreve a frase do manual. A lista já reconheceu
 * só "dor no peito", e "dor muito forte no peito" recebia o convite para marcar
 * consulta. As exceções tiram o engano mais comum de cada expressão ("peito do
 * pé", "não consigo falar com a secretaria"). Na dúvida, o alerta fica: um 192
 * a mais não faz mal a ninguém.
 */
const PEITO = "(?<!(treino de|treinar|malhar|dia de) )\\bpeito\\b(?! do pe)";
const EMERGENCIA = new RegExp(
  [
    // coração e respiração
    `(dor|doi|doendo|doeu|apert|pressao|queima|pontada|peso|fisgada)[^.!?]{0,30}${PEITO}`,
    `${PEITO}[^.!?]{0,20}(doi|doendo|apertad|apertando|queimando|pesad)`,
    "infart|enfart|ataque cardiaco|parada cardiaca",
    "braco esquerdo[^.!?]{0,20}(dor|doi|doendo|dormen|formig)",
    "(dor|doi|doendo|dormen|formig)[^.!?]{0,25}braco esquerdo",
    "falta de (ar|folego)|sem (folego|ar\\b(?! condicionado))|sufoc|dificuldade (de|para|pra|em) respirar",
    "(nao|mal) (consigo|consegue|(estou|esta|to|ta) conseguindo) respirar",
    // cérebro
    "\\bavc\\b|derrame(?! (no joelho|articular|no olho|ocular))|(boca|rosto) tort",
    "(fala|voz|falando)[^.!?]{0,15}(enrolad|embolad|arrastad)|nao (consigo|consegue) falar(?! (com|no|pelo|por)\\b)",
    "(confus[oa]|visao|enxerg)[^.!?]{0,25}(de repente|do nada|subit)",
    "perd(i|eu|endo) (a |o |os )?(forca(?! de vontade)|fala|visao|movimento)",
    "(dormen|formig|fraqueza|frac[oa]|paralis|sem forca|nao sinto|nao mex[eo])[^.!?]{0,40}(lado do corpo|metade do corpo|rosto|boca|de repente|do nada|subit)",
    "(de repente|do nada|subit|rosto|boca|(lado|metade) do corpo)[^.!?]{0,30}(dormen|formig|fraqueza|paralis|sem forca)",
    "pior dor de cabeca|dor de cabeca[^.!?]{0,25}(subit|de repente|do nada|insuportavel|explos)",
    // consciência, sangue, engasgo, veneno, trauma
    "desmai|desacordad|inconscien|convuls|passando (muito )?mal|nao (acorda|reage)\\b(?! (bem|cedo|descansad|dispost))",
    "sangrament|sangrando|sangra (muito|sem parar)|perd(i|eu|endo) (muito )?sangue|(vomit|toss|cuspi|escarr)[^.!?]{0,15}sangue",
    "engasg|afog(ou|ad)|overdose|envenen|veneno|intoxica|anafila|(garganta|lingua)[^.!?]{0,15}(fechando|inchando)",
    "(?<!\\bja )tomei ((muit|vari|tod)[^.!?]{0,25}(remedi|comprimid|medicament|capsul|calmant|gota)|[^.!?]{0,15}(cartela|caixa) (inteira|toda))",
    "febre[^.!?]{0,15}(alta|\\b4[01]\\b)|bat(i|eu) (com )?a cabeca|atropel",
    "picad[ao][^.!?]{0,15}(cobra|escorpi|aranha)|(cobra|escorpi|aranha)[^.!?]{0,15}(picou|mordeu)",
    // risco de se ferir
    "suicid|me mat(ar|o)\\b|(quero|queria|vontade de|pensando em|penso em|pensei em|melhor) (morrer|sumir|desaparecer)",
    "(quero|queria|vontade de|pensando em|penso em|pensei em) me (machucar|cortar|ferir)",
    "(tirar|acabar com|dar fim (a|na)) (a )?(minha|propria) (propria )?vida",
    "(nao (aguento|quero|consigo)( mais)?|cansad[oa] de|sem vontade de|sentido em) (viver|existir)",
    "vou morrer|(estou|to) morrendo(?! de (sono|fome|vontade|curiosidade|saudade|calor|frio|rir|medo))",
    "emergenc|socorro|\\bsamu\\b",
  ].join("|")
);

/**
 * O texto da página de dúvidas, para a mesma pergunta não ter duas respostas.
 * Se a pergunta mudar de nome lá, o build para aqui.
 */
function doFaq(q: string): string {
  const entrada = FAQ_COMPLETO.find((f) => f.q === q);
  if (!entrada) throw new Error(`lib/chat-fallback.ts: "${q}" não está em lib/chat-faq.ts`);
  return entrada.a + (entrada.cta ? "\n[AGENDAR]" : "");
}

const REGRAS: { quando: RegExp; resposta: string }[] = [
  {
    quando:
      /\bprecos?\b|\bvalor(es)?\b(?! (norma|idea|de refer))|quanto custa|quanto (e|sai|fica) a consulta|honorario|pagamento|parcel|\bpix\b|cartao (de )?(credito|debito)|(aceita|passa|no) cartao/,
    resposta: `A secretaria informa as condições pelo WhatsApp, antes de você confirmar a consulta. O atendimento é particular, com recibo para reembolso.\n[AGENDAR]`,
  },
  {
    quando: /convenio|plano de saude|unimed|ipasgo|\bamil\b|bradesco saude/,
    resposta: `A consulta com o Dr. José Victor é particular, com recibo para você pedir reembolso ao plano. Existe também atendimento por convênio, com agenda própria, organizado pela secretaria. Pergunte pelo mesmo WhatsApp.\n[AGENDAR]`,
  },
  {
    quando: /acompanhant|(levar|ir com) (a |o )?(minha|meu) (mae|pai|mulher|espos|marido|filh|irma|namorad)/,
    resposta: doFaq("Posso levar um acompanhante?"),
  },
  { quando: /\blev(ar|o)\b/, resposta: doFaq("O que devo levar na primeira consulta?") },
  { quando: /recibo|nota fiscal|imposto de renda|reembols/, resposta: doFaq("Emitem recibo?") },
  {
    quando: /cancel(ar|o|amento)|desmarc|remarc|(mudar|trocar|adiar) (o |a |de )?(dia|data|horario|consulta)/,
    resposta: doFaq("Posso remarcar ou cancelar a consulta?"),
  },
  {
    quando:
      /\blaudos?\b|relatorio|atestado|(renov|repet)[^.!?]{0,20}receita|receita[^.!?]{0,20}sem (passar|consulta)/,
    resposta: `Receitas, atestados, laudos e relatórios só são emitidos depois de avaliação em consulta. A secretaria explica o que levar.\n[AGENDAR]`,
  },
  // Sem [AGENDAR]: botão de marcar embaixo desta resposta faria dela uma oferta.
  {
    quando: /canabi|cannabis|\bcbd\b|\bthc\b|endocanabinoid|maconha|cultivo|habeas/,
    resposta: `Ele é adepto dessa terapia quando há indicação clínica, dentro das normas da Anvisa e do CFM. Não é uma área separada de atendimento, e a indicação só se define em consulta.`,
  },
  { quando: /\breceitas?\b|farmacia/, resposta: doFaq("A receita da teleconsulta vale na farmácia?") },
  { quando: /encaminhament/, resposta: doFaq("Preciso de encaminhamento para consultar?") },
  {
    quando: /cadeira de rodas|cadeirante|acessibilidade|acessivel|elevador|\brampa\b/,
    resposta: doFaq("O local é acessível para quem usa cadeira de rodas?"),
  },
  { quando: /estacion|parar o carro/, resposta: doFaq("Tem estacionamento no local?") },
  { quando: /aplicativo|\bapp\b|instalar/, resposta: doFaq("Preciso instalar algum aplicativo?") },
  { quando: /sigilo|gravad[ao]|confidencia/, resposta: doFaq("A consulta online é sigilosa?") },
  {
    quando: /telemedicina|teleconsulta|online|por video|distancia|remot|outro estado|outra cidade|moro em/,
    resposta: `Sim, há consulta por vídeo para todo o Brasil. Receitas, pedidos de exame e atestados chegam com assinatura digital certificada.\n[AGENDAR]`,
  },
  {
    quando: /onde (fica|ele atende|atende|e o)|enderec|localiza|como chegar|\bmapa\b|\bcidade\b/,
    resposta: `O consultório fica na ${site.address.clinic}, ${site.address.street}, ${site.address.cityLine}. A página do [consultório](/consultorio) tem fotos e mapa.`,
  },
  {
    quando: /urgencia|urgente|plantao|pronto.?atendimento/,
    resposta: `O consultório atende com hora marcada e não faz pronto atendimento. Se for urgente, procure o pronto-socorro mais próximo ou ligue **192 (SAMU)**.`,
  },
  {
    quando: /(parar|suspender|interromper|deixar)( de tomar)? (o |os |a |as )?(meu |meus |minha |minhas )?(remedi|medica)/,
    resposta: doFaq("Preciso parar meus medicamentos antes da consulta?"),
  },
  { quando: /especiali(sta|dade)|\brqe\b/, resposta: doFaq("O Dr. José Victor é especialista?") },
  {
    quando: /avaliacoes|depoiment|opiniao (de|dos) pacient/,
    resposta: doFaq("Onde vejo as avaliações de outros pacientes?"),
  },
  {
    quando: /\bretorno\b(?! (ao|a|as|aos) (esport|trein|ativ|exerc|corrida))/,
    resposta: doFaq("Como funciona o retorno?"),
  },
  { quando: /quanto tempo (dura|demora)|consulta dura|duracao/, resposta: doFaq("Qual a duração da consulta?") },
  {
    quando: /(quais|que) (doenca|condic|problema)|o que (ele |voces |o doutor )?(trata|atende)/,
    resposta: doFaq("Quais condições são atendidas?"),
  },
  {
    quando: /check.?up|preventiv|exames? de rotina|rastrea/,
    resposta: `O check-up começa pela consulta, que avalia os seus riscos. Os exames são pedidos a partir dela.\n[AGENDAR]`,
  },
  {
    quando: /emagrec|(perder|ganhar|meu|excesso de|acima do) peso|sobrepeso|obesidad|gordura|\bdieta/,
    resposta: `O emagrecimento é acompanhado na clínica médica, com avaliação do metabolismo, do sono e dos hábitos. A conduta é definida em consulta, sem promessa de resultado.\n[AGENDAR]`,
  },
  {
    quando: /insoni|dormir|\bsono\b/,
    resposta: `Insônia é um motivo comum de consulta, e o primeiro passo é entender a causa. O [blog](/blog) tem textos sobre quando procurar um médico.\n[AGENDAR]`,
  },
  {
    quando:
      /\bdor(es)?\b|\bdoi\b|\bdoendo\b|ansiedad|panico|depress|cansac|fadiga|tontur|enxaqueca|pressao (alta|baixa)|hipertens|diabet|glicose|colesterol|tireoid|anemia|sintoma|nao melhor|\btrein|\bles(ao|oes)\b|esport|academia|corrida/,
    resposta: `Cada caso tem uma origem, e é isso que a consulta investiga. Por aqui não dá para avaliar sintomas. Se for forte ou tiver começado de repente, procure o pronto-socorro ou ligue **192 (SAMU)**.\n[AGENDAR]`,
  },
  {
    quando: /formacao|formado|curriculo|\bcrm\b|quem e|experiencia/,
    resposta: `${site.name}, ${site.crm}, é médico formado pela PUC Goiás. Atua em clínica médica, medicina esportiva e telemedicina. A trajetória está em [Sobre](/sobre).`,
  },
  {
    quando: /crianc|\bfilh|\bbebe|pediatr|\bidade\b|adolescent/,
    resposta: `O atendimento é a partir dos 14 anos, de adolescentes a idosos. Para crianças menores, o indicado é procurar um pediatra.`,
  },
  {
    quando: /agendar|marcar|consulta|horario|agenda|atendimento|\bvagas?\b|whatsapp|secretaria/,
    resposta: `O agendamento é feito pelo WhatsApp do consultório. A secretaria responde com os horários e você escolhe o melhor para você.\n[AGENDAR]`,
  },
  {
    quando: /obrigad|valeu|entendi|perfeito|otimo/,
    resposta: `De nada. Se surgir outra dúvida, é só escrever.`,
  },
  {
    quando: /^(oi|ola|bom dia|boa tarde|boa noite|e ai)\b/,
    resposta: `Oi! Posso ajudar com dúvidas sobre agendamento, o consultório em ${site.address.city}, telemedicina e o que é atendido na consulta. O que você quer saber?`,
  },
];

export function fallbackAnswer(texto: string): string {
  const pergunta = normalizar(texto ?? "").trim();

  if (EMERGENCIA.test(pergunta)) {
    return `Se é uma urgência, procure o pronto-socorro mais próximo ou ligue **192 (SAMU)** agora. Para apoio emocional, o **CVV atende no 188**, 24 horas, de graça.`;
  }

  for (const regra of REGRAS) {
    if (regra.quando.test(pergunta)) return regra.resposta;
  }

  return `Não tenho essa resposta aqui. Posso ajudar com agendamento, o consultório em ${site.address.city}, telemedicina e o que é atendido na consulta. Se preferir, pergunte à secretaria pelo WhatsApp.\n[AGENDAR]`;
}
