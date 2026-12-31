import QRCode from "qrcode";
import { SecaoDupla } from "@/components/ui/SecaoDupla";
import { brCode } from "@/lib/pix";
import { site } from "@/lib/site-config";
import { CopiarPix } from "./CopiarPix";

/**
 * Bloco de doação por PIX das aulas gratuitas.
 *
 * O QR é gerado **no servidor, durante o build**, como SVG embutido no HTML.
 * Três consequências, e todas importam aqui:
 *
 * - não há JavaScript de terceiro na página, então ninguém de fora fica
 *   sabendo quem viu a aula;
 * - não há chamada de rede nenhuma para desenhar o código, então ele aparece
 *   junto com o resto da página, sem piscar;
 * - o SVG é vetorial, então funciona igual em qualquer tela e não pesa.
 *
 * Doação por PIX não passa por intermediário: o dinheiro vai direto da conta de
 * quem doa para a de quem recebe, sem taxa e sem gateway. É por isso que este
 * bloco não depende de nenhum serviço externo estar no ar.
 */

type Props = {
  /** Aparece no extrato, para saber a que se refere a entrada. */
  referencia?: string;
};

export async function DoacaoPix({ referencia = "APOIOCONTEUDO" }: Props) {
  const codigo = brCode({
    chave: site.pixChave,
    nome: site.pixNome,
    cidade: site.address.city,
    referencia,
  });

  const svg = await QRCode.toString(codigo, {
    type: "svg",
    margin: 1,
    // Nível M corrige até 15% do código danificado. O padrão do PIX aceita, e
    // subir para o nível alto engrossaria o desenho sem ganho real numa tela.
    errorCorrectionLevel: "M",
  });

  return (
    <SecaoDupla
      titulo="Apoie as aulas abertas"
      lede="A doação é voluntária e ajuda a produzir mais vídeos. Não dá acesso a nada além do que já está aqui e não gera vínculo com o consultório."
    >
      <div className="flex flex-col items-start gap-x-8 gap-y-6 sm:flex-row sm:items-center">
        {/*
          Fundo branco fixo, e não a cor do tema: leitor de QR precisa de
          contraste escuro sobre claro, e no modo escuro um QR invertido
          simplesmente não é lido por boa parte dos aplicativos de banco.
        */}
        <div
          className="shrink-0 rounded-xl border hairline bg-white p-3"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: svg.replace("<svg", '<svg width="160" height="160"') }}
        />
        <div className="min-w-0 flex-1">
          <p className="leading-relaxed text-muted">
            Aponte a câmera do aplicativo do banco para o código ou copie o código PIX. O valor é
            você quem escolhe.
          </p>
          <p className="mt-3 text-sm text-faint">Chave PIX: {site.pixChave}</p>
          <CopiarPix codigo={codigo} />
        </div>
      </div>
    </SecaoDupla>
  );
}
