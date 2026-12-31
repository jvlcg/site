import { normalizar } from "./busca-comum";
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

const EMERGENCIA = new RegExp(
  [
    "dor no peito|falta de ar|nao consigo respirar|infarto|desmai|convuls|sangrament|engasg",
    "\\bavc\\b|derrame|boca torta|fala enrolada|perd(i|eu) a (forca|fala)|lado do corpo",
    "suicid|me matar|(quero|vontade de|pensando em) morrer|(tirar|acabar com) (a )?minha vida",
    "nao (aguento|quero) mais viver|me machucar|overdose|envenen|tomei (muit|vari|tod)",
    "emergenc|socorro",
  ].join("|")
);

const REGRAS: { quando: RegExp; resposta: string }[] = [
  {
    quando: /\bprecos?\b|\bvalor(es)?\b|quanto custa|quanto e a consulta|honorario|pagamento|cartao|reembolso/,
    resposta: `A secretaria informa as condições pelo WhatsApp, antes de você confirmar a consulta. O atendimento é particular, com recibo para reembolso.\n[AGENDAR]`,
  },
  {
    quando: /convenio|plano de saude|unimed|ipasgo|\bamil\b|bradesco saude/,
    resposta: `A consulta com o Dr. José Victor é particular, com recibo para você pedir reembolso ao plano. Existe também atendimento por convênio, com agenda própria, organizado pela secretaria. Pergunte pelo mesmo WhatsApp.\n[AGENDAR]`,
  },
  {
    quando: /telemedicina|teleconsulta|online|por video|distancia|remot|outro estado|outra cidade|moro em/,
    resposta: `Sim, há consulta por vídeo para todo o Brasil. Receitas, pedidos de exame e atestados chegam com assinatura digital certificada.\n[AGENDAR]`,
  },
  {
    quando: /onde (fica|ele atende|atende|e o)|enderec|localiza|como chegar|\bmapa\b|estacionament|\bcidade\b/,
    resposta: `O consultório fica na ${site.address.clinic}, ${site.address.street}, ${site.address.cityLine}. A página do [consultório](/consultorio) tem fotos e mapa.`,
  },
  {
    quando: /urgencia|urgente|plantao|pronto.?atendimento/,
    resposta: `O consultório atende com hora marcada e não faz pronto atendimento. Se for urgente, procure o pronto-socorro mais próximo ou ligue **192 (SAMU)**.`,
  },
  {
    quando: /\blaudos?\b|relatorio|atestado/,
    resposta: `Atestados, laudos e relatórios só são emitidos depois de avaliação em consulta. A secretaria explica o que levar.\n[AGENDAR]`,
  },
  // Sem [AGENDAR]: botão de marcar embaixo desta resposta faria dela uma oferta.
  {
    quando: /canabi|cannabis|\bcbd\b|\bthc\b|endocanabinoid|maconha|cultivo|habeas/,
    resposta: `Ele é adepto dessa terapia quando há indicação clínica, dentro das normas da Anvisa e do CFM. Não é uma área separada de atendimento, e a indicação só se define em consulta.`,
  },
  {
    quando: /check.?up|preventiv|exames? de rotina|rastrea/,
    resposta: `O check-up começa pela consulta, que avalia os seus riscos. Os exames são pedidos a partir dela.\n[AGENDAR]`,
  },
  {
    quando: /emagrec|\bpeso\b|obesidad|gordura|\bdieta/,
    resposta: `O emagrecimento é acompanhado na clínica médica, com avaliação do metabolismo, do sono e dos hábitos. A conduta é definida em consulta, sem promessa de resultado.\n[AGENDAR]`,
  },
  {
    quando: /insoni|dormir|\bsono\b/,
    resposta: `Insônia é um motivo comum de consulta, e o primeiro passo é entender a causa. O [blog](/blog) tem textos sobre quando procurar um médico.\n[AGENDAR]`,
  },
  {
    quando: /\bdor(es)?\b|ansiedad|\btrein|\bles(ao|oes)\b|esport|academia|corrida/,
    resposta: `Cada caso tem uma origem, e é isso que a consulta investiga. Por aqui não dá para avaliar sintomas.\n[AGENDAR]`,
  },
  {
    quando: /formacao|formado|curriculo|\bcrm\b|quem e|especiali|experiencia/,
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
