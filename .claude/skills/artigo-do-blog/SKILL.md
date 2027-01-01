---
name: artigo-do-blog
description: Escrever ou melhorar um artigo do blog do Dr. José Victor (content/artigos/*.mdx) com fontes verificadas, texto natural e dentro das regras do CFM. Use para o artigo do dia, para rever um artigo antigo ou para escolher a próxima pauta.
---

# Artigo do blog

O texto sai com o nome e o CRM de um médico em exercício. Errar um número aqui é
pior do que não publicar. Leia também o item 1 do `AGENTS.md`.

## Passo a passo

1. Pegue o primeiro item sem marca de `pauta.md`. Confira em `content/artigos/`
   se já não existe artigo que responda à mesma pergunta; se existir, melhore
   aquele em vez de criar outro.
2. Procure as fontes **antes** de escrever: diretriz brasileira da sociedade da
   área, Ministério da Saúde ou CFM; depois revisões e ensaios grandes no
   PubMed. De 3 a 6 por artigo; mais do que isso, só se cada uma sustenta um
   trecho próprio.
3. Abra cada fonte e confirme título, autores, ano, DOI e **cada número** que
   vai para o texto. O que não deu para confirmar não entra. Nunca cite de
   memória e nunca invente referência.
4. Escreva. Modelo de estrutura: `content/artigos/pre-diabetes-o-que-fazer.mdx`.
5. Ponha a capa com `npm run capa`. Ver "Capa", abaixo.
6. Marque o item da pauta com `[x]`.
7. `npm run verificar-artigos`, `npm run build`, `npm run verificar-links`,
   `npm run verificar-metadados` e `npm run verificar-categorias`.
8. Commit, push e PR para o médico ler. **Nunca faça merge**: o merge publica.

No corpo do PR, em português simples: o que o artigo diz em duas linhas, as
fontes, a foto escolhida, os pontos que pedem o olho clínico dele e um convite
para acrescentar uma frase própria.

## Frontmatter

`title`, `description` (até 155 caracteres), `date` ou, em artigo revisto,
`updated`; `category` (uma das de `scripts/categorias.mjs`), `tags`, `faq` com 4
ou 5 perguntas e `referencias` com `texto` e `url`. Não use `image`: a capa fica
em `content/capas.json`, e a imagem de compartilhamento é gerada no build.

## Capa

Todo artigo tem foto. Ela aparece no blog, na home, no alto do artigo e no
resultado do Google.

- Fotografia de verdade. Ilustração e imagem gerada por computador, não.
- Uma cena do dia a dia ligada ao assunto: a linguiça na churrasqueira do ácido
  úrico, a mão no despertador da insônia. Médico sorrindo de braços cruzados não
  diz nada sobre o texto.
- **Artigo sobre doença não leva rosto reconhecível.** Use pessoa de costas ou
  de longe, mãos, objeto, comida: a foto não pode sugerir que alguém ali tem
  aquela doença.
- Sem antes e depois, sem marca de remédio e sem folha ou frasco de cannabis.
  Artigo desse tema também não leva foto do consultório.
- Não repita foto nem modelo de outro artigo.
- Olhe os detalhes: crachá com nome, formulário em outro idioma, tela legível.
  O Pixnio publica boa parte das fotos espelhada. Confira letreiro, relógio e
  botão de camisa; se estiver virada, acrescente `--espelhar` ao comando.
- Bancos que servem: Nappy (nappy.co), Pixnio (pixnio.com, que mistura imagem
  gerada por computador: descarte essas) e o do CDC (phil.cdc.gov). Os outros
  conhecidos recusam consulta automática. A lista fica em
  `scripts/bancos-de-imagem.mjs`.
- Abra a foto antes de escolher, e o arquivo cortado antes do commit.

```
npm run capa -- <slug> <foto> --alt "o que se vê na foto" \
  --banco Nappy --url https://nappy.co/photo/… --autor "Nome" --foco 50,30
```

O crédito na página sai desses campos e é obrigatório para foto de banco
(Resolução CFM 2.336/2023, art. 14, II, "h"). `--foco` é o ponto que não pode
sair do corte. Para trocar uma capa, rode de novo: o arquivo ganha outro nome.

## Como o texto deve soar

Um médico explicando para alguém inteligente que não é da área.

- O primeiro parágrafo responde à pergunta do título. Quem parar ali já leva o
  essencial, e é o trecho que buscadores e assistentes citam.
- Fatos concretos: valores, prazos, doses de exercício, o que levar à consulta.
- Frases de tamanhos variados. Parágrafo curto quando a ideia é curta.
- Subtítulo diz algo. "Quais números definem pré-diabetes", e não "Entendendo".
- Tabela para comparar faixas, com no máximo três colunas: no celular a quarta
  fica fora da tela, e costuma ser a do "o que fazer". Lista só quando os itens
  são mesmo uma lista.
- Diga o que ainda não se sabe e o que não funciona.
- Feche com um próximo passo prático, não com um resumo do que foi dito.

Evite, porque soa a texto de máquina e não informa:

- "não é apenas X, é Y", trincas de adjetivos, "é importante ressaltar",
  "vale lembrar", "no mundo de hoje", "em resumo", "jornada", "desvendar"
- travessão no lugar de ponto ou vírgula
- a mesma frase de efeito em mais de um artigo
- subtítulos todos no mesmo molde

**Naturalidade não é encenação.** Não invente paciente, caso, opinião ou
experiência do médico ("no meu consultório vejo..."). Se um exemplo for
fictício, o texto diz que é. A voz pessoal quem acrescenta é ele, na revisão.

## O que não pode

- superlativo, promessa de resultado, cura, preço, depoimento, antes e depois
- "especialista" ou qualquer alegação de especialidade: o médico não tem RQE
- dose de remédio para a pessoa tomar por conta própria, ou frase que substitua
  a consulta
- **artigo novo sobre cannabis ou canabidiol, ou menção ao tema de passagem.**
  Os que já existem na categoria "Cannabis medicinal" não devem ser mexidos até
  o médico decidir. Nos de outras categorias, tire a menção ao revisá-los.

Todo artigo sobre sintoma diz quando procurar pronto-socorro ou o SAMU (192),
com essas palavras. "Procure um médico" não serve para sinal de emergência.

Regra de receita, atestado e documento médico muda: confira na lei, na Anvisa ou
no CFM antes de repetir um prazo.

## Rever artigo antigo

Escolha os que ainda não têm `referencias:`, fora da categoria "Cannabis
medicinal". Mantenha o slug, o título e a `date`; ponha `updated`. Preserve o
que está bom: a revisão acrescenta fonte, resposta direta, perguntas e dados, e
corta repetição. Pode tirar `origem: soro` do arquivo que editar.
Se dois artigos respondem à mesma pergunta, junte, redirecione o antigo em
`next.config.ts` e corrija os links internos que apontavam para ele.
