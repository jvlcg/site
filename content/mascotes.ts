import type { Humor } from "@/components/ui/Estetoscopio";

/**
 * O que os mascotes falam.
 *
 * Fica separado do componente porque texto muda muito mais que código: ajustar
 * uma frase não deveria exigir abrir o arquivo que controla temporização,
 * animação e som.
 *
 * ## A regra de tom
 *
 * Nenhuma fala promete resultado, cita tratamento ou fala do caso de quem
 * está lendo. Os dois convidam para uma **página**, nunca para uma conduta —
 * é o que mantém tudo isto dentro da publicidade médica (Res. CFM 2.336/2023)
 * e longe de parecer consulta.
 *
 * E nenhuma diz o que o site não faz. Eles já prometeram avisos "antes de irem
 * ao ar" e aulas sobre exames que não existem.
 */

export type Fala = { texto: string; humor?: Humor };

/**
 * Cada mascote tem duas missões, e alterna entre elas a cada aparição.
 *
 * A missão **própria** é o que ele existe para fazer: o Estetô convida ao
 * cadastro, o Termô aos cursos. A missão **agenda** é a que os dois
 * compartilham — marcar consulta, que é o objetivo do site inteiro.
 *
 * Alternar, em vez de sortear entre as duas, garante que ninguém veja três
 * vezes seguidas o mesmo pedido. E significa que quem navega por várias
 * páginas recebe os dois convites, sem que nenhum deles apareça duas vezes
 * antes de o outro aparecer uma.
 */
export type Missao = {
  /** Conversas possíveis. Uma é sorteada por aparição. */
  conversas: Fala[][];
  /** O botão que fecha a conversa. */
  acao: { href: string; rotulo: string; externo?: boolean };
};

export type Mascote = {
  nome: string;
  /** Para o `aria-label` do botão de fechar. */
  fecharRotulo: string;
  propria: Missao;
  agenda: Missao;
};

/**
 * O convite para agendar tem DOIS textos, um por personagem — e não um só
 * reaproveitado.
 *
 * Antes havia uma função `agendaDe(nome)` que devolvia as mesmas três frases
 * para os dois, trocando só o nome no cumprimento. No computador os dois
 * aparecem juntos, e o resultado era o defeito relatado: dois balões lado a
 * lado dizendo a mesma coisa. **Dois personagens que falam igual não são dois
 * personagens** — são um repetido, e a repetição faz o convite parecer anúncio.
 *
 * Agora cada um convida pela sua própria natureza: o Estetô escuta, o Termô
 * mede. Mesmo destino, duas vozes.
 */
const ACAO_AGENDA = { href: "/agendar", rotulo: "Agendar consulta", externo: true } as const;

export const ESTETO: Mascote = {
  nome: "Estetô",
  fecharRotulo: "Fechar mensagem do Estetô",
  propria: {
    conversas: [
      [
        { texto: "Oi! Eu sou o Estetô.", humor: "aceno" },
        { texto: "Se você pensa em marcar consulta, dá para deixar o cadastro pronto antes." },
        { texto: "O horário continua sendo combinado com a secretaria, no WhatsApp." },
      ],
      [
        { texto: "Posso avisar uma coisa?", humor: "aceno" },
        { texto: "No cadastro existe uma opção para receber por e-mail os artigos novos e os comunicados do consultório." },
        { texto: "Você marca se quiser, e sai da lista quando quiser." },
      ],
      [
        { texto: "Ei! Gostou do que leu?", humor: "aceno" },
        { texto: "Com o cadastro feito, seus dados já estão conferidos no dia da consulta." },
        { texto: "Quer ver como é?" },
      ],
    ],
    acao: { href: "/cadastro", rotulo: "Fazer o cadastro" },
  },
  /* A voz do Estetô é escutar. É para isso que ele serve. */
  agenda: {
    conversas: [
      [
        { texto: "Eu sirvo para escutar.", humor: "aceno" },
        { texto: "Se ficou alguma dúvida sobre a consulta, a secretaria responde no WhatsApp." },
        { texto: "Do outro lado tem gente, não robô." },
      ],
      [
        { texto: "Uma pergunta:", humor: "aceno" },
        { texto: "o que trouxe você até aqui já foi respondido?" },
        { texto: "Se não foi, a secretaria ajuda pelo WhatsApp." },
      ],
      [
        { texto: "Quer marcar uma consulta?", humor: "aceno" },
        { texto: "Aqui não tem formulário de agenda. É conversa mesmo, no WhatsApp." },
        { texto: "Quer que eu abra?" },
      ],
    ],
    acao: ACAO_AGENDA,
  },
};

export const TERMO: Mascote = {
  nome: "Termô",
  fecharRotulo: "Fechar mensagem do Termô",
  propria: {
    conversas: [
      [
        { texto: "Oi! Eu sou o Termô.", humor: "aceno" },
        { texto: "O Dr. José Victor também grava reflexões em vídeo sobre a vida, fora do assunto consultório." },
        { texto: "São gratuitas e não pedem cadastro. Quer ver?" },
      ],
      [
        { texto: "Posso mostrar uma coisa?", humor: "aceno" },
        { texto: "Além dos vídeos, tem a leitura de um livro de poemas e de um diário." },
        { texto: "Tudo na voz de quem escreveu, e de graça." },
      ],
      [
        { texto: "Ei, já viu os vídeos?", humor: "aceno" },
        { texto: "Um deles fala de atenção. Outro, de fracasso." },
        { texto: "Dá para assistir aqui mesmo, sem entrar em conta nenhuma." },
      ],
    ],
    acao: { href: "/cursos", rotulo: "Ver os vídeos" },
  },
  /* A voz do Termô é medir: números, tempo, quantidade. */
  agenda: {
    conversas: [
      [
        { texto: "Eu meço as coisas.", humor: "aceno" },
        { texto: "Marcar consulta leva uma mensagem. A secretaria responde com os horários." },
        { texto: "Quer que eu abra o WhatsApp?" },
      ],
      [
        { texto: "Oi! Termô aqui.", humor: "aceno" },
        { texto: "A consulta pode ser em Goiânia ou por vídeo." },
        { texto: "Você escolhe na conversa com a secretaria." },
      ],
      [
        { texto: "Posso dar um número?", humor: "aceno" },
        { texto: "Zero. É a quantidade de formulários que você preenche para agendar aqui." },
        { texto: "Começa e termina numa conversa de WhatsApp." },
      ],
    ],
    acao: ACAO_AGENDA,
  },
};
