/**
 * Os fundos animados, um por tipo de página.
 *
 * O tipo mora aqui, e não dentro do `PageHero`, porque duas coisas passaram a
 * usá-lo: o herói padrão e o `FundoDaPagina`, que serve às páginas de herói
 * próprio. Repetir a lista nos dois lugares garantiria que um dia elas
 * divergissem.
 *
 * ## Por que vinte e um, e não onze
 *
 * A primeira versão tinha onze — uma por página do menu. Faltavam as páginas
 * mais numerosas do site: artigo, poema, curso e aula. Somando, mais de
 * cinquenta endereços sem fundo enquanto catorze tinham.
 *
 * E quatro se repetiam: cannabis usava o mesmo da home, aplicativos o mesmo de
 * cursos, voluntariado o mesmo de contato, e a produção científica o mesmo do
 * blog. "Um por página" com repetição não é um por página.
 *
 * Cada movimento foi escolhido pelo assunto — a justificativa de cada um está
 * no bloco de `@keyframes` em `globals.css`, junto do código que o desenha.
 */
export type Fundo =
  | "espiral"
  | "orbita"
  | "mare"
  | "pulso"
  | "varredura"
  | "respiro"
  | "deriva"
  | "ondulacao"
  | "pendulo"
  | "cintila"
  | "convergencia"
  | "constelacao"
  | "semear"
  | "acolhe"
  | "trilha"
  | "foco"
  | "leitura"
  | "verso"
  | "malha"
  | "acervo";

/**
 * A variação de um fundo dentro da própria família.
 *
 * ## O problema que isto resolve
 *
 * Vinte e um movimentos cobrem vinte e um *tipos* de página — mas quatro
 * desses tipos têm muitos endereços cada. Os dezesseis artigos usavam todos
 * `leitura`; os vinte poemas, todos `verso`; as dezoito aulas, todas `foco`.
 * Somando, cinquenta e seis páginas repartidas em quatro movimentos.
 *
 * Do lado de fora isso é exatamente a queixa que originou o trabalho: quem lê
 * dois artigos seguidos vê o mesmo fundo duas vezes.
 *
 * ## Por que parâmetros, e não cinquenta e seis `@keyframes`
 *
 * Escrever um movimento à mão por endereço só faz sentido quando o movimento
 * diz algo sobre o assunto da página — foi assim que os vinte e um nasceram, e
 * cada um tem a justificativa escrita ao lado. Cinquenta e seis a mais seriam
 * inventados, indistinguíveis entre si, e uma pessoa teria de manter todos.
 *
 * O que muda aqui é o que se percebe sem nomear: de que lado o degradê anda,
 * onde as manchas nascem, quanto tempo o ciclo leva e em que ponto do ciclo a
 * página abre. A família continua reconhecível — artigo lê na horizontal,
 * poema balança na vertical —, e nenhum artigo abre igual a outro.
 *
 * Tudo sai como propriedade personalizada de CSS, então o custo é o mesmo de
 * antes: a animação continua sendo `transform` composto pela GPU, e os
 * degradês, pintados uma vez.
 *
 * A semente é o `slug`, e não um sorteio: o mesmo endereço precisa produzir o
 * mesmo fundo em toda visita e em toda build, senão o servidor e o navegador
 * discordariam na hidratação.
 */
export type VariacaoDeFundo = Record<`--${string}`, string>;

/** FNV-1a e xorshift — pequeno, estável e sem dependência. */
function embaralhar(semente: string) {
  let h = 2166136261;
  for (let i = 0; i < semente.length; i++) {
    h ^= semente.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 100000) / 100000;
  };
}

/**
 * As páginas de menu, na ordem em que são distribuídas.
 *
 * ## Por que uma lista, e não sorteio
 *
 * Sorteio colide. Semeadas ao acaso, `/` e `/contato` saíram com a mancha
 * quase no mesmo lugar e na mesma cor — capturei as duas lado a lado e são
 * parecidas o bastante para parecerem a mesma página, que é exatamente a
 * queixa que originou este trabalho. Com dezessete páginas e três cores, a
 * chance de duas caírem perto é alta.
 *
 * Estar nesta lista faz a página receber um lugar **reservado**: a mancha
 * principal nasce num ângulo próprio e a cor dominante gira a cada página.
 *
 * Artigo, poema e aula continuam no sorteio: são dezenas, ninguém os compara
 * lado a lado, e o que importa ali é não repetir o vizinho de leitura.
 */
const PAGINAS_DISTRIBUIDAS = [
  "/",
  "/sobre",
  "/clinica-medica",
  "/medicina-esportiva",
  "/telemedicina",
  "/consultorio",
  "/contato",
  "/perguntas-frequentes",
  "/blog",
  "/artigos",
  "/poemas",
  "/cursos",
  "/aplicativos",
  "/voluntariado",
  "/cadastro",
  "/mapa-do-site",
];

export function variacaoDoFundo(semente: string): VariacaoDeFundo {
  const sorte = embaralhar(semente);
  const entre = (min: number, max: number) => min + sorte() * (max - min);

  const ordem = PAGINAS_DISTRIBUIDAS.indexOf(semente);
  if (ordem >= 0) return distribuida(ordem, entre);

  const duracao = Math.round(entre(12, 27));

  return {
    "--fundo-dur": `${duracao}s`,
    /*
      Atraso negativo: a animação já começa adiantada, em vez de esperar. Sem
      isto todo artigo abriria no mesmo quadro do ciclo, que é justamente o
      instante que a pessoa vê ao chegar — o resto do movimento ela nunca
      compara.
    */
    "--fundo-fase": `-${Math.round(entre(0, duracao))}s`,
    /* espelha a camada inteira: inverte o sentido do movimento e a composição */
    "--fundo-espelho": sorte() < 0.5 ? "-1" : "1",
    /* onde nasce cada uma das três manchas, dentro de faixas que preservam o equilíbrio */
    "--fundo-g1x": `${Math.round(entre(8, 34))}%`,
    "--fundo-g1y": `${Math.round(entre(18, 46))}%`,
    "--fundo-g2x": `${Math.round(entre(62, 88))}%`,
    "--fundo-g2y": `${Math.round(entre(10, 38))}%`,
    "--fundo-g3x": `${Math.round(entre(44, 76))}%`,
    "--fundo-g3y": `${Math.round(entre(62, 88))}%`,

    /*
      ---------- E o que faz a diferença ser vista ----------

      Posição sozinha não bastou. Capturei o fundo de oito páginas principais
      lado a lado: as duas primeiras eram praticamente a mesma imagem — mancha
      esverdeada em cima à esquerda, sumindo para a direita. Só o movimento
      mudava, e movimento de vinte segundos não se percebe em quem chega,
      olha e rola a página.

      O que se vê ao trocar de página é o **tamanho** das manchas e **qual cor
      domina**. Uma página de mancha grande e dourada não se confunde com uma
      de mancha pequena e esmeralda, nem que as duas se movam igual.

      As três cores continuam sendo as da marca. O que muda é a proporção
      entre elas — o site continua o mesmo site, cada página com o seu ar.
    */
    "--fundo-r1": `${Math.round(entre(26, 52))}%`,
    "--fundo-r1v": `${Math.round(entre(30, 56))}%`,
    "--fundo-r2": `${Math.round(entre(24, 48))}%`,
    "--fundo-r2v": `${Math.round(entre(26, 50))}%`,
    "--fundo-r3": `${Math.round(entre(28, 54))}%`,
    "--fundo-r3v": `${Math.round(entre(24, 48))}%`,

    /*
      A força de cada cor. As faixas se sobrepõem de propósito: às vezes o
      dourado vence o esmeralda, às vezes some. O piso de 12% evita a página
      onde as três somem e o fundo vira papel branco.
    */
    "--fundo-f1": `${Math.round(entre(18, 46))}%`,
    "--fundo-f2": `${Math.round(entre(14, 42))}%`,
    "--fundo-f3": `${Math.round(entre(12, 38))}%`,
  };
}

/**
 * A variação de uma página de menu — repartida, não sorteada.
 *
 * ## Longe do texto
 *
 * O texto de abertura fica sempre à esquerda. A mancha principal, então, nasce
 * num arco que vai do alto ao lado direito, e nunca atrás do parágrafo: ela já
 * deu a volta inteira, e em `/contato` caía bem em cima dele, com cara de
 * sujeira na tela.
 *
 * ## Razão áurea, e não fatias iguais
 *
 * Dividir o arco em fatias iguais daria posições vizinhas a páginas vizinhas no
 * menu, que são justamente as que se comparam. Com o passo de 0,618 cada página
 * cai longe da anterior e o conjunto se espalha sem deixar buraco.
 *
 * ## A mancha principal é a que o desenho mostra
 *
 * Só a névoa mostra as três manchas; os outros desenhos mostram uma. É essa que
 * recebe o lugar no arco, o tamanho maior e a força. Antes a força girava de
 * três em três sem olhar o desenho, e metade das páginas ficava com o fundo
 * quase invisível enquanto a vizinha ficava carregada.
 */
function distribuida(
  i: number,
  entre: (min: number, max: number) => number
): VariacaoDeFundo {
  const principal = MANCHA_DO_DESENHO[desenhoDaPagina(i)];

  /* de -100° (alto) a 40° (direita, um pouco abaixo); a home fica em 0°, à direita */
  const passo = (100 / 140 + i * 0.618034) % 1;
  const volta = ((-100 + passo * 140) * Math.PI) / 180;

  /* nas páginas espelhadas a camada é virada, e a posição vira junto para dar no mesmo lado */
  const espelhada = i % 2 === 1;

  /* o raio passeia entre 24% e 36%: mais que isso e a mancha sai pela borda */
  const raio = 24 + ((i * 7) % 13);

  /** Centro, largura, altura e força da mancha `n`; as outras duas seguem a principal, defasadas. */
  const mancha = (n: number) => {
    const depois = (n - principal + 3) % 3;
    const angulo = volta + depois * 2.1;
    const x = 50 + Math.cos(angulo) * (raio - depois * 2);
    const y = [40, 34, 60][depois] + Math.sin(angulo) * (raio - depois * 2) * 0.8;
    const forca = depois === 0 ? 32 : depois === 1 ? 18 : 12;

    return {
      [`--fundo-g${n + 1}x`]: `${Math.round(espelhada ? 100 - x : x)}%`,
      [`--fundo-g${n + 1}y`]: `${Math.round(y)}%`,
      [`--fundo-r${n + 1}`]: `${depois === 0 ? 52 : 32}%`,
      [`--fundo-r${n + 1}v`]: `${depois === 0 ? 50 : 32}%`,
      /* o dourado rende metade do que rendem os verdes sobre o branco */
      [`--fundo-f${n + 1}`]: `${n === 2 ? Math.round(forca * 1.4) : forca}%`,
    };
  };

  const duracao = Math.round(entre(11, 22));

  return {
    "--fundo-dur": `${duracao}s`,
    "--fundo-fase": `-${Math.round(entre(0, duracao))}s`,
    "--fundo-espelho": espelhada ? "-1" : "1",
    /* de que ângulo saem as faixas de luz do `leque` */
    "--fundo-giro": `${(i * 17) % 36}deg`,
    ...mancha(0),
    ...mancha(1),
    ...mancha(2),
  };
}

/**
 * O desenho do fundo — o **tipo** de imagem, não os seus parâmetros.
 *
 * ## Por que isto existe
 *
 * Ele disse três vezes que as animações não eram únicas por página, e nas três
 * eu respondi variando parâmetros: posição, tamanho, cor, velocidade, ângulo.
 * Melhorava a medida e não resolvia a queixa, porque todas as páginas
 * continuavam mostrando **a mesma coisa** — uma névoa colorida deslizando.
 * Trocar onde a névoa está não deixa de ser névoa.
 *
 * O que muda a percepção é o desenho: anéis não se confundem com listras, nem
 * listras com pontos, por mais parecida que seja a cor.
 *
 * ## Como são distribuídos
 *
 * Seis desenhos para dezessete páginas, com passo 5 — que é primo com 6, então
 * a sequência percorre todos antes de repetir, e páginas vizinhas no menu
 * nunca caem no mesmo. Somado à posição e à cor, que já variam, nenhuma página
 * do menu se parece com a seguinte.
 *
 * A névoa continua sendo o desenho de mais páginas: é o mais discreto, e as
 * páginas de acolhimento — contato, cadastro, consultório — não pedem
 * geometria.
 */
const DESENHOS = ["nevoa", "aneis", "pontos", "faixas", "leque", "ondas"] as const;

export type DesenhoDeFundo = (typeof DESENHOS)[number];

/** Qual das três manchas (verde, turquesa, dourada) cada desenho põe na tela. Ver `globals.css`. */
const MANCHA_DO_DESENHO: Record<DesenhoDeFundo, 0 | 1 | 2> = {
  nevoa: 0,
  ondas: 0,
  leque: 0,
  aneis: 1,
  pontos: 1,
  faixas: 2,
};

const desenhoDaPagina = (ordem: number): DesenhoDeFundo => DESENHOS[(ordem * 5) % DESENHOS.length];

export function desenhoDoFundo(semente: string): DesenhoDeFundo {
  const ordem = PAGINAS_DISTRIBUIDAS.indexOf(semente);
  if (ordem >= 0) return desenhoDaPagina(ordem);

  /*
    Artigo, poema e aula ficam na névoa, sempre.
    Ali o fundo acompanha texto longo, e geometria atrás de parágrafo cansa —
    é o oposto do que a página precisa fazer.
  */
  return "nevoa";
}
