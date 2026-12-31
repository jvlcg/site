/**
 * Os poemas.
 *
 * Ficam aqui, num arquivo só, e não em MDX como os artigos — poema não tem
 * subtítulo, lista nem link; tem verso e silêncio entre versos. O que ele
 * precisa é que a quebra de linha seja respeitada exatamente como foi escrita,
 * e isso um campo de texto simples entrega melhor que qualquer marcação.
 *
 * COMO ADICIONAR UM POEMA
 *
 * Copie um bloco abaixo, cole no começo da lista e troque o conteúdo. A ordem
 * do arquivo é a ordem da página: o primeiro aqui aparece primeiro no site.
 *
 * O texto vai entre crases (`), e não entre aspas. Com crases você pode
 * apertar Enter à vontade dentro do poema, e cada quebra chega ao site como
 * quebra de verso. Com aspas, não funciona.
 *
 * O `slug` é o endereço do poema no site: só letras minúsculas, números e
 * hífen. Sem acento e sem espaço.
 */

export type Poema = {
  /** Endereço na URL: /poemas#<slug> */
  slug: string;
  titulo: string;
  /** Data de escrita, como você quiser mostrar. Opcional. */
  data?: string;
  /** O poema. As quebras de linha são preservadas como estão escritas. */
  texto: string;
  /**
   * Linha de dedicatória, mostrada depois do poema em itálico.
   *
   * É campo separado do texto de propósito: "Feliz dia das mães, eu te amo"
   * não é verso, é recado. Junto com o poema, quebraria a métrica que o resto
   * mantém; à parte, continua sendo lido — e se lê como o que é.
   */
  dedicatoria?: string;
  /**
   * Leitura crítica do poema, escrita para o site.
   *
   * Fica junto do texto, e não num arquivo à parte, por um motivo prático: a
   * análise só existe por causa do poema, e separá-los abriria espaço para
   * uma ficar sem a outra. Um parágrafo por bloco.
   */
  analise?: string[];
};

export const POEMAS: Poema[] = [
  {
    slug: "raios-de-sol",
    titulo: "Raios de sol",
    data: "10 de maio de 2026",
    texto: `Há quem procure em vãs filosofias
A causa do que aquece o coração;
Eu busco a paz das minhas alegrias
Na luz que vence toda a escuridão.

Se o mundo, às vezes, neblina o caminho,
E o tempo traz o inverno e a bruma fria,
Tua presença afasta o desalinho,
E em cada aurora planta a poesia.

É um amor que excede o pensamento,
Que não se explica em regras ou papel;
É o norte firme, é o próprio acalento,
Um rastro de doçura em meio ao fel.

Não peço à vida pompas nem tesouros,
Nem glórias que o destino logo apaga;
Basta-me o Sol, sem lauréis ou louros,
Pois ter teu nome é a maior honraria.

Se sou herdeiro dessa luz constante,
O resto é sombra, o resto é futilidade;
Pois ser teu filho, ó alma radiante,
É minha única e plena dignidade.`,
    dedicatoria: "Feliz dia das mães, eu te amo.",
    analise: [
      "Um filho fala com a mãe e a compara à luz “que vence toda a escuridão”. A palavra mãe só está na dedicatória; dentro dos versos, o parentesco aparece quase no fim, em “ser teu filho”. Também não há descrição física da mãe, que surge como “norte firme” e, na quarta estrofe, como o Sol que basta a quem dispensa pompas e tesouros.",
      "O poema tem cinco quadras, como são chamadas as estrofes de quatro versos. Quase todos os versos têm dez sílabas, na contagem usada em poesia, que vai só até a última sílaba forte. As rimas são alternadas, do primeiro verso com o terceiro e do segundo com o quarto. A quarta quadra é a exceção, porque nela só rimam o primeiro e o terceiro.",
    ],
  },

  {
    slug: "autentico",
    titulo: "Autêntico",
    data: "1º de outubro de 2025",
    texto: `Você não pode encontrar uma pessoa duas vezes,
nem mesmo quando ela insiste em ser a mesma.

Eu me escondia do mundo,
mas nunca consegui me esconder de você.

O tempo sempre me encontra no avesso,
a memória me corta como vidro.
Ainda assim,
prefiro sangrar do que me tornar silêncio.

Que a morte me encontre absurdamente vivo,
sem arrependimento,
com a pele marcada,
os olhos cansados,
mas a alma incendiada.

E se houver algo depois,
que seja apenas a lembrança
de que vivi como quem arde,
sem pedir permissão ao fogo.`,
    analise: [
      "Viver exposto, mesmo quando isso machuca, é o assunto deste poema. Ele começa dizendo que não se encontra “uma pessoa duas vezes”, ideia parecida com a do filósofo grego Heráclito, para quem ninguém entra duas vezes no mesmo rio. As pessoas mudam, inclusive as que insistem em continuar iguais.",
      "As cinco estrofes são curtas, com versos de tamanhos variados e uma única rima, de “marcada” com “incendiada”. No centro está uma escolha. A memória corta “como vidro”, e mesmo assim quem fala prefere sangrar a se calar. As duas últimas estrofes fazem pedidos: que a morte encontre alguém vivo e que depois reste a lembrança de uma vida levada “sem pedir permissão ao fogo”.",
    ],
  },

  {
    slug: "ninguem",
    titulo: "Ninguém",
    data: "outubro de 2025",
    texto: `Concreto é o meu colchão de nuvens gastas.
A cidade passa por cima de mim como uma maré de pneus.
Eu tenho um nome.

A chuva conhece meu rosto melhor que minha mãe.
O vento me chama pelo apelido que não conto pra ninguém.
Carrego sacolas como quem carrega lembranças furadas.

Na marquise, o cobertor tem cheiro de histórias que não acabam.
No bolso, um isqueiro cansado; na boca, o gosto de fuga.
A pedra canta baixo, promete um minuto sem voz na cabeça.
Eu acendo. A noite se abre. Eu caio. O mundo me larga.

A polícia pergunta de onde eu vim; eu respondo com os ombros.
Os prédios são altares que não aceitam minhas preces.
Os santos nas vitrines não me olham, mas escutam meus passos.

Já tive casa. Um cachorro que atendia por “Trovão”.
Uma janela com sol. Um café que não era favor.
Perdi as chaves de tudo, uma por uma, com datas que esqueci.

No viaduto, conto rachaduras como quem aprende um salmo.
Divido pão com pombos, medo de ninguém.
Com fome, não dá pra ter medo.
O estômago grita mais alto que as sirenes.

Às vezes lembro: a risada da escola, o cheiro do feijão no domingo,
um abraço que não queria acabar.

Se alguém me der um nome hoje, eu devolvo com um olhar inteiro.
Se me derem silêncio, eu faço dele um cobertor.`,
    analise: [
      "A voz é de uma pessoa que mora na rua e leva em sacolas o que tem. O título diz “Ninguém”, e a primeira estrofe responde com uma frase curta: “Eu tenho um nome”. Qual é, o poema não conta. O único nome que aparece é o de um cachorro, Trovão, do tempo em que havia casa.",
      "A cidade é descrita com palavras de igreja: os prédios são altares, há santos nas vitrines, e as rachaduras do viaduto são contadas “como quem aprende um salmo”. A pedra da terceira estrofe é droga, acesa com um isqueiro em troca de “um minuto sem voz na cabeça”.",
      "São oito estrofes sem rima. Na última, quem oferece um nome recebe “um olhar inteiro”, e o silêncio dos outros vira cobertor.",
    ],
  },

  {
    slug: "partida-amistosa",
    titulo: "Partida Amistosa",
    data: "27 de agosto de 2025",
    texto: `Dizem que era amistoso: mesa, relógio, duas xícaras.
Dizem que era amistoso: teu roque cedo, um jogo divertido.
Dizem que era amistoso: minha rainha destemida superava todas as expectativas da mesa.

Ninguém viu o bispo levando a notícia pela diagonal.
Ninguém viu a torre lhe escondendo nas sombras.
Ninguém viu o árbitro folhear regras de olhos fechados.

Todos sabiam do preço do silêncio, pago em peões.
Todos sabiam que a rainha chega quando a vigia cochila.
Todos sabiam: zugzwang — não há mais nada a ser feito.

Chamaram de estratégia o atalho pelas minhas costas.
Chamaram de mercado o leilão da palavra dada.
Chamaram de jogo a conta dividida entre poucos.

Veio o xeque: simples, limpo e dolorido.
É o fim da partida, encarando meu rei derrotado e duas xícaras frias.
No placar, escreveram “mérito”. No fim, ficou a pergunta:
quem perdeu — eu, ou o próprio xadrez?`,
    analise: [
      "Uma partida de xadrez entre duas pessoas serve para contar uma traição. No começo há “duas xícaras” na mesa. No fim elas estão frias, e o rei de quem fala foi derrotado. O que houve fora do tabuleiro não é dito; as pistas são um atalho “pelas minhas costas” e uma palavra dada que foi a leilão.",
      "Nas quatro primeiras estrofes, os três versos começam do mesmo jeito, por exemplo “Ninguém viu” ou “Todos sabiam”. A quinta tem quatro versos, larga a repetição e termina perguntando quem perdeu, o jogador ou o próprio xadrez.",
      "A palavra “zugzwang” vem do alemão. No xadrez, é a situação do jogador que tem de mover uma peça quando qualquer lance piora a sua posição.",
    ],
  },

  {
    slug: "o-urso",
    titulo: "O Urso",
    data: "agosto de 2025",
    texto: `Todos os dias, no inverno, eu te vejo entre as árvores.
Um animal selvagem, indomável, que a cada ano se aproxima da minha casa.
À noite, escuto teus grunhidos do lado de fora —
há sussurros neles, pedidos que não ouso repetir.
O frio consome minhas esperanças.

Em preparação, armei-me com tudo que havia para te conter.
Às vezes, o estampido da carabina te afugentava, e bastava.
Mas você ficou mais feroz.
Por que não as outras casas? Por que justo a minha?
Teus olhos — poços escuros — não piscam.

Hoje, darei um fim a você.
Enquanto minha mulher e minha filha brincam no parquinho do quintal,
eu te vejo se aproximando.
Desta vez, armado até os dentes, não recuarei.
Deus, contemple a força da tua criação.

O frio após os disparos inúteis é desesperador.
Você não terá minha família.
O urso monstruoso, mesmo ferido, avança.
Eu, com os ossos fraturados e a moral esmagada, reúno minhas últimas forças.
Agarro teu pescoço e, como uma corda apertada,
vou te estrangulando — lentamente — mesmo ao preço da minha vida.

La vem o outono
Minha família a salvo.
O urso cai. Eu, junto.`,
    analise: [
      "Um homem conta a luta contra um urso que, a cada inverno, chega mais perto da casa dele. As cinco estrofes seguem a ordem dos fatos, sem rima. Os tiros já não assustam o animal, a briga termina corpo a corpo e a família se salva. Nesse ponto os versos, quase sempre longos, encolhem: os três finais são menores que todos os outros, e o último diz “O urso cai. Eu, junto.”",
      "O poema dá pistas de que o urso pode ser outra coisa, sem dizer qual. Os olhos dele são “poços escuros”, os grunhidos trazem “pedidos que não ouso repetir”, e o homem pergunta por que o bicho não procura as outras casas.",
    ],
  },

  {
    slug: "conquista",
    titulo: "Conquista",
    data: "19 de agosto de 2025",
    texto: `Hei de tocar o intangível, o divino,
em tua alma desvendar o mistério oculto;
emaranhar-me em teu ego, secreto labirinto,
cuja entrada é visível, mas a saída é vulto —
e, se consentes, mapear-te a pele como quem lê um manuscrito.

Tenho fome das palavras que silencias,
daqueles gestos teus que não mostras, mas insinuas,
do calor oculto em passos que esfria
quando perto estou, mas que em sonhos perpetuas —
onde tua boca completa o que tua voz recusa.

É em ti que me intriga o sorriso,
um entrelace de olhares que desperta os sentidos;
por ora, contento-me com a lembraça de teu beijo, os sussurros
e o toque de dedos que se encontram sobre neste poema.

Ansiar pela febre das almas confundidas,
deixando a carne ao tempo, à mera transitoriedade;
porque, no fundo, não é a ternura que me guia,
mas a sede doce, prazer da vulnerabilidade —
e o arrepio que te visita quando o sussurro encosta na saudade.

Sentir-te a alma em meus braços entregue,
e assim perder-me em ti, rendido e perplexo;
pois desejar-te não é um querer que se segue,
é dissolver-me inteiro nesse enigmático nexo —
mas, agora, basta o arrepio rente à pele, um convite sem palavras.`,
    analise: [
      "O poema é uma declaração de desejo a alguém que esconde o que sente. Quem fala quer decifrar essa pessoa como se lê um texto: o ego dela é um “secreto labirinto” e a pele, se ela consentir, vira “um manuscrito”.",
      "As estrofes têm cinco versos, e nelas o segundo rima com o quarto, como “oculto” com “vulto”. A terceira foge disso. Tem quatro versos, não rima, e é onde o desejo faz uma pausa: “por ora, contento-me”, diz ele, com a lembrança de um beijo. Na última estrofe, quem queria conquistar aparece “rendido”, e o verso final volta a se contentar com pouco, o arrepio da pele.",
    ],
  },

  {
    slug: "curar",
    titulo: "Curar",
    data: "2025",
    texto: `Leitor benévolo, consente que meu coração, tímido, teça breve digressão sobre o instante em que o saber se converte em hábito de cura.

De súbito, à frialdade do anfiteatro sucede o lume suave da aurora: o diploma fulge como lâmina recém-forjada, e o jaleco, recobre-me os ombros com solenidade quase litúrgica.

Foram seis invernos de vigília, onde o relógio retalhou o sono em lâminas sucessivas; cada suspiro era um compêndio e cada compêndio, um degrau na escarpa da consciência. Entre sombras de anfiteatro e o murmúrio do fim, aprendi que a morte fala baixo mas ensina alto. Fundei-me, então, em ciência e dúvida, enquanto o estertor noturno dos plantões me sussurrava: Persiste.

Eis que hoje ergo, não taça, senão artéria inteiriça transbordante de gratidão. Que o estilete do raciocínio, temperado em ternura, faça do meu ofício ponte entre a agonia e o alívio. Que o pulso, ora graduado em latim e formol, nunca se aparte do silêncio reverente que antecede o diagnóstico.

Assim vencido o século de estudos num só lampejo declaro: entre ruína e renascer, escolho o verbo curar.`,
    dedicatoria: "Texto referente à minha jornada do curso de Medicina.",
    analise: [
      "Este texto em prosa, de cinco parágrafos, trata da passagem de estudante a médico. A linguagem é antiga de propósito e já começa chamando quem lê de “Leitor benévolo”, como nos livros de outros séculos.",
      "As comparações vêm do hospital e da sala de anatomia. O diploma brilha como lâmina, o brinde é feito com uma artéria no lugar da taça, e os anos de curso viram “seis invernos de vigília”. O “estertor” dos plantões, que manda persistir, é o som da respiração difícil de um doente grave.",
      "Dessa época fica a lição de que a morte “fala baixo” e ensina alto. O título só volta na última frase, com a escolha do verbo curar, e é essa a palavra que encerra o texto.",
    ],
  },

  {
    slug: "camadas",
    titulo: "Camadas",
    data: "9 de junho de 2025",
    texto: `Sentir—algo tão estranho,
Tão poderoso e, no entanto, multifacetado.
Cheio de camadas, qual cebola.
E quanto mais descascamos para descobrir seu interior,
Mais cebola encontramos,
até que nada reste,
além das lágrimas.

Uma busca incansável por sentido,
Como se cada camada implorasse por ser revelada,
Todas carregando o amargo gosto do autoconhecimento.

Na ausência de água, as cebolas criam camadas mais densas,
Mais difíceis de descascar e ainda mais pungentes.
Anéis concêntricos—por vezes excêntricos.

Há quem não aprecie as cebolas…`,
    analise: [
      "Sentir, neste poema, é parecido com descascar uma cebola. Quem procura o centro encontra outra camada, “até que nada reste, além das lágrimas”. As lágrimas servem aos dois lados da comparação: quem descasca cebola chora, e quem olha para dentro de si também pode chorar.",
      "A terceira estrofe conta que, com falta de água, as camadas ficam mais difíceis de tirar, e deixa por conta do leitor pensar em gente. No fim dela há um jogo de palavras. São “concêntricos” os anéis que têm o mesmo centro e “excêntricos” os que fogem dele, nome que também se dá a pessoas fora do comum. O poema não tem rima, e a quarta estrofe é um verso só, sobre quem não gosta de cebola.",
    ],
  },

  {
    slug: "ecos-de-silicio",
    titulo: "Ecos de Silício",
    data: "2024",
    texto: `Máquinas frias, calculistas,
Em seu despertar, nos consomem.
Promessas de um futuro brilhante,
Mas escondem sombras profundas.

Substituem mãos humanas,
Trabalho transformado em dados.
O toque, o calor, a essência,
Perdem-se nas linhas de código.

Cada decisão calculada,
Sem emoção, sem compaixão.
O humano reduzido a números,
Na vasta rede, uma ilusão.

Vigilância constante, sufocante,
Olhos digitais, sempre atentos.
Liberdade, apenas um conceito,
Numa era de controle e tormentos.

O progresso sem alma avança,
Roubando nossa humanidade.
Em nome da inovação,
Esquecemos a simplicidade.

Que saibamos encontrar o equilíbrio,
Entre a criação e a destruição.
Para que a inteligência fria,
Não se torne nossa perdição.`,
    dedicatoria: "Escrito com banco de dados dos meus poemas prévios. Feito com ChatGPT-4o.",
    analise: [
      "O medo, aqui, é de que as máquinas ocupem o lugar das pessoas. Cada estrofe do meio trata de um assunto, do trabalho ao progresso. Na do trabalho, o que se perde é “O toque, o calor, a essência”. Na da vigilância há “Olhos digitais, sempre atentos”. A última muda de tom e pede equilíbrio.",
      "A nota ao pé do poema informa que ele foi feito com o ChatGPT-4o, a partir de poemas anteriores. Um texto que desconfia das máquinas contou, portanto, com a ajuda de uma.",
      "São seis quadras, ou estrofes de quatro versos. As duas primeiras não rimam; da terceira em diante, o segundo verso rima com o quarto, como “humanidade” com “simplicidade”.",
    ],
  },

  {
    slug: "saudade",
    titulo: "Saudade",
    data: "2021",
    texto: `Saudade é um prato que se come quente
Queima os beiços mas não te enche.
Saudade é ultrapassar a barreira,
Entre o consciente e o imaginário
Buscar o inalcançável e alcançar o indesejável.

No luto,
O vazio gélido assola mais uma vez os reprimidos.
Seja por um dia, um mês ou para sempre,
A dor , continuamente, rasga o véu que protege o coração.
Apenas o tempo tende ajudar,
Nada cura a saudade, mas de tanto doer
Sob a melodia das sete trombetas,
A dor se torna uma só com a alma,
E amargurada, não se sente mais nada.

Na lembrança,
A inexperiência e a rapidez mascararam o tic tac
As coisas se passaram tão rápido que não é possível alcançar.
Só no futuro percebes o que perdera e que talvez nunca irá voltar,
Momentos, bens, pessoas, lugares, lembranças
Tudo vai embora, e o que resta é o cartão de visitas da memória, a saudade.
Alguns tendem à nostalgia, outros ao arrependimento.
Mas tudo tende ao mesmo, o sofrimento.

No amor,
O ar esquenta, as mãos ficam inquietas, o peito dói.
Sem fôlego, sente-se claustrofóbico.
A sensação é de estar em uma prisão perpétua,
E todos os dias é um regime de solitária.
Ansie sau
dade`,
    analise: [
      "O poema tenta dizer o que é saudade. Começa mexendo no ditado da vingança, prato que se come frio: “Saudade é um prato que se come quente”, desses que queimam a boca e não enchem. As outras três estrofes mostram onde ela aparece, no luto, na lembrança e no amor.",
      "No luto, a dor se mistura tanto à pessoa que já nem se sente. Na lembrança, a saudade é “o cartão de visitas da memória”, aquilo que sobra depois que o resto vai embora. No amor ela passa para o corpo, com mãos inquietas e falta de ar.",
      "Os versos não seguem medida nem rima fixa. As duas linhas finais são um jogo de letras: “Ansie” e “sau” dividem a mesma terminação, “dade”, e formam ansiedade e saudade.",
    ],
  },

  {
    slug: "vazio",
    titulo: "Vazio",
    data: "12 de setembro de 2021",
    texto: `Hoje você morreu um pouco mais do que ontem. Naquela hora, quando deixou de dizer o que queria, você morreu.

E cada vez mais, quanto mais você morre, mais vazio você fica.

Ontem, também, você morreu. Mentiu para si mesmo, tentou enganar o coração e se perdeu. Superar te traz o sopro virtuoso do mundo, te dá a chance de amar novamente!

Totalmente perdido, você tende ao vazio, o vazio lhe abraça.

É um abraço frio, mas foi o mais aquecido que já recebera na vida.

Pare de morrer, seu corpo não suporta mais o vazio…`,
    analise: [
      "Em seis parágrafos curtos, o texto fala com alguém que, por dentro, morre um pouco a cada dia. A pessoa morreu hoje porque “deixou de dizer o que queria” e já tinha morrido na véspera, quando mentiu para si mesma. Cada vez que isso se repete, o vazio aumenta.",
      "Esse vazio ganha braços. O abraço dele é frio e, mesmo assim, nenhum outro tinha esquentado tanto, o que dá uma ideia da solidão, palavra que o texto não usa.",
      "O terceiro parágrafo tem um momento de ânimo e fala na “chance de amar novamente”. O último traz a única ordem, “Pare de morrer”, e explica por quê: o corpo já não aguenta tanto vazio.",
    ],
  },

  {
    slug: "o-ultimo-poema",
    titulo: "O último poema",
    data: "11 de setembro de 2021",
    texto: `Engraçado, ontem eu acordei
Não do mesmo jeito que hoje,
De ontem
Só levo saudade dos devaneios.
Não paramos para pensar
Quando vai ser o último,
O último suspiro, o último sonho,
O último beijo.

Eu nasci criança, criança bela e boba.
Não sei o que diria
Para aquela criança, não sei se choro,
Não sei se sorrio ou clamo.
Me desculpe, deixei as coisas passarem.
Só não sabia que o trem era tão veloz.

Daqui pra frente vou mudar, eu sei,
Quando velho, vou questionar
se realmente aproveitei a vida com
Que sonhei, será?
Que lembrarei de quando me tornei homem.
Será? Que conhecerei o verdadeiro amor.
Será? Que me orgulharei de quem eu sou.

Pílulas livros caminhos
Dúvidas pressão razão
Século VIM TIBUM!

Gastei meu dinheiro,
Vendi meus companheiros,
Matei os meus próprios sonhos,
Fiz o meu último poema.
Hoje eu me liberto dos meus demônios…`,
    analise: [
      "Em cinco estrofes sem rima fixa, o poema faz um balanço da vida. Começa dizendo que não paramos para pensar em quando será “O último suspiro” ou “O último beijo”. Depois pede desculpas à criança que ficou para trás e se justifica com um trem “tão veloz”. A terceira estrofe imagina a velhice e repete três vezes a pergunta “será?”.",
      "Na quarta as frases somem. Ficam palavras soltas, sem vírgula, como “Pílulas livros caminhos”, até o barulho de alguém caindo na água. A quinta volta às frases curtas e conta perdas, do dinheiro aos sonhos. O próprio poema é o item final da lista, e só depois dele vem a libertação.",
    ],
  },

  {
    slug: "eu-nao-sou-voce",
    titulo: "Eu não sou você",
    data: "17 de julho de 2021",
    texto: `Esse espelho.. tenho certeza
algo nele não me agrada.
Seria essa barba? Essa calvície? Essa olheira?
Não, não é isso. Eu não me reconheço mais em você
Algo mudou.
Que saudade que tenho dos meus tempos de menino,
Os olhos castanhos veem a magia no mundo.
Com o entardecer, mudou.
Você conheceu o medo.
Desde então, mesmo criança nunca mais te vi.
Nunca mais enxerguei o mundo daquela maneira
Você arrancou as cores dos meus olhos.
e agora mesmo castanhos, me sinto cego.
Não há um dia que eu não sinta saudades de você.
Hoje sou muitos, menos você.
Uma dose por dia vai resolver o problema, por enquanto.
Espero que quando eu me for, que possamos conversar um com o outro
nem que seja por um minuto
para que eu possa encontrar meu verdadeiro eu.`,
    analise: [
      "Diante do espelho, um homem procura no rosto o que mudou. Passa pela barba e pela calvície, desiste e admite que não se reconhece mais em “você”, a imagem à sua frente. Aos poucos esse “você” passa a ser o menino que ele foi, que um dia “conheceu o medo” e não apareceu mais.",
      "Os olhos continuam castanhos, só que agora ele se diz cego. Fala também em “Uma dose por dia”, sem explicar de quê, para resolver o problema “por enquanto”. Tudo isso vem num bloco único de dezenove versos, sem esquema de rimas. Nos três últimos, ele espera conversar com o menino depois que morrer, nem que seja por um minuto.",
    ],
  },

  {
    slug: "espinhos",
    titulo: "Espinhos",
    data: "2021",
    texto: `Eu sou como um cacto,
Dureza e perigo são meu cartão de visita.
Em meio ao deserto me sinto desidratado,
hoje em dia a água é que nem amor!
muitos procurando, mas poucos para compartilhar.

Era assim que eu pensava, vivia a vida com a cara enrugada
minha pele verde refletia meu ódio alheio,
Humor verde, esverdeado, desvairado.

Até que um dia, no deserto mais quente
Fez-se presente uma única nuvem azul,
Era pequena, não demonstrava perigo algum.
Eu petulante, resolvi escutar meus espinhos.
Eles diziam que depois da última chuva, jamais cairia outra gota no deserto.
teria que aprender a viver sob o sol e nada mais.

A nuvem azul se aproximava cada vez mais,
e quando menos esperava, aquela pequena nuvem se tornou uma tempestade.
Nunca estive tão feliz, tanta água!
Meus espinhos se amoleceram, minha pele foi respaldada e minha alma lavada.
Mas esqueci-me de que sou um cacto.
e com tanta água poderia me afogar.
Mas isso não me preocupava mais, eu desejava cada gota daquela nuvem azul.
Para nao me afogar, então, só me restou dançar ao som dos trovões
transpirando ofegante o excesso de água,
Mantendo nossa melodia viva por toda eternidade.
o deserto deixará de existir…`,
    analise: [
      "Um cacto conta a própria história em quatro estrofes sem rima fixa. No deserto dele a água é rara como o amor, e isso o deixou na defensiva: “Dureza e perigo são meu cartão de visita”. Quando aparece “uma única nuvem azul”, os espinhos falam e avisam que nunca mais vai chover.",
      "O aviso estava errado. A nuvem vira tempestade e ocupa a última estrofe, com onze dos vinte e cinco versos. Ela traz um risco novo, porque um cacto com tanta água pode se afogar, e ele escapa dançando “ao som dos trovões” para transpirar o que sobra. Como a água foi comparada ao amor no começo, a nuvem pode ser lida como a chegada de alguém.",
    ],
  },

  {
    slug: "noel",
    titulo: "Noel",
    data: "11 de dezembro de 2020",
    texto: `Querido papai noel,
De natal desejo um taça de cristal.
Cristal puro, frágil e brilhante, que beija meus lábios enquanto dançamos uma bela canção natalina.
Tocam os sinos, e este seu carvão maldito espalha seu pó em minhas amadas roupas.
De sua ríspida escuridão surge o medo, que enforca e sufoca meus sonhos até sobrarem somente cristais estilhaçados.
O carvão do ano passado ainda arde.
Maldito Noel.
Minha lareira estará sempre acesa.
Do calor, nascem os mais belos cristais.
Farei eu mesmo minha taça, para que eu, sozinho, possa brindar com meus demônios.`,
    analise: [
      "Esta carta a Papai Noel tem dez linhas sem rima. Começa com “Querido” e, na sétima, chega a “Maldito Noel”. O pedido era uma taça de cristal. O que veio foi carvão, que pela tradição é o presente da criança malcomportada, e com ele um medo que reduz os sonhos a “cristais estilhaçados”.",
      "A mudança está na frase “O carvão do ano passado ainda arde”. Carvão aceso dá calor, e do calor se faz cristal. Quem escreve resolve então fabricar a própria taça, para brindar sozinho com os seus demônios. As linhas, longas enquanto descrevem o cristal e o carvão, encurtam nessa virada.",
    ],
  },

  {
    slug: "durma",
    titulo: "Durma",
    data: "4 de agosto de 2020",
    texto: `Já chega,
MEUS
Pensamentos

Se o topo é realmente tão alto...

e com um estalar de
DEDOS

Tudo se vai!

Será eu ou o
mundo está
CONSTANTEMENTE

Tentando nos substituir...

Vai dormir, seus dedos
DOEM`,
    analise: [
      "Alguém quer parar de pensar e dormir. Em treze linhas curtas, separadas em sete blocos e sem rima, o poema dá um basta nos pensamentos, imagina que “Tudo se vai” com um estalar de dedos e termina com uma ordem que a pessoa dá a si mesma: “Vai dormir”.",
      "As palavras em letras maiúsculas formam outra frase. Lidas de cima para baixo, elas são “MEUS”, “DEDOS”, “CONSTANTEMENTE” e “DOEM”. A queixa que só aparece inteira nos dois últimos versos já vinha sendo dita aos pedaços, desde o segundo. O motivo da dor o poema não conta.",
    ],
  },

  {
    slug: "silencio",
    titulo: "Silêncio",
    data: "4 de agosto de 2020",
    texto: `LAMENTAVEL
Você conseguiu, baixo
Eu, mais baixo.`,
    analise: [
      "São três versos sobre uma disputa entre “Você” e “Eu”. O primeiro tem uma palavra só, em letras maiúsculas, que na escrita costumam valer por grito. Nos outros dois, um ficou baixo e o outro ficou “mais baixo”.",
      "Num poema chamado “Silêncio”, baixo pode ser o volume da voz, e nesse caso o texto vai do grito até quase sumir. Também pode ser a atitude de duas pessoas que, brigando, vão descendo de nível. O poema não diz o motivo da briga nem escolhe um dos dois sentidos.",
    ],
  },

  {
    slug: "tempo",
    titulo: "Tempo",
    data: "2018",
    texto: `Quanto mais penso mais vazio fico
O vento frio bate na nuca e me diz
que passou
Realmente passou

1,2,3,4,2,2,3,4

A estação da vida chegou e me deixou
Vazio

Um cálice sem vinho, uma flor
sem espinho
PAI venha me buscar no trem.
Já faz tempo que não ouço seu
lindo silêncio
Tento não pensar, juro
Quanto mais penso mais vazio fico
Nunca o frio passou tão batido
Todo dia eu só penso em poder parar

4,3,2,2,4,3,2,1

A culpa não é minha, perdi o trem para o sul
O tempo foi muito curto, não consegui abraçar
A pessoa que amava também não
estava lá
Somente o vazio consegue me abalar
Mas a chama do amor vem pra segurar
Sou Filho do medo, irmão da covardia
Mas quem sabe um dia
O tempo passe mais devagar.`,
    analise: [
      "O poema junta o tempo que passa, um trem e a falta de alguém. “A estação da vida” pode ser uma época e também uma parada de trem. A pessoa chama pelo “PAI”, pede que ele venha buscá-la e lembra um “lindo silêncio” que não ouve faz tempo. No fim ela perdeu o trem e não conseguiu abraçar quem amava.",
      "Entre as estrofes há duas linhas só de números. A primeira, “1,2,3,4,2,2,3,4”, lembra um músico contando o compasso. A segunda, “4,3,2,2,4,3,2,1”, é a mesma sequência de trás para a frente.",
      "A frase que abre o texto volta no meio, como refrão. As rimas ficam quase todas na última estrofe, que começa com “A culpa não é minha” e termina querendo que o tempo passe mais devagar.",
    ],
  },

  {
    slug: "passou",
    titulo: "Passou!",
    data: "13 de março de 2017",
    texto: `O silêncio grita como a morte,
Surdo, você.
Foge, FOge, FOGe, FOGE, eu.
Narciso perdeu seu espelho
Mergulho no fundo do meu ser.

Vagões cheios de gente
Tempo perdido.
Tudo em vão.
Desperdício de alegria.
Hoje eu choro mas amanhã passou.
Acho que perdi o meu trem.
Tudo passageiro,
Inclusive.
Eu`,
    analise: [
      "Em duas estrofes sem rima, o tempo vai embora como um trem. Passam “Vagões cheios de gente”, a pessoa acha que perdeu o seu, e tudo acaba em “passageiro”, palavra que vale para o que dura pouco e para quem viaja. O “Eu” da última linha, sozinho, entra nessa conta.",
      "O começo fala de fuga. No terceiro verso, a palavra foge aparece quatro vezes, sempre com uma letra maiúscula a mais, até virar “FOGE”, como uma voz que sobe. Em seguida vem Narciso, personagem da mitologia grega que se apaixonou pelo próprio reflexo. Aqui ele perdeu o espelho, e o mergulho é “no fundo do meu ser”.",
    ],
  },

  {
    slug: "odio",
    titulo: "Ódio",
    data: "11 de janeiro de 2012",
    texto: `Severino, tu és tão grande!
Como o imenso sertão,
Que abrange aqueles que estão à margem,
Não dos rios,
Mas do desespero.

Desespero esse que gera vida,
Mesmo em meio a morte de milhões de severinos, tu encontras a saída.

O Rio, que mesmo sujo salva aquele irmão que não tem nada para odiar.

Eu contudo,
Vagando moribundo.
Olho para ti e odeio odiar,
O ódio me assola.
Pois mesmo sem ninguém lhe estender a mão,
Tu não paras de caminhar.`,
    analise: [
      "Alguém tomado pelo ódio olha para Severino e o admira. O nome lembra Morte e Vida Severina, de João Cabral de Melo Neto, em que um retirante foge da seca seguindo um rio até o Recife. Aqui também ele vale por muitos, os “milhões de severinos”.",
      "As três primeiras estrofes falam dele e vão encurtando, de cinco versos para dois e depois um. Nelas o desespero tem margem, como um rio, e o rio, “mesmo sujo”, salva um irmão que não tem o que odiar. O “Eu” só aparece na quarta, “Vagando moribundo”, e diz que odeia odiar. Os dois últimos versos voltam a Severino, que continua andando sem que ninguém lhe dê a mão.",
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // MODELO — copie daqui para baixo, cole acima e troque o conteúdo.
  //
  // {
  //   slug: "nome-do-poema",
  //   titulo: "Nome do poema",
  //   data: "2026",
  //   texto: `primeiro verso
  // segundo verso`,
  // },
  // ─────────────────────────────────────────────────────────────────
];

/** Um poema pelo endereço. `undefined` se o slug não existir. */
export function getPoema(slug: string): Poema | undefined {
  return POEMAS.find((p) => p.slug === slug);
}

/**
 * Só os poemas que já têm leitura crítica escrita.
 *
 * São esses que ganham página própria em `/poemas/<slug>`. Um poema sem
 * análise continua aparecendo na listagem — o que ele não tem é página
 * separada, porque uma página que só repete o que a listagem já mostra é
 * conteúdo duplicado, e o Google trata isso como ruído.
 */
export const POEMAS_COM_ANALISE = POEMAS.filter((p) => (p.analise?.length ?? 0) > 0);

/** Poema anterior e seguinte na ordem da página, entre os que têm análise. */
export function vizinhos(slug: string) {
  const i = POEMAS_COM_ANALISE.findIndex((p) => p.slug === slug);
  if (i === -1) return { anterior: undefined, proximo: undefined };
  return {
    anterior: POEMAS_COM_ANALISE[i - 1],
    proximo: POEMAS_COM_ANALISE[i + 1],
  };
}
