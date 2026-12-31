import { site } from "./site-config";

/**
 * As perguntas da página /perguntas-frequentes e do assistente virtual.
 *
 * No assistente, são respondidas na hora, sem chamar a IA: instantâneas,
 * gratuitas e com texto controlado, o que importa para as normas do CFM.
 *
 * Nas respostas valem `**negrito**`, `[texto](/pagina)` para página do site,
 * uma linha em branco entre parágrafos e "•" no começo de item de lista.
 */

export type FaqEntry = {
  /** Texto do botão (curto). */
  q: string;
  /** Pergunta completa, quando a do botão é abreviada. */
  full?: string;
  a: string;
  /**
   * Mostra o convite para agendar abaixo da resposta. Só onde a pergunta já é
   * sobre marcar: em toda resposta, vira insistência.
   */
  cta?: boolean;
  categoria: "Agendamento" | "Consultório" | "Telemedicina" | "Tratamentos" | "Sobre";
  /** Aparece só na página, não no assistente. */
  soPagina?: boolean;
};

/** Na ordem em que aparecem dentro de cada assunto. */
export const FAQ_COMPLETO: FaqEntry[] = [
  // ---------------- Agendamento ----------------
  {
    categoria: "Agendamento",
    q: "Como agendar uma consulta?",
    a: `O agendamento é feito pelo WhatsApp do consultório. Você escreve, a secretaria responde com os horários e você escolhe o melhor para você.

Na primeira mensagem, vale dizer se prefere consulta **presencial em ${site.address.city} ou por vídeo** e o motivo, em poucas palavras. As condições de atendimento são informadas antes de você confirmar.`,
    cta: true,
  },
  {
    categoria: "Agendamento",
    q: "Quanto custa a consulta?",
    a: `O site não publica valores. A secretaria informa as condições pelo WhatsApp, **antes de você confirmar a consulta**.

O atendimento é particular, com recibo para você pedir reembolso conforme as regras do seu plano.`,
    cta: true,
  },
  {
    categoria: "Agendamento",
    q: "Atende por convênio?",
    full: "Atende por plano de saúde?",
    a: `A consulta com o Dr. José Victor é **particular**, com recibo para você pedir reembolso ao plano.

Existe também atendimento por convênio, com agenda própria, organizado pela secretaria. Pergunte pelo mesmo WhatsApp.`,
    cta: true,
  },
  {
    categoria: "Agendamento",
    q: "Preciso de encaminhamento para consultar?",
    soPagina: true,
    a: `Não. Você agenda diretamente, sem encaminhamento nem autorização prévia.`,
  },
  {
    categoria: "Agendamento",
    q: "O que devo levar na primeira consulta?",
    a: `Leve o que você tiver:

• **Exames** de laboratório e de imagem, mesmo os antigos
• **Lista de medicações** e suplementos, com as doses
• **Relatórios ou receitas** de outros profissionais
• Um **resumo do que você sente**, desde quando e o que já tentou

Nada disso é obrigatório. Sem nenhum documento, a consulta acontece normalmente.`,
  },
  {
    categoria: "Agendamento",
    q: "Qual a duração da consulta?",
    a: `A primeira consulta costuma ser mais longa, porque inclui o histórico completo, a revisão dos exames, hábitos, sono, atividade física e medicações em uso.

O horário é combinado no agendamento.`,
  },
  {
    categoria: "Agendamento",
    q: "Como funciona o retorno?",
    a: `O retorno é marcado conforme a necessidade do seu caso, para ver os exames, medir a resposta ao tratamento e ajustar o que for preciso.

O agendamento é pelo mesmo WhatsApp.`,
  },
  {
    categoria: "Agendamento",
    q: "Posso remarcar ou cancelar a consulta?",
    a: `Sim. Avise pelo WhatsApp com a maior antecedência possível, e a consulta é remarcada. O aviso antecipado permite oferecer o horário a outra pessoa.`,
  },
  {
    categoria: "Agendamento",
    q: "Quem responde ao WhatsApp?",
    soPagina: true,
    a: `A secretaria do consultório, tanto para consulta particular quanto para convênio.

Avaliação clínica não é feita por mensagem: a orientação sobre o seu caso acontece na consulta.`,
  },
  {
    categoria: "Agendamento",
    q: "Emitem recibo?",
    soPagina: true,
    a: `Sim, com os dados necessários para você pedir reembolso ao plano de saúde ou lançar na declaração de imposto de renda.

As regras e o percentual do reembolso são do seu plano. Vale conferir com a operadora antes.`,
  },
  {
    categoria: "Agendamento",
    q: "Atendem em caráter de urgência?",
    a: `Não. O consultório trabalha com hora marcada e **não é um serviço de urgência**.

Com sintomas graves ou que começaram de repente, como dor no peito, falta de ar, perda de força ou de fala, desmaio, sangramento importante ou febre alta com prostração, procure um pronto-socorro ou ligue **192 (SAMU)**.

Para apoio emocional em uma crise, o **CVV atende no 188**, 24 horas, de graça.`,
  },

  // ---------------- Consultório ----------------
  {
    categoria: "Consultório",
    q: "Onde fica o consultório?",
    a: `Na **${site.address.clinic}**, ${site.address.street}, ${site.address.cityLine}.

O Setor Sul fica na região central, com acesso pela Praça Cívica, pelo Setor Oeste e pela Avenida 85.

As fotos e o mapa estão na página do [consultório](/consultorio).`,
  },
  {
    categoria: "Consultório",
    q: "Como é a estrutura da clínica?",
    a: `A sala de espera e os consultórios têm ar-condicionado, e há sala de raio X no mesmo endereço.

A página do [consultório](/consultorio) mostra fotos de cada ambiente.`,
  },
  {
    categoria: "Consultório",
    q: "Tem estacionamento no local?",
    a: `Há vagas na rua e estacionamentos nas proximidades. O movimento é grande em horário comercial, então vale chegar alguns minutos antes.`,
  },
  {
    categoria: "Consultório",
    q: "O local é acessível para quem usa cadeira de rodas?",
    soPagina: true,
    a: `A clínica fica em um edifício com acesso por elevador. Se você precisa de algum apoio para se locomover, avise no agendamento, e a recepção se organiza para receber você.`,
  },
  {
    categoria: "Consultório",
    q: "Atende crianças?",
    a: `O atendimento é a partir dos **14 anos**, de adolescentes a idosos. Para crianças menores, o indicado é procurar um pediatra.`,
  },
  {
    categoria: "Consultório",
    q: "Posso levar um acompanhante?",
    soPagina: true,
    a: `Sim. Ajuda bastante quando o histórico é longo, há muitos medicamentos em uso ou o paciente é idoso.

Para adolescentes a partir de 14 anos, a presença de um responsável é recomendada.`,
  },

  // ---------------- Telemedicina ----------------
  {
    categoria: "Telemedicina",
    q: "Como funciona a telemedicina?",
    a: `**1.** Você agenda pelo WhatsApp e escolhe o horário.
**2.** Antes da consulta, recebe o link da videochamada. Basta um celular ou computador com câmera e internet estável.
**3.** A consulta acontece por vídeo, com conversa detalhada, análise dos exames e plano explicado.
**4.** Receitas, pedidos de exame e atestados chegam com **assinatura digital certificada**, válidos em todo o Brasil.

A teleconsulta é regulamentada pelo Conselho Federal de Medicina e segue os mesmos deveres da consulta presencial, inclusive o sigilo.`,
  },
  {
    categoria: "Telemedicina",
    q: "Telemedicina serve para o meu caso?",
    a: `Funciona bem para acompanhar condições crônicas já em tratamento, rever exames, ajustar medicação, tratar de sono, ansiedade e hábitos, e para boa parte dos retornos.

Quando o exame físico é indispensável, a consulta precisa ser presencial. Na dúvida, diga o motivo da consulta no agendamento.`,
  },
  {
    categoria: "Telemedicina",
    q: "Moro em outro estado, posso ser atendido?",
    a: `Sim. A teleconsulta vale em **todo o território nacional**, e a receita digital é aceita em farmácias de todo o país.

Se o seu caso exigir exame físico, você é orientado a buscar avaliação presencial.`,
    cta: true,
  },
  {
    categoria: "Telemedicina",
    q: "A receita da teleconsulta vale na farmácia?",
    a: `Sim. As receitas têm **assinatura digital certificada, no padrão ICP\u2011Brasil**, com a mesma validade da receita em papel assinada à mão.

A farmácia confere o documento pelo código de verificação que vem no arquivo. Você pode mostrar no celular ou impresso.`,
  },
  {
    categoria: "Telemedicina",
    q: "Preciso instalar algum aplicativo?",
    a: `Não. A consulta acontece por um link que abre no navegador do celular ou do computador.

Você precisa de câmera, microfone, internet estável e um lugar reservado. Se a conexão cair, o atendimento é retomado.`,
  },
  {
    categoria: "Telemedicina",
    q: "A consulta online é sigilosa?",
    soPagina: true,
    a: `Sim. O sigilo médico vale na teleconsulta como na consulta presencial. As consultas **não são gravadas**, e o prontuário segue as mesmas regras de guarda.`,
  },

  // ---------------- Tratamentos ----------------
  {
    categoria: "Tratamentos",
    q: "Quais condições são atendidas?",
    a: `O atendimento é de **clínica médica**, a partir dos 14 anos. Entre os motivos mais comuns de consulta estão:

• **Check-up e prevenção**, com exames escolhidos conforme o risco de cada pessoa
• **Condições crônicas**, como hipertensão, diabetes e alterações metabólicas
• **Dor crônica** e dor relacionada ao treino
• **Insônia** e outros distúrbios do sono
• **Ansiedade**
• **Emagrecimento** com acompanhamento médico
• **Medicina esportiva**, para treinar com segurança e voltar depois de uma lesão`,
  },
  {
    categoria: "Tratamentos",
    q: "Faz acompanhamento de emagrecimento?",
    a: `Sim, dentro da clínica médica. A consulta avalia o que pode estar por trás do ganho de peso: tireoide, resistência à insulina, sono, medicações, alimentação e atividade física.

**Não há fórmula pronta nem promessa de perda de peso em prazo determinado.**`,
  },
  {
    categoria: "Tratamentos",
    q: "Vou precisar tomar remédio para sempre?",
    a: `Nem sempre. Algumas condições exigem tratamento contínuo. Outras melhoram com mudanças de hábito, sono, alimentação e atividade física, e a medicação pode ser reduzida ou suspensa.

Essa decisão é tomada na reavaliação. Parar um remédio por conta própria pode ser perigoso.`,
  },
  {
    categoria: "Tratamentos",
    q: "Quanto tempo leva para ver resultado?",
    soPagina: true,
    a: `Depende da condição, do ponto de partida e da resposta de cada pessoa. Por isso **nenhum prazo é prometido**.

As metas são combinadas no início e revistas nos retornos, e a conduta muda quando o resultado não vem.`,
  },
  {
    categoria: "Tratamentos",
    q: "Preciso parar meus medicamentos antes da consulta?",
    soPagina: true,
    a: `**Não.** Não interrompa nenhuma medicação por conta própria: algumas suspensões repentinas trazem risco.

Leve a lista do que você usa, com doses, suplementos e fitoterápicos. Qualquer ajuste é decidido na consulta.`,
  },
  {
    categoria: "Tratamentos",
    q: "Posso continuar com meu outro médico?",
    soPagina: true,
    a: `Sim. O acompanhamento aqui não substitui o cardiologista, o endocrinologista, o psiquiatra, o fisioterapeuta ou outro profissional que já cuide de você.

Quando ajuda, é possível emitir um relatório para eles.`,
  },
  /*
    Uma entrada sobre cannabis medicinal, no fim do assunto e só na página.

    Já foram cinco, uma delas sobre laudo para cultivo. Todas honestas, mas a
    lista inteira vai para o JSON-LD: cinco perguntas sobre o tema ali é
    destaque, que é o que o médico pediu para tirar (dez/2026).

    Esta ficou porque é a pergunta que o paciente faz, e a resposta serve ao
    propósito oposto do anúncio: diz que não é área separada, que não há
    promessa de cura e que indicação só se define em consulta. Sem `cta`:
    botão de agendar embaixo desta resposta faria dela uma oferta.
  */
  {
    categoria: "Tratamentos",
    q: "O Dr. José Victor trabalha com cannabis medicinal?",
    soPagina: true,
    a: `Ele é adepto dessa terapia quando há indicação clínica, dentro das normas da Anvisa e do CFM. Não é uma área separada de atendimento: a avaliação acontece na consulta de clínica médica, junto com o resto do seu quadro.

Não há promessa de cura. A evidência varia muito de uma condição para outra, e a indicação só se define em consulta.`,
  },

  // ---------------- Sobre ----------------
  {
    categoria: "Sobre",
    q: "Quem é o Dr. José Victor?",
    a: `${site.name}, **${site.crm}**, é médico formado pela PUC Goiás, com distinção Magna Cum Laude.

Tem 6 artigos publicados em periódicos sobre dor, anestesia e intervenção guiada por imagem, além de um livro organizado, um capítulo e trabalhos em congressos. É revisor do periódico Clinics e tem certificação ACLS (suporte avançado de vida).

A trajetória está em [Sobre](/sobre), e as publicações, em [Artigos científicos](/artigos).`,
  },
  {
    categoria: "Sobre",
    q: "O Dr. José Victor é especialista?",
    soPagina: true,
    a: `As áreas citadas no site são **campos de atuação clínica**, e não títulos de especialista. O título depende do Registro de Qualificação de Especialista (RQE), feito à parte no Conselho de Medicina.

Ele é médico inscrito no ${site.crm}, formado pela PUC Goiás.`,
  },
  {
    categoria: "Sobre",
    q: "Como confiro o registro no CRM?",
    a: `O Conselho Federal de Medicina tem uma consulta pública e gratuita em **portal.cfm.org.br**, que mostra a situação de qualquer médico pelo nome ou pelo número. O registro dele é **${site.crm}**.

As publicações podem ser conferidas no Currículo Lattes e no ORCID, com links no rodapé do site.`,
  },
  {
    categoria: "Sobre",
    q: "Onde vejo as avaliações de outros pacientes?",
    soPagina: true,
    a: `No perfil do consultório no Google, fora deste site. Elas são escritas por pacientes e não passam por edição do consultório. O link está na página inicial e na de [Contato](/contato).

O site não publica nota nem depoimento de paciente.`,
  },
  {
    categoria: "Sobre",
    q: "O site dá diagnóstico ou orientação médica?",
    a: `Não. O conteúdo daqui, incluindo o blog e o assistente virtual, é **educativo** e não substitui consulta.

Diagnóstico depende de história clínica, exame físico e leitura dos exames no contexto de cada pessoa.`,
  },
];

/** As do assistente. As longas demais para o balão ficam só na página. */
export const FAQ_CHAT: FaqEntry[] = FAQ_COMPLETO.filter((f) => !f.soPagina);

export const CATEGORIAS = [
  "Agendamento",
  "Consultório",
  "Telemedicina",
  "Tratamentos",
  "Sobre",
] as const;

export type Pedaco = { texto: string; negrito?: boolean; href?: string };

/** Separa uma linha em texto comum, `**negrito**` e `[link](/pagina)`. */
export function pedacos(linha: string): Pedaco[] {
  return linha
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)]*\))/g)
    .filter(Boolean)
    .map((p) => {
      if (p.startsWith("**")) return { texto: p.slice(2, -2), negrito: true };
      const link = p.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
      return link ? { texto: link[1], href: link[2] } : { texto: p };
    });
}

/** Recuo de item de lista ("•" ou "**1.**"): o texto não volta por baixo do marcador. */
export function recuoDaLinha(linha: string): string {
  if (linha.startsWith("•")) return "pl-[0.8em] -indent-[0.8em]";
  return /^\*\*\d\.\*\*/.test(linha) ? "pl-[1.2em] -indent-[1.2em]" : "";
}

/** Texto limpo (sem marcação), para o Schema FAQPage e o llms.txt. */
export function plain(a: string) {
  return pedacos(a)
    .map((p) => p.texto)
    .join("")
    .replace(/\n+/g, " ")
    .replace(/•/g, "·")
    .trim();
}

/** FAQ para o Schema FAQPage. Só na página que mostra as perguntas. */
export function faqForSchema(entries: FaqEntry[] = FAQ_COMPLETO) {
  return entries.map((f) => ({
    question: f.full ?? f.q,
    answer: plain(f.a),
  }));
}
