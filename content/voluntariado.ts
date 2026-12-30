/**
 * Trabalho voluntário e projetos comunitários.
 *
 * Fica em arquivo de dados, e não escrito dentro da página, porque esta é a
 * lista que mais vai crescer no site: cada ação nova é um bloco a acrescentar
 * aqui, sem mexer em layout nenhum.
 *
 * COMO ACRESCENTAR
 *
 * Copie um bloco, cole na lista que corresponde (`REALIZADOS` para o que já
 * aconteceu, do mais novo para o mais antigo; `PLANEJADOS` para o que ainda
 * vai começar) e troque o conteúdo. A ordem do arquivo é a ordem da página.
 *
 * Aqui entra trabalho voluntário. O internato médico, que já esteve nesta
 * lista, é parte da graduação e fica na trajetória da página Sobre.
 *
 * Quando um projeto planejado sair do papel, mova o bloco de `PLANEJADOS` para
 * `REALIZADOS` e acrescente o `periodo`.
 */

export type Acao = {
  /** Identificador na URL: /voluntariado#<slug> */
  slug: string;
  titulo: string;
  /** Quando aconteceu. Só nos realizados. */
  periodo?: string;
  /** Onde. Instituição, bairro, cidade. */
  local?: string;
  /** O que foi feito, em uma ou duas frases. Sem adjetivo, sem número inventado. */
  texto: string;
};

/**
 * O que já aconteceu.
 *
 * Regra ao escrever qualquer item aqui: descrever a atividade, não elogiar
 * quem a fez. A publicidade médica brasileira (Res. CFM 2.336/2023) proíbe
 * autopromoção, e trabalho voluntário narrado como feito heroico é exatamente
 * o que ela tem em vista. O que a norma permite — e o que interessa a quem lê —
 * é o registro do que foi feito.
 */
export const REALIZADOS: Acao[] = [
  {
    slug: "liga-trauma",
    titulo: "Liga Acadêmica de Cirurgia do Trauma",
    periodo: "2022 a 2024",
    local: "PUC Goiás",
    texto:
      "Direção acadêmica da liga, com organização de eventos de formação e de ações abertas à comunidade.",
  },
  {
    slug: "extensao-puc",
    titulo: "Projeto comunitário de extensão universitária",
    periodo: "2023",
    local: "PUC Goiás",
    texto:
      "Projeto de extensão voltado à comunidade, 2º lugar no I Fórum de Extensão do curso de Medicina.",
  },
  {
    slug: "vacinacao-covid",
    titulo: "Campanha de vacinação contra a COVID-19",
    periodo: "2021",
    local: "Goiânia (GO)",
    texto:
      "Atuação voluntária nos postos de imunização, no período em que a vacinação em massa precisava de mais gente do que a rede tinha.",
  },
];

/**
 * O que ainda vai começar.
 *
 * Esta lista existe para ser honesta sobre o que é intenção: ela tem título
 * próprio, "Em planejamento", e nada nela é apresentado como já acontecendo.
 * Anunciar como existente um projeto que ainda não começou seria propaganda,
 * não informação.
 */
export const PLANEJADOS: Acao[] = [
  {
    slug: "orientacao-dor-cronica",
    titulo: "Rodas de orientação sobre dor crônica",
    texto:
      "Encontros abertos e gratuitos sobre o que é dor crônica, o que a piora e quando procurar ajuda, para quem convive com ela há anos sem ter recebido explicação.",
  },
  {
    slug: "conteudo-educativo-gratuito",
    titulo: "Aulas curtas sobre saúde",
    texto:
      "Vídeos gratuitos, em linguagem comum, publicados aqui no site e abertos a qualquer pessoa, sem cadastro.",
  },
  {
    slug: "acoes-em-comunidade",
    titulo: "Ações de saúde em bairros de Goiânia",
    texto:
      "Mutirões de orientação em saúde, em parceria com instituições locais.",
  },
];
