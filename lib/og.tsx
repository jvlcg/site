import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ReactElement } from "react";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { HEAD_CUT_Y, HEAD_PATH, HEAD_TF, JV_PATH, JV_TF } from "./brand-geometry";
import { creditoDa, type Capa } from "./capas";
import { site } from "./site-config";

/**
 * A imagem que aparece quando alguém compartilha um link do site.
 *
 * É assim que o site circula: o paciente manda para um parente, o médico manda
 * para um colega, e o cartão é o que a pessoa vê antes de decidir se abre.
 *
 * São dois desenhos. Página fixa mostra o título, uma linha e o retrato dela.
 * Artigo mostra a foto de capa inteira, sem cortar: o título já sai escrito
 * embaixo, pelo próprio WhatsApp. Os dois levam nome completo e CRM, e a foto
 * de banco leva o crédito, como manda a Resolução CFM 2.336/2023.
 *
 * Tudo é gerado no build e servido como arquivo. Sem `runtime = "edge"`, que
 * faria a imagem ser desenhada a cada acesso, com o robô esperando.
 *
 * Sai em JPEG porque o WhatsApp ignora imagem acima de uns 600 KB, e uma foto
 * em PNG passa disso.
 */

export const TAMANHO_OG = { width: 1200, height: 630 };
export const TIPO_OG = "image/jpeg";

const TINTA = "#17211e";
const MEDIO = "#43504b";
const VERDE = "#0b5d47";
const CAMPO = "#eef3f0";

const MARCA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="240" height="240">
  <defs>
    <clipPath id="k"><rect width="800" height="${HEAD_CUT_Y}"/></clipPath>
    <mask id="m"><rect width="100" height="100" fill="#fff"/><path transform="${JV_TF}" d="${JV_PATH}" fill="#000"/></mask>
  </defs>
  <circle cx="50" cy="50" r="46.3" fill="none" stroke="${VERDE}" stroke-opacity=".32" stroke-width="1.3"/>
  <g mask="url(#m)"><g transform="${HEAD_TF}" clip-path="url(#k)"><path d="${HEAD_PATH}" fill="${VERDE}"/></g></g>
</svg>`;

const fonte = (arquivo: string) => readFile(path.join(process.cwd(), "lib/fontes-og", arquivo));

/** O desenhista não lê WebP e recusa caminho de arquivo: a foto vai embutida. */
async function foto(src: string, width: number, height: number) {
  const jpeg = await sharp(path.join(process.cwd(), "public", src))
    .resize({ width, height, fit: "cover", position: "top" })
    .jpeg({ quality: 92 })
    .toBuffer();
  return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
}

async function marca() {
  const png = await sharp(Buffer.from(MARCA)).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

async function desenhar(cartao: ReactElement) {
  const [titulo, texto, forte] = await Promise.all([
    fonte("newsreader-500.woff"),
    fonte("source-sans-3-400.woff"),
    fonte("source-sans-3-600.woff"),
  ]);
  const imagem = new ImageResponse(cartao, {
    ...TAMANHO_OG,
    fonts: [
      { name: "Newsreader", data: titulo, weight: 500 },
      { name: "Source Sans 3", data: texto, weight: 400 },
      { name: "Source Sans 3", data: forte, weight: 600 },
    ],
  });
  const jpeg = await sharp(Buffer.from(await imagem.arrayBuffer()))
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "content-type": TIPO_OG } });
}

/** Título, uma linha e, quando a página tem, o retrato em pé à direita. */
export async function cartaoDePagina({
  titulo,
  linha,
  retrato,
  rubrica = `Médico · ${site.crm}`,
}: {
  titulo: string;
  linha?: string;
  retrato?: string;
  rubrica?: string;
}) {
  const [simbolo, imagem] = await Promise.all([marca(), retrato ? foto(retrato, 440, 630) : null]);
  return desenhar(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: imagem ? "#ffffff" : CAMPO,
        fontFamily: "Source Sans 3",
        color: TINTA,
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 56px 52px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={simbolo} width={76} height={76} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Newsreader", fontSize: 28 }}>{site.name}</div>
            <div style={{ fontSize: 22, color: MEDIO }}>{rubrica}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Newsreader",
              fontSize: titulo.length > 34 ? 56 : 68,
              lineHeight: 1.12,
              letterSpacing: -1,
              textWrap: "balance",
            }}
          >
            {titulo}
          </div>
          {linha && (
            <div
              style={{
                marginTop: 22,
                maxWidth: 820,
                fontSize: 30,
                lineHeight: 1.4,
                color: MEDIO,
                textWrap: "balance",
              }}
            >
              {linha}
            </div>
          )}
        </div>
        <div style={{ fontSize: 25, fontWeight: 600, color: VERDE }}>
          {site.url.replace(/^https?:\/\//, "")}
        </div>
      </div>
      {imagem && <img src={imagem} width={440} height={630} alt="" />}
    </div>
  );
}

/** A foto inteira, na proporção 3 por 2 em que as capas são gravadas. */
export async function cartaoDeFoto(capa: Capa) {
  const [simbolo, imagem] = await Promise.all([marca(), foto(capa.src, 945, 630)]);
  return desenhar(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: CAMPO,
        fontFamily: "Source Sans 3",
        color: TINTA,
      }}
    >
      <div
        style={{
          width: 255,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "40px 24px 36px 36px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <img src={simbolo} width={92} height={92} alt="" />
          <div style={{ marginTop: 26, fontFamily: "Newsreader", fontSize: 30, lineHeight: 1.2 }}>
            {site.name}
          </div>
          <div style={{ marginTop: 14, fontSize: 21, color: MEDIO }}>Médico</div>
          <div style={{ fontSize: 21, color: MEDIO }}>{site.crm}</div>
        </div>
        <div style={{ fontSize: 17, lineHeight: 1.35, color: MEDIO }}>{`Foto: ${creditoDa(capa)}`}</div>
      </div>
      <img src={imagem} width={945} height={630} alt="" />
    </div>
  );
}
