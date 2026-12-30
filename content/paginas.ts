import { temAplicativos } from "./aplicativos";

/**
 * As páginas fixas do site, com o texto que as descreve.
 *
 * A lista morava dentro de `app/mapa-do-site/page.tsx`. Saiu de lá quando a
 * busca passou a precisar da mesma informação: escrita nos dois lugares, um
 * dia o mapa teria uma página que a busca não acha, ou o contrário — e nada
 * acusaria, porque as duas continuariam funcionando.
 *
 * Ficam de fora as páginas de conta e de fluxo (`/agendar`, `/minha-conta`,
 * `/cancelar-avisos`). Quem chega nelas vem por um botão, não procurando por
 * assunto; num mapa ou numa busca elas só afastariam o que a pessoa quer.
 */
export type PaginaFixa = {
  href: string;
  label: string;
  desc: string;
  grupo: string;
  /**
   * Como o paciente escreve, quando não escreve o nome da página.
   *
   * Ninguém busca "medicina esportiva e performance": busca "dor no joelho".
   * Ninguém busca "perguntas frequentes": busca "quanto custa". Sem estes
   * termos a busca só achava quem já sabia o nome do serviço — medido:
   * "ansiedade" devolvia zero resultado, numa página que trata de ansiedade.
   *
   * **Só entra o que a página realmente cobre.** Levar alguém a uma página
   * que não responde o que ele perguntou é pior do que não achar nada: some a
   * chance de ele tentar de outro jeito.
   */
  busca?: string;
};

const TODAS: PaginaFixa[] = [
  // Atendimento
  { grupo: "Atendimento", href: "/clinica-medica", label: "Clínica médica e check-up", desc: "Consulta, prevenção e acompanhamento ao longo dos anos.", busca: "emagrecimento diabetes colesterol pressão alta exames de sangue prevenção clínico geral médico geral ansiedade insônia dor crônica" },
  { grupo: "Atendimento", href: "/medicina-esportiva", label: "Medicina esportiva", desc: "Avaliação de dor, retorno ao esporte e saúde de quem treina.", busca: "performance lesão dor no joelho dor nas costas tendinite treino academia corrida atleta voltar a treinar" },
  { grupo: "Atendimento", href: "/telemedicina", label: "Telemedicina", desc: "Consulta por vídeo para todo o Brasil, com receita digital.", busca: "consulta online consulta por vídeo receita digital atendimento a distância outro estado" },

  // O consultório
  { grupo: "O consultório", href: "/consultorio", label: "Consultório em Goiânia", desc: "Fotos, endereço, mapa e como chegar.", busca: "endereço como chegar onde fica setor sul goiânia clínica fisiogyn mapa" },
  { grupo: "O consultório", href: "/sobre", label: "Sobre o médico", desc: "Formação, trajetória e publicações científicas.", busca: "formação currículo lattes crm especialidade experiência quem é o médico" },
  { grupo: "O consultório", href: "/contato", label: "Contato e agendamento", desc: "WhatsApp da secretaria, endereço e mapa.", busca: "whatsapp telefone agendar marcar consulta horário de atendimento falar com a secretária" },
  { grupo: "O consultório", href: "/perguntas-frequentes", label: "Perguntas frequentes", desc: "Consulta, valores, convênios, receitas e telemedicina.", busca: "quanto custa preço valor da consulta convênio plano de saúde reembolso primeira consulta retorno" },
  { grupo: "O consultório", href: "/cadastro", label: "Cadastro de pacientes", desc: "Deixe seus dados prontos para a consulta.", busca: "criar conta cadastrar-se área do paciente login" },
  { grupo: "O consultório", href: "/voluntariado", label: "Projetos voluntários", desc: "Trabalho comunitário já realizado e o que está em preparação." },

  // Conteúdo
  { grupo: "Conteúdo", href: "/blog", label: "Blog", desc: "Textos de educação em saúde para quem não é da área.", busca: "artigos textos educação em saúde ler" },
  { grupo: "Conteúdo", href: "/artigos", label: "Artigos científicos", desc: "O que foi publicado em periódicos e congressos." },
  { grupo: "Conteúdo", href: "/cursos", label: "Cursos", desc: "Reflexões em vídeo e leituras dos textos do Dr. José Victor. Gratuitas.", busca: "aulas vídeos curso online assistir" },
  { grupo: "Conteúdo", href: "/poemas", label: "Poemas", desc: "Escrita pessoal, com uma leitura de cada poema. Sem conteúdo médico." },
  { grupo: "Conteúdo", href: "/aplicativos", label: "Aplicativos", desc: "Aplicativos autorais e indicações para médicos e pacientes." },

  // Institucional
  { grupo: "Institucional", href: "/politica-de-privacidade", label: "Política de privacidade", desc: "O que o site faz com os seus dados.", busca: "lgpd dados pessoais cookies privacidade" },
  { grupo: "Institucional", href: "/termos-dos-cursos", label: "Termos de uso dos cursos", desc: "Acesso, reembolso em 7 dias e uso do conteúdo em vídeo." },
];

/** `/aplicativos` só entra quando houver algum publicado: hoje a página está vazia. */
export const PAGINAS_FIXAS = TODAS.filter((p) => p.href !== "/aplicativos" || temAplicativos());

/** Os grupos na ordem em que devem aparecer, com as páginas de cada um. */
export const GRUPOS_DE_PAGINAS = [
  "Atendimento",
  "O consultório",
  "Conteúdo",
  "Institucional",
].map((titulo) => ({
  titulo,
  links: PAGINAS_FIXAS.filter((p) => p.grupo === titulo),
}));
