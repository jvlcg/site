# Antes de mexer neste repositório

Site de um médico em exercício. Leia isto inteiro antes da primeira alteração —
são poucas páginas, e cada item aqui é uma armadilha que já custou retrabalho ou
que tem consequência fora do código.

O `README.md` explica como rodar e operar. Este arquivo explica o que **não**
fazer, e por quê.

Havia também um `COLABORACAO.md`, que dividia o repositório entre dois agentes —
um cuidava do visual, outro do back end — e dizia como os dois combinavam as
coisas pelo corpo do PR. **Agora é um só.** O arquivo saiu, e o que ele tinha de
próprio (o orçamento de desempenho, e onde dá para mexer sem quebrá-lo) está no
item 7 aqui. Se um PR antigo ou um commit do histórico citar aquele arquivo, é
este que ele quer dizer.

---

## 1. A restrição que manda em tudo: publicidade médica

Este não é um site institucional comum. O que ele publica está sujeito às normas
de publicidade médica do CFM, e o CRM do médico responde por elas.

**Nunca adicione, nem "melhore" o texto para incluir:**

- superlativo ou autopromoção — "o melhor", "referência em", "líder", "exclusivo"
- promessa de resultado, cura ou garantia terapêutica
- preço de consulta, desconto, promoção ou "primeira consulta grátis"
- **depoimento, avaliação, nota ou estrela de paciente** (ver item 2)
- foto de antes e depois
- alegação de especialidade — o médico **não tem RQE**; tudo é "área de atuação"

**Nunca remova:** o nome completo e o `CRM-GO 38508` do rodapé, nem o aviso de
conteúdo educativo no rodapé dos artigos.

Ao escrever conteúdo clínico, assuma que é material educativo que não substitui
consulta, e escreva assim.

## 2. As avaliações do Google foram removidas de propósito

`lib/google-reviews.ts` existe, funciona e **não é usado pelo site público**.
Isso não é código esquecido.

A home já exibiu nota, estrelas, textos de avaliações com nome do autor e
`aggregateRating` no Schema. Foi removido por conformidade. O raciocínio está em
`components/ui/GoogleReviews.tsx` e no `README.md`.

Religar é decisão do médico com o CRM-GO. Não é uma melhoria de SEO a ser feita
por iniciativa própria, por mais que as estrelas no Google sejam tentadoras.

## 3. `origem: soro` no frontmatter não quer dizer mais nada

Oitenta e um dos artigos em `content/artigos/*.mdx` têm `origem: soro` no
frontmatter. **Isso é histórico, não um aviso.**

A marca existia porque um robô (`scripts/sync-soro.mjs`, rodando de 15 em 15
minutos) buscava os textos na plataforma Soro e sobrescrevia esses arquivos —
editar à mão ali durava até a próxima execução, e isso aconteceu duas vezes:
tags escritas à mão voltaram a `[]`, e uma descrição encurtada voltou ao tamanho
antigo, ambas na mesma madrugada.

Em dezembro de 2026 o médico deixou de usar a Soro. O robô e o fluxo que o
chamava saíram do repositório. **Hoje todos os artigos são escritos à mão e
nenhum é sobrescrito por nada.** Pode editar qualquer `.mdx`.

Para escrever ou rever um artigo, siga `.claude/skills/artigo-do-blog/`: tem o
passo a passo, o jeito do texto e a pauta. As fontes ficam em `referencias:` no
frontmatter e aparecem na página e no Schema. A foto de capa entra por
`npm run capa`, com o crédito, que o CFM exige.

Duas coisas ainda valem:

- a marca pode sair do frontmatter de um artigo quando ele for editado, mas não
  vale um commit que mexa em 81 arquivos só para limpar metadado morto;
- `scripts/categorias.mjs` continua vivo e é de onde `npm run verificar-categorias`
  tira a lista de categorias válidas. A classificação por palavra-chave que está
  lá dentro não roda mais sozinha; serve de referência de qual categoria usar.

## 4. Coisas que parecem defeito e não são

| parece | é |
|---|---|
| `alt=""` nas capas de aula (`components/cursos/Capa.tsx`) | **correto.** A imagem fica ao lado do próprio título; com texto alternativo o leitor de tela anunciaria a mesma frase duas vezes |
| a cena 3D dos heróis só monta depois que o visitante mexe o mouse, rola ou toca | **é o portão que sustenta o site.** `components/three/` não é código morto: `ThreeScene` está em `app/page.tsx` e no `PageHero` (também estava na antiga página de cannabis medicinal, removida). Montada de imediato, ela leva o bloqueio da thread principal de 163 ms para **12.518 ms** — praticamente todo o custo do site. Adiar só para depois do `load` já foi tentado: o desktop caiu de 97 para 59. Até o gesto, o que aparece é o degradê animado de `lib/fundos.ts` |
| nenhum `filter: blur()` nas camadas de fundo | **medido.** Três desfoques de tela cheia custaram 16 pontos de Lighthouse (97→81 desktop, 78→63 celular) |
| títulos de artigo acima de 60 caracteres | **tolerado de propósito.** É manchete escrita pelo médico; encurtar piora o site para quem lê. Só os rótulos de página de serviço foram encurtados |
| nenhuma página de cannabis medicinal, nem item de menu, mesmo com artigos sobre o tema no blog | **decisão do médico (dez/2026): CRM e CFM estão fiscalizando a publicidade desse tema.** A menção sobrou em `/clinica-medica` (um serviço) e em `/sobre` (uma frase em primeira pessoa), e em nenhum outro lugar: sem rótulo no menu, sem `availableService` no Schema, sem grupo em `lib/auto-links.ts`, sem entrada em `content/paginas.ts`. `/cannabis-medicinal` e `/medicina-endocanabinoide` dão 301 para `/clinica-medica`. **Não repor nada disso sem ele pedir** |

## 5. Como medir sem se enganar

Três erros se repetiram nesta base. Evite-os:

**`getComputedStyle` mente sobre animação composta pela GPU.** Devolve a matriz
identidade mesmo com a animação rodando. Use
`elemento.getAnimations({ subtree: true })`, que dá o estado real.

**`textContent` não é o nome acessível.** Um link que envolve
`<img alt="Fachada da clínica">` não tem texto e **tem** nome. Leia a árvore de
acessibilidade: `locator.ariaSnapshot()` (`page.accessibility.snapshot()` foi
removida do Playwright e quebrava o script).

**Conferir o repositório não basta.** O pior problema de conformidade deste site
— depoimentos de pacientes publicados na home — passou por uma revisão que
procurou "depoimento" no código-fonte. Os textos vinham de uma API em tempo de
execução. **Confira o HTML servido.**

## 6. Conferências automáticas

Rode depois de mudanças visuais ou de conteúdo. Cada uma existe por causa de um
defeito que passou:

```
npm run verificar-links            links internos (3.700+)
npm run verificar-fundos           um fundo próprio por página, desktop e 390px
npm run verificar-categorias       classificação dos artigos
npm run verificar-artigos          capa com crédito, fontes, regras do CFM e frase pronta
npm run verificar-metadados        título, descrição, canonical, h1, JSON-LD
npm run verificar-acessibilidade   teclado, foco visível, leitor de tela
```

Precisam de `npm run build` antes, e do Playwright instalado na máquina (não é
dependência do projeto, de propósito — a Vercel não deve baixar um navegador a
cada build).

## 7. Onde dá para melhorar, e com qual folga

Os itens acima são limites. Este é o espaço livre, que é maior — e vale dizer
onde ele está, porque é fácil gastar desempenho sem perceber e deixar intocado o
que melhoraria a aparência de graça.

**Território sem custo nenhum de runtime:** tipografia, escala, espaçamento,
hierarquia, estados de foco, contraste, microcópia, ordem dos blocos na página.
É onde quase todo ganho real de aparência deste site ainda está.

**Animação:** `transform` e `opacity` são compostas pela GPU e saem de graça.
Animar `width`, `height`, `top`, `box-shadow` ou `filter` força layout ou pintura
a cada quadro — é o mesmo erro do `blur` do item 4, em outra roupa.

**Movimento reduzido é honrado em treze arquivos.** `prefers-reduced-motion` não
é enfeite de acessibilidade aqui, é parte do contrato. Animação nova respeita.

**O CLS está em 0,000 em todas as páginas.** Qualquer coisa que entre depois do
primeiro quadro precisa de espaço reservado antes.

**Há folga de desempenho, e ela foi comprada.** LCP medido entre 0,38 s e 1,66 s
no desktop, e entre 0,66 s e 1,63 s no celular com CPU 4× mais lenta. Essa folga
é o que sobrou depois do portão da cena 3D. Dá para gastar — sabendo que está
gastando.

**`lib/fundos.ts` é o chão de todo mundo.** Decide o fundo de cada página: 21
variações e 6 desenhos, distribuídos por ângulo áureo (137,5°) para que páginas
vizinhas no menu não fiquem parecidas. É também o que aparece enquanto a cena 3D
não montou. Estender é bem-vindo; qualquer mudança aqui passa no
`npm run verificar-fundos`.

**O visual foi simplificado de propósito (dez/2026).** O médico pediu para tirar
o "ar de site feito por IA". Não reponha, por mais que pareça melhoria:

- rótulo pequeno em caixa-alta espaçada acima de cada título (só o `PageHero`
  tem rótulo, em texto comum)
- palavra do título em degradê ou em outra cor
- vidro fosco, brilho, inclinação no mouse, canto muito redondo, seta em botão
- número gigante atrás do texto, selo flutuando sobre foto, ícone em todo cartão
- cartão onde uma lista separada por fios resolve
- uma cor para cada item do menu
- faixa com foto apagada no fundo
- brilho que segue o mouse, botão que se mexe, palavra que acende ao rolar

Cores, cantos e fontes saem dos tokens no topo de `app/globals.css`. Títulos em
Newsreader, texto em Source Sans 3 (`display: "optional"` no texto é medido).
As classes das fontes ficam no `<html>`: no `<body>`, elas não funcionam.

**Uma grade só.** O médico pediu o site organizado e simétrico. Toda seção usa
a margem do topo da página (`mx-auto max-w-7xl px-5 sm:px-8`), alinhada à
esquerda; texto corrido ganha `max-w-3xl` lá dentro, sem recentralizar. O resto
sai destas peças, e não de uma nova por página:

- `SecaoDupla`: título à esquerda, conteúdo à direita
- `ListaDeFios`: itens do mesmo peso, separados por fios
- `.botoes`: dois botões juntos, da mesma largura no celular
- `mt-28` entre seções, e no máximo uma faixa de cor (`--faixa`) por página
- título em `font-medium`; nenhum texto abaixo de 0,8 rem

**Fotos da clínica não são cortadas.** Medidas reais em `lib/gallery.ts`, e
`Triptico` ou `PhotoGallery` para mostrar. Três delas passaram meses gravadas de
lado. Ao trocar uma foto, troque o nome do arquivo: a Vercel guarda a versão
otimizada pelo endereço, e com o mesmo nome a antiga continua no ar.

## 8. Ações irreversíveis

**`CADASTRO_CHAVE` nunca pode mudar.** Os cadastros de pacientes são cifrados com
ela. Trocar a variável torna todos os registros existentes permanentemente
ilegíveis. Não há recuperação.

**Nunca escreva dados de teste no banco de produção.**

**Segredos de produção são só de Produção.** As URLs de Preview da Vercel são
públicas; um segredo marcado para Preview expõe dado real de paciente.

`VAPID_PRIVATE_KEY` vive só nos GitHub Secrets. `CADASTRO_CHAVE` vive só na Vercel.

## 9. Publicação

`main` faz deploy automático na Vercel para `drjosevictor.com`. Não há etapa de
aprovação: o que entra em `main` vai ao ar.

Branch de trabalho, PR, e só então merge. **Não mergeie sem o médico pedir** —
o merge é a publicação.
