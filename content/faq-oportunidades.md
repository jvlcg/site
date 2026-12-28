# Oportunidades para o FAQ — 2026-12-28

Relatório gerado automaticamente por `scripts/faq-oportunidades.mjs`. **Nada aqui está no ar.**
Para publicar uma pergunta, copie o bloco correspondente para `lib/chat-faq.ts`.
Perguntas com `soPagina: true` aparecem só na página do FAQ; sem esse campo, aparecem também no chat.

Situação atual: **37 perguntas** no site (26 também no chat), **86 artigos** publicados.

## 1. Perguntas já respondidas nos artigos e ausentes do FAQ

São as candidatas mais seguras: o texto já foi escrito e revisado para o artigo.

### Com que frequência devo fazer check-up?
Origem: `content/artigos/check-up-o-que-realmente-vale.mdx` — Check-up: o que realmente vale a pena fazer (e o que é exagero)

```ts
{
  categoria: "Tratamentos", // confira a categoria
  q: "Com que frequência devo fazer check-up?",
  a: "Não existe um intervalo único para todos. A periodicidade depende da idade, do histórico pessoal e familiar e dos fatores de risco. Para muitos adultos saudáveis, uma avaliação anual é suficiente; para outros, o intervalo pode ser diferente. Isso é definido na consulta.",
  soPagina: true,
},
```

### Fazer mais exames é sempre melhor?
Origem: `content/artigos/check-up-o-que-realmente-vale.mdx` — Check-up: o que realmente vale a pena fazer (e o que é exagero)

```ts
{
  categoria: "Tratamentos", // confira a categoria
  q: "Fazer mais exames é sempre melhor?",
  a: "Não. Exames sem indicação podem gerar resultados falso-positivos, levar a investigações desnecessárias e causar ansiedade. Um bom check-up é direcionado, não uma lista genérica igual para todos.",
  soPagina: true,
},
```

### Dor muscular depois do treino é sempre normal?
Origem: `content/artigos/dor-no-treino-quando-investigar.mdx` — Dor no treino: quando é normal e quando você precisa investigar

```ts
{
  categoria: "Tratamentos", // confira a categoria
  q: "Dor muscular depois do treino é sempre normal?",
  a: "A dor muscular tardia (aquela que aparece 24 a 48 horas após um treino intenso ou novo) costuma ser benigna e passageira. Já a dor que surge durante o movimento, é localizada em uma articulação, ou persiste por vários dias merece avaliação.",
  soPagina: true,
},
```

### Posso continuar treinando com dor?
Origem: `content/artigos/dor-no-treino-quando-investigar.mdx` — Dor no treino: quando é normal e quando você precisa investigar

```ts
{
  categoria: "Tratamentos", // confira a categoria
  q: "Posso continuar treinando com dor?",
  a: "Depende do tipo de dor. Desconforto muscular leve geralmente permite ajuste de carga. Dor articular, com inchaço, travamento ou que piora progressivamente é sinal para parar e procurar avaliação antes de seguir.",
  soPagina: true,
},
```

### Tomar remédio para dormir é a primeira opção?
Origem: `content/artigos/insonia-quando-investigar-e-tratar.mdx` — Insônia: quando é hora de investigar e tratar de verdade

```ts
{
  categoria: "Tratamentos", // confira a categoria
  q: "Tomar remédio para dormir é a primeira opção?",
  a: "Não. A primeira linha de tratamento para a insônia crônica é comportamental (higiene do sono e terapia cognitivo-comportamental para insônia). Medicações têm papel em situações específicas, por tempo definido e sob acompanhamento — nunca como solução automática.",
  soPagina: true,
},
```

### Quantas horas de sono são normais?
Origem: `content/artigos/insonia-quando-investigar-e-tratar.mdx` — Insônia: quando é hora de investigar e tratar de verdade

```ts
{
  categoria: "Tratamentos", // confira a categoria
  q: "Quantas horas de sono são normais?",
  a: "A maioria dos adultos precisa de 7 a 9 horas, mas há variação individual. Mais importante que o número é a qualidade do sono e como você se sente durante o dia.",
  soPagina: true,
},
```

### O sistema endocanabinoide só existe em quem usa cannabis?
Origem: `content/artigos/sistema-endocanabinoide-o-que-e.mdx` — Sistema endocanabinoide: o que é e por que ele importa para a sua saúde

```ts
{
  categoria: "Tratamentos", // confira a categoria
  q: "O sistema endocanabinoide só existe em quem usa cannabis?",
  a: "Não. O sistema endocanabinoide é parte natural do corpo humano e funciona independentemente de qualquer uso de cannabis. Ele produz seus próprios mensageiros químicos, chamados endocanabinoides.",
  soPagina: true,
},
```

### Todo mundo pode fazer tratamento com canabinoides?
Origem: `content/artigos/sistema-endocanabinoide-o-que-e.mdx` — Sistema endocanabinoide: o que é e por que ele importa para a sua saúde

```ts
{
  categoria: "Tratamentos", // confira a categoria
  q: "Todo mundo pode fazer tratamento com canabinoides?",
  a: "Não. A indicação depende de avaliação médica individual, do diagnóstico, dos tratamentos já realizados e do perfil de risco. A existência do sistema no corpo não significa que a suplementação externa seja indicada para todos.",
  soPagina: true,
},
```

### A teleconsulta tem a mesma validade da consulta presencial?
Origem: `content/artigos/telemedicina-como-funciona-consulta-online.mdx` — Telemedicina: como funciona uma consulta médica online de verdade

```ts
{
  categoria: "Tratamentos", // confira a categoria
  q: "A teleconsulta tem a mesma validade da consulta presencial?",
  a: "Sim. A telemedicina é regulamentada no Brasil pelo Conselho Federal de Medicina e segue os mesmos deveres éticos da consulta presencial, incluindo sigilo, registro em prontuário e responsabilidade do médico.",
  soPagina: true,
},
```

### A receita emitida online é aceita na farmácia?
Origem: `content/artigos/telemedicina-como-funciona-consulta-online.mdx` — Telemedicina: como funciona uma consulta médica online de verdade

```ts
{
  categoria: "Tratamentos", // confira a categoria
  q: "A receita emitida online é aceita na farmácia?",
  a: "Sim. As prescrições são emitidas com assinatura digital certificada (padrão ICP-Brasil) e podem ser validadas eletronicamente por qualquer farmácia do país.",
  soPagina: true,
},
```


## 2. Assuntos publicados sem pergunta correspondente

- **Autorização Anvisa para importar canabidiol** (`autorizacao-anvisa-importar-canabidiol`) — sem cobertura para: canabidiol
- **Avaliação médica antes de começar academia** (`avaliacao-medica-antes-de-comecar-academia`) — sem cobertura para: exercício
- **Canabidiol ajuda na insônia? O que diz a ciência** (`canabidiol-ajuda-na-insonia`) — sem cobertura para: canabidiol
- **Canabidiol causa dependência? Entenda os riscos** (`canabidiol-causa-dependencia`) — sem cobertura para: canabidiol
- **Canabidiol interage com remédio? Entenda os riscos** (`canabidiol-interage-com-remedio`) — sem cobertura para: canabidiol, sonolência
- **Canabidiol para ansiedade: quando considerar?** (`canabidiol-para-ansiedade`) — sem cobertura para: canabidiol
- **Canabidiol para dor crônica: quando considerar?** (`canabidiol-para-dor-cronica`) — sem cobertura para: canabidiol
- **Canabidiol para enxaqueca funciona mesmo?** (`canabidiol-para-enxaqueca`) — sem cobertura para: canabidiol
- **Canabidiol para fibromialgia pode ajudar?** (`canabidiol-para-fibromialgia`) — sem cobertura para: fibromialgia, canabidiol
- **Canabidiol precisa de receita médica no Brasil?** (`canabidiol-precisa-de-receita-medica`) — sem cobertura para: canabidiol
- **Canabidiol versus opioides crônicos na dor** (`canabidiol-versus-opioides-cronicos`) — sem cobertura para: canabidiol
- **Cannabis medicinal legalizada no Brasil?** (`cannabis-medicinal-legalizada-no-brasil`) — sem cobertura para: canabidiol
- **Caso clínico de dor lombar e decisão clínica** (`caso-clinico-de-dor-lombar`) — sem cobertura para: lesão
- **Causas de cansaço constante e quando investigar** (`causas-de-cansaco-constante`) — sem cobertura para: sonolência, dormir
- **Check-up médico: o que avaliar além dos exames** (`check-up-medico-o-que-avaliar`) — sem cobertura para: exercício
- **Check-up para quem treina: o que avaliar** (`check-up-para-quem-treina`) — sem cobertura para: exercício
- **Colesterol alto: o que fazer com segurança** (`colesterol-alto-o-que-fazer`) — sem cobertura para: exercício
- **Como conseguir receita de canabidiol com segurança** (`como-conseguir-receita-de-canabidiol`) — sem cobertura para: canabidiol
- **Como investigar dor persistente com segurança** (`como-investigar-dor-persistente`) — sem cobertura para: dor persistente
- **Como melhorar performance no treino com segurança** (`como-melhorar-performance-no-treino`) — sem cobertura para: performance
- **Como retomar exercícios após dor com segurança** (`como-retomar-exercicios-apos-dor`) — sem cobertura para: exercício
- **Como voltar a treinar após lesão com segurança** (`como-voltar-a-treinar-apos-lesao`) — sem cobertura para: lesão, exercício
- **Creatina faz mal ao rim? O que diz a ciência** (`creatina-faz-mal-ao-rim`) — sem cobertura para: lesão
- **Diferença entre CBD e THC na prática clínica** (`diferenca-entre-cbd-e-thc`) — sem cobertura para: canabinoides
- **Dor após treino é normal? Saiba diferenciar** (`dor-apos-treino-e-normal`) — sem cobertura para: exercício, lesão
- **Dor lombar em quem treina: é hora de investigar?** (`dor-lombar-em-quem-treina`) — sem cobertura para: exercício, lesão
- **Dor muscular após treino: quando se preocupar?** (`dor-muscular-apos-treino-quando-se-preocupar`) — sem cobertura para: lesão, exercício
- **Dor muscular versus lesão esportiva: sinais de alerta** (`dor-muscular-versus-lesao-esportiva`) — sem cobertura para: lesão, exercício
- **Dor no joelho ao correr: quando investigar?** (`dor-no-joelho-ao-correr`) — sem cobertura para: exercício, lesão
- **Dor no treino: quando é normal e quando você precisa investigar** (`dor-no-treino-quando-investigar`) — sem cobertura para: lesão, performance
- **Efeitos colaterais do canabidiol na prática** (`efeitos-colaterais-do-canabidiol`) — sem cobertura para: canabidiol
- **Emagrecimento com acompanhamento médico seguro** (`emagrecimento-com-acompanhamento-medico-seguro`) — sem cobertura para: exercício
- **Quando pedir exames hormonais masculinos?** (`exames-hormonais-masculinos`) — sem cobertura para: performance
- **Guia de avaliação endocanabinoide na consulta** (`guia-avaliacao-endocanabinoide`) — sem cobertura para: canabidiol, canabinoides
- **Guia para dor no treino sem ignorar sinais** (`guia-para-dor-no-treino`) — sem cobertura para: exercício
- **Hábitos para sono reparador que funcionam** (`habitos-para-sono-reparador`) — sem cobertura para: dormir, sonolência
- **Insônia crônica: tratamento sem remédio** (`insonia-cronica-tratamento-sem-remedio`) — sem cobertura para: dormir, sonolência
- **Quando o laudo médico para cultivo domiciliar é indicado** (`laudo-medico-para-cultivo-domiciliar`) — sem cobertura para: canabinoides
- **Medicina endocanabinoide em Goiânia: quando considerar** (`medicina-endocanabinoide-goiania`) — sem cobertura para: canabinoides
- **Medicina esportiva para treinar com segurança** (`medicina-esportiva-treinar-seguranca`) — sem cobertura para: exercício
- **Quando procurar médico do esporte em Goiânia?** (`medico-do-esporte-goiania`) — sem cobertura para: exercício, lesão
- **Quando procurar médico para dor crônica?** (`medico-para-dor-cronica`) — sem cobertura para: exercício
- **Quando buscar médico prescritor de cannabis medicinal** (`medico-prescritor-cannabis-medicinal`) — sem cobertura para: canabidiol
- **Melhores estratégias para dor crônica na prática** (`melhores-estrategias-para-dor-cronica`) — sem cobertura para: dormir
- **Melhores exames para check-up com critério** (`melhores-exames-para-check-up`) — sem cobertura para: exercício
- **Novas evidências canabinoides e decisões clínicas** (`novas-evidencias-canabinoides-decisoes-clinicas`) — sem cobertura para: canabinoides, canabidiol
- **Quando procurar médico por insônia persistente?** (`quando-procurar-medico-por-insonia`) — sem cobertura para: dormir, sonolência
- **Quanto tempo o canabidiol faz efeito no corpo?** (`quanto-tempo-canabidiol-faz-efeito`) — sem cobertura para: canabidiol, sonolência
- **Quem pode prescrever canabidiol no Brasil?** (`quem-pode-prescrever-canabidiol`) — sem cobertura para: canabidiol
- **Regulação da cannabis medicinal no Brasil** (`regulacao-cannabis-medicinal-brasil`) — sem cobertura para: canabidiol
- **Sintomas de overtraining que pedem atenção** (`sintomas-de-overtraining`) — sem cobertura para: exercício, performance
- **Sintomas de resistência à insulina: o que observar** (`sintomas-de-resistencia-a-insulina`) — sem cobertura para: sonolência, exercício
- **Sistema endocanabinoide: o que é e por que ele importa para a sua saúde** (`sistema-endocanabinoide-o-que-e`) — sem cobertura para: sistema endocanabinoide, canabinoides

## 3. Cobertura por categoria

| Categoria | Perguntas | Também no chat |
| --- | ---: | ---: |
| Sobre | 5 | 3 |
| Consultório | 6 | 4 |
| Telemedicina | 6 | 5 |
| Agendamento | 9 | 7 |
| Tratamentos | 11 | 7 |

_Ordenado da menor para a maior cobertura._

## 4. Perguntas sugeridas

Rascunhos gerados por IA a partir das lacunas acima. **Leia e edite antes de usar** —
o texto sai com o nome e o CRM do médico.

### Preciso fazer exames antes de começar a treinar na academia ou aumentar minha atividade física?
_Por que agora:_ Blog trata avaliação pré-treino em profundidade, mas FAQ não oferece resposta rápida para dúvida comum antes do agendamento — lacuna de alto impacto para pacientes ativos.

```ts
{
  categoria: "Tratamentos",
  q: "Preciso fazer exames antes de começar a treinar?",
  full: "Preciso fazer exames antes de começar a treinar na academia ou aumentar minha atividade física?",
  a: "Uma avaliação médica antes de iniciar exercícios regulares ajuda a identificar riscos que você pode não perceber, como problemas de pressão, ritmo cardíaco ou articulações. Isso permite estruturar um treino seguro e adaptado ao seu contexto.\n\nO tipo e a necessidade de exames dependem da sua idade, histórico pessoal e familiar, sintomas atuais e intensidade planejada. Não existe uma fórmula única — cada pessoa precisa de uma avaliação individualizada que considere esses fatores com cuidado.",
  cta: true,
},
```

### Como saber quando uma dor persistente merece investigação médica e quais sinais indicam que não devo ignorar?
_Por que agora:_ Blog explora investigação de dor persistente, mas FAQ não responde dúvida prática sobre 'quando procurar' — paciente com dor crônica antes de agendar precisa dessa clareza.

```ts
{
  categoria: "Tratamentos",
  q: "Como investigar dor que não passa?",
  full: "Como saber quando uma dor persistente merece investigação médica e quais sinais indicam que não devo ignorar?",
  a: "Dor persistente — aquela que ultrapassa semanas ou meses — exige avaliação médica para identificar a causa e evitar agravamentos. Sinais de alerta incluem dor que piora progressivamente, afeta seu sono ou rotina, vem acompanhada de outros sintomas (inchaço, formigamento, fraqueza) ou não melhora com repouso.\n\nUma avaliação clínica organiza a investigação, ajuda a diferenciar sobrecarga de lesão real e orienta um plano seguro. Quanto mais cedo você busca avaliação, melhor o cuidado.",
  cta: true,
},
```

### Como saber se posso retomar o exercício depois de uma lesão ou período de pausa por dor? Preciso de liberação médica?
_Por que agora:_ Blog tem múltiplos artigos sobre volta ao treino após lesão, mas FAQ não trata diretamente dessa dúvida — paciente ativo com histórico de lesão hesita ao agendar sem essa resposta.

```ts
{
  categoria: "Consultório",
  q: "Posso voltar a treinar após uma lesão ou dor prolongada?",
  full: "Como saber se posso retomar o exercício depois de uma lesão ou período de pausa por dor? Preciso de liberação médica?",
  a: "Retomar exercício após lesão ou pausa exige critério clínico para evitar retraumatização. Uma avaliação médica ajuda a identificar se a estrutura já se recuperou, se há limitações que precisam de adaptação e qual progressão de carga é segura para você neste momento.\n\nO retorno não é 'tudo ou nada' — geralmente envolve ajustes de intensidade, amplitude e tipo de exercício. Ter um plano claro reduz o risco de nova lesão e acelera o progresso real.",
  cta: true,
},
```

### Na primeira consulta, devo trazer exames antigos, ressonâncias, radiografias ou relatórios de outros médicos? Qual informação importa?
_Por que agora:_ FAQ menciona 'o que levar na primeira consulta' (item genérico), mas não detalha exames anteriores — essa lacuna aparece naturalmente em dúvidas pré-agendamento.

```ts
{
  categoria: "Agendamento",
  q: "O que devo levar de exames anteriores na consulta?",
  full: "Na primeira consulta, devo trazer exames antigos, ressonâncias, radiografias ou relatórios de outros médicos? Qual informação importa?",
  a: "Sim, trazer registros anteriores — exames, laudos, relatórios — ajuda o médico a entender seu histórico completo e evita repetições desnecessárias. Radiografias, ressonâncias, exames de sangue, relatórios de especialistas e até anotações sobre medicamentos prévios fazem diferença.\n\nSe os exames são muito antigos ou digitais, traga também a data e o contexto (onde foi feito, qual era o sintoma na época). Essas informações orientam a avaliação e ajudam a tomar decisões mais seguras e personalizadas.",
},
```

### O Dr. José Victor oferece acompanhamento ou orientação para emagrecimento com segurança?
_Por que agora:_ Blog tem artigo 'Emagrecimento com acompanhamento médico seguro' e FAQ menciona 'Faz acompanhamento de emagrecimento?' mas resposta está genérica — paciente em busca dessa abordagem específica merece resposta clara.

```ts
{
  categoria: "Sobre",
  q: "O consultório oferece orientação para emagrecimento?",
  full: "O Dr. José Victor oferece acompanhamento ou orientação para emagrecimento com segurança?",
  a: "Sim, acompanhamento para emagrecimento faz parte da prática clínica. Uma avaliação médica investiga as causas do ganho de peso — sono inadequado, resistência à insulina, medicamentos, fatores emocionais — e estrutura um plano individualizado com hábitos, movimento e orientações que você consegue sustentar.\n\nO foco é em segurança e mudanças reais, não em atalhos. Durante a consulta, você e o médico discutem metas realistas e ajustes conforme necessário.",
  cta: true,
},
```

---

Toda resposta publicada precisa continuar respeitando as regras de publicidade médica:
sem promessa de resultado, sem diagnóstico ou conduta, sem preço, sem superlativo, e
as áreas citadas sempre como **área de atuação** — nunca como especialidade.
