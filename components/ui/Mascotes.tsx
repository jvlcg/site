"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ESTETO, TERMO } from "@/content/mascotes";
import { guardar, lerGuardado } from "@/lib/guardado";
import { EVENTO, escolhaGuardada } from "./ConsentimentoCookies";
import { Estetoscopio } from "./Estetoscopio";
import { Mascote } from "./Mascote";
import { Termometro } from "./Termometro";

/**
 * Quem entra em cena, quando, e até quando.
 *
 * ## A regra que manda em tudo: recusa é resposta
 *
 * Fechar um mascote no X, ou clicar em "Agora não", é uma resposta — e uma
 * resposta merece ser lembrada. Quem disse não ao Estetô **não vê o Estetô de
 * novo** nas páginas seguintes; vê o Termô, que ainda não perguntou nada. Quem
 * disser não aos dois não vê mais nenhum.
 *
 * Sem isso, um convite recusado voltaria a cada página, e um convite que
 * insiste depois do "não" deixa de ser convite.
 *
 * **Clicar no botão do convite não é recusa.** Quem foi ao cadastro ou aos
 * cursos aceitou; o personagem só sai de cena porque já cumpriu o que tinha a
 * fazer, e continua disponível depois.
 *
 * ## Quanto tempo a recusa dura
 *
 * A visita inteira, e não para sempre — `sessionStorage`, que se apaga quando
 * a aba fecha. É o equilíbrio entre duas coisas legítimas: o pedido do Dr.
 * José Victor de que eles apareçam em toda visita, e o direito de quem já
 * disse não de não ser perguntado de novo no mesmo passeio pelo site.
 *
 * ## Quantos aparecem: depende do tamanho da tela
 *
 * **No computador, os dois juntos**, lado a lado no canto, em toda página. Cabe
 * folgado e é o que o Dr. José Victor quer: quem chega vê os dois.
 *
 * **Mas um balão por vez.** O primeiro fala, espera uma resposta e cala; só
 * então o segundo abre a boca. Eram dois balões abertos ao mesmo tempo, e em
 * tela de notebook eles cobriam a coluna esquerda do texto.
 *
 * **No celular, um de cada vez**, alternando o tempo de tela no mesmo canto.
 * Ali um balão já ocupa boa parte da largura; dois seriam uma parede na frente
 * do conteúdo, e é justamente o que se pediu para evitar.
 *
 * Os dois saem de cima da galeria de fotos enquanto ela está na tela, e não
 * aparecem na primeira tela de cada página, onde ficam os botões.
 *
 * **E só entram depois de respondido o aviso de medição**, na primeira visita.
 * Os dois usam o mesmo canto, e o aviso os cobria: a pessoa ouvia uma conversa
 * que não via. Um pedido por vez.
 */

const CHAVE_NEGADOS = "mascote-negados";
const CHAVE_VEZ = "mascote-vez";

type Nome = "esteto" | "termo";

/**
 * Ancorado no canto esquerdo porque o direito já tem WhatsApp, assistente e o
 * atalho do cadastro — mais um ali viraria uma parede de botões.
 */
const CANTO =
  "mascotes fixed bottom-4 left-4 z-[60] flex items-end gap-3 transition-[opacity,visibility] duration-500 sm:bottom-6 sm:left-6";

const lerNegados = () =>
  (lerGuardado(CHAVE_NEGADOS, "visita") ?? "").split(",").filter(Boolean) as Nome[];

/**
 * De quem é a vez, contado no navegador.
 *
 * `localStorage` e não variável de módulo: variável sobrevive à navegação
 * dentro do site, mas morre em qualquer recarga — e recarga é como a maior
 * parte das visitas de celular começa. Medido: com variável de módulo, dois
 * carregamentos seguidos traziam o Estetô as duas vezes.
 *
 * É um número, sem nada que identifique ninguém.
 */
function proximaVez(): Nome {
  const anterior = Number(lerGuardado(CHAVE_VEZ) ?? "");
  /**
   * Quem chega pela primeira vez começa em um dos dois, por sorteio.
   * Começar sempre no Estetô faria o Termô nunca aparecer para quem visita
   * o site uma vez só — que é a maioria.
   */
  const n =
    Number.isFinite(anterior) && anterior > 0 ? anterior + 1 : Math.floor(Math.random() * 2) + 1;
  guardar(CHAVE_VEZ, String(n));
  return n % 2 === 1 ? "esteto" : "termo";
}

/**
 * Os dois no canto, com a palavra passando de um para o outro.
 *
 * O elenco é decidido quando a página abre e não muda: recusar o primeiro no
 * meio da conversa não pode reiniciar o segundo.
 */
function OsDois({ agenda, aoNegar }: { agenda: Nome; aoNegar: (quem: Nome) => void }) {
  const [elenco] = useState<Nome[]>(() => {
    const recusados = lerNegados();
    return (["esteto", "termo"] as Nome[]).filter((n) => !recusados.includes(n));
  });
  /** De quem é a palavra. Depois do último, os dois saem juntos. */
  const [vez, setVez] = useState(0);
  const [acabou, setAcabou] = useState(false);

  const passar = useCallback(() => {
    if (vez < elenco.length - 1) setVez(vez + 1);
    else setAcabou(true);
  }, [vez, elenco.length]);

  if (elenco.length === 0) return null;

  return (
    <div
      data-flutuante=""
      className={`${CANTO} ${acabou ? "invisible opacity-0" : ""}`}
    >
      {elenco.map((nome, ordem) => (
        <Mascote
          key={nome}
          personagem={nome === "esteto" ? ESTETO : TERMO}
          Desenho={nome === "esteto" ? Estetoscopio : Termometro}
          /*
            Com os dois em cena, um convida a agendar e o outro fala do que é
            dele — nunca os dois da mesma coisa. Quem convida é o da vez, que
            alterna a cada página. Sozinho, ele alterna por conta própria,
            senão repetiria o mesmo assunto a visita inteira.
          */
          missaoFixa={elenco.length === 2 ? (nome === agenda ? "agenda" : "propria") : undefined}
          lugar={ordem}
          calado={ordem !== vez}
          aoCalar={passar}
          esperaResposta={ordem === elenco.length - 1 ? 30 : 12}
          // recusar um dá a palavra ao outro; quem clicou no convite já foi atendido
          aoSair={(recusou) => (recusou ? passar() : setAcabou(true))}
          aoNegar={() => aoNegar(nome)}
        />
      ))}
    </div>
  );
}

export function Mascotes() {
  const caminho = usePathname();
  /**
   * `null` enquanto não se sabe. O primeiro desenho acontece antes de o
   * navegador poder ser consultado, e mostrar alguém nesse instante poderia
   * exibir justamente quem já foi recusado.
   */
  const [negados, setNegados] = useState<Nome[] | null>(null);
  const [emCena, setEmCena] = useState<Nome | null>(null);
  /**
   * Cabem os dois na tela ao mesmo tempo? `null` enquanto não se sabe.
   *
   * A pergunta é de espaço, não de aparelho: o que decide é a largura útil.
   * Um tablet deitado comporta os dois; o mesmo tablet em pé, não. Por isso a
   * consulta é por `min-width` e não por `pointer`.
   *
   * Fica em estado, e não lido direto na renderização, porque o servidor não
   * tem tela — decidir na hora do HTML entregaria uma resposta chutada, que o
   * navegador teria de desmentir depois.
   */
  const [cabemOsDois, setCabemOsDois] = useState<boolean | null>(null);
  const [avisoRespondido, setAvisoRespondido] = useState(false);

  useEffect(() => {
    const liberar = () => setAvisoRespondido(true);
    if (escolhaGuardada() !== null) return liberar();
    window.addEventListener(EVENTO, liberar);
    return () => window.removeEventListener(EVENTO, liberar);
  }, []);

  useEffect(() => {
    const consulta = window.matchMedia("(min-width: 1024px)");
    const aplicar = () => setCabemOsDois(consulta.matches);
    aplicar();
    // girar o aparelho muda a resposta
    consulta.addEventListener("change", aplicar);
    return () => consulta.removeEventListener("change", aplicar);
  }, []);

  /*
    Conta à folha de estilo que a primeira tela está à vista. Enquanto está, os
    personagens não aparecem nem falam. Página que não rola não tem outra tela:
    ali eles entram.
  */
  useEffect(() => {
    const raiz = document.documentElement;
    const conferir = () => {
      const rola = raiz.scrollHeight - window.innerHeight >= 80;
      if (rola && window.scrollY < window.innerHeight * 0.5) raiz.dataset.topo = "visivel";
      else delete raiz.dataset.topo;
    };
    conferir();
    window.addEventListener("scroll", conferir, { passive: true });
    window.addEventListener("resize", conferir);
    return () => {
      window.removeEventListener("scroll", conferir);
      window.removeEventListener("resize", conferir);
      delete raiz.dataset.topo;
    };
  }, [caminho]);

  const negar = useCallback((quem: Nome) => {
    setNegados((atual) => {
      const lista = atual ?? [];
      if (lista.includes(quem)) return lista;
      const nova = [...lista, quem];
      guardar(CHAVE_NEGADOS, nova.join(","), "visita");
      return nova;
    });
  }, []);

  /** Escolhe quem entra: o da vez, se ainda não foi recusado; senão, o outro. */
  const escolher = useCallback((recusados: Nome[], preferido?: Nome): Nome | null => {
    const ordem: Nome[] = preferido
      ? [preferido, preferido === "esteto" ? "termo" : "esteto"]
      : [proximaVez(), "esteto", "termo"];
    return ordem.find((n) => !recusados.includes(n)) ?? null;
  }, []);

  // ---- a cada página, recomeça
  useEffect(() => {
    const recusados = lerNegados();
    setNegados(recusados);
    setEmCena(escolher(recusados));
  }, [caminho, escolher]);

  /**
   * Quando o que estava em cena sai, o outro entra — se ainda não recusado.
   *
   * `sair` é chamado tanto no fim da conversa quanto na recusa. Nos dois casos
   * a vez passa adiante; o que muda é que na recusa a lista de recusados já
   * cresceu, então o que saiu não pode ser reescolhido.
   */
  const aoSair = useCallback(
    (quem: Nome) => {
      setEmCena((atual) => {
        if (atual !== quem) return atual;
        const outro: Nome = quem === "esteto" ? "termo" : "esteto";
        // lê do armazenamento, e não do estado: a recusa pode ter sido
        // gravada no mesmo instante, e o estado ainda não teria chegado aqui
        return lerNegados().includes(outro) ? null : outro;
      });
    },
    []
  );

  if (!avisoRespondido || negados === null || cabemOsDois === null) return null;

  // ---------------------------------------------- computador: os dois juntos
  if (cabemOsDois) {
    // `key` pela página: a cada uma, a conversa recomeça do primeiro
    return <OsDois key={caminho} agenda={emCena ?? "esteto"} aoNegar={negar} />;
  }

  // ------------------------------------------------- celular: um de cada vez
  if (emCena === null) return null;

  /*
    `key` fica fora deste objeto de propósito: no React 19, espalhar um objeto
    que contém `key` é erro — ele precisa ser escrito direto no elemento.
  */
  const comum = {
    aoSair: () => aoSair(emCena),
    aoNegar: () => negar(emCena),
  };

  return (
    /*
      `key` no mascote força a remontagem quando um dá lugar ao outro: sem ela
      o React reaproveitaria o componente, e o novo personagem herdaria o
      estado de conversa do anterior — entrando já no meio de uma frase.
    */
    <div data-flutuante="" className={CANTO}>
      {emCena === "esteto" ? (
        <Mascote key="esteto" personagem={ESTETO} Desenho={Estetoscopio} {...comum} />
      ) : (
        /*
          Dois segundos para o segundo entrar, em vez dos quatro do primeiro.
          Quem já viu um balão nesta página não precisa do mesmo tempo de
          apresentação — mas entrar no instante seguinte ao "não" pareceria
          insistência.
        */
        <Mascote key="termo" personagem={TERMO} Desenho={Termometro} esperaSegundos={2} {...comum} />
      )}
    </div>
  );
}
