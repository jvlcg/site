/**
 * Gera os arquivos de marca a partir de lib/brand-geometry.ts — a MESMA fonte
 * que o componente React usa, para que site, favicon e mídias nunca divirjam.
 * (Node importa o .ts direto, removendo os tipos.)
 *
 *   node scripts/gen-brand.mjs
 *
 * Saída: public/brand/ (SVG + PNG), os ícones da aba e do celular em app/ e
 * public/, e o logo dos dados estruturados (`logo-512.png`).
 */
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import {
  BRAND_FROM,
  BRAND_TO,
  HEAD_CUT_Y,
  HEAD_PATH,
  HEAD_TF,
  JV_PATH,
  JV_TF,
} from "../lib/brand-geometry.ts";

const OUT = "public/brand";

/** Os ícones levam a cor do site (`--accent`): a marca em branco sobre o verde. */
const VERDE = "#0b5d47";

/**
 * O ícone num quadrado cheio. Sem o anel, que em tamanho de aba vira sujeira.
 *
 * @param {number} escala quanto a silhueta cresce em relação à marca
 * @param {number} canto raio do canto, em centésimos do lado
 */
function iconeSvg(escala, canto = 0) {
  const recuo = 50 - 50 * escala;
  return markSvg("#ffffff", "#ffffff", false)
    .replace("</defs>", `</defs><rect width="100" height="100" rx="${canto}" fill="${VERDE}"/><g transform="translate(${recuo} ${recuo}) scale(${escala})">`)
    .replace("</svg>", "</g></svg>");
}

const png = (svg, lado) => sharp(Buffer.from(svg), { density: 900 }).resize(lado, lado).png().toBuffer();

/** Um .ico com PNGs dentro: cabeçalho, um índice de 16 bytes por tamanho e as imagens. */
function ico(imagens) {
  const cabeca = Buffer.alloc(6 + 16 * imagens.length);
  cabeca.writeUInt16LE(1, 2);
  cabeca.writeUInt16LE(imagens.length, 4);
  let inicio = cabeca.length;
  imagens.forEach(({ lado, dados }, i) => {
    const p = 6 + 16 * i;
    cabeca.writeUInt8(lado, p);
    cabeca.writeUInt8(lado, p + 1);
    cabeca.writeUInt16LE(1, p + 4);
    cabeca.writeUInt16LE(32, p + 6);
    cabeca.writeUInt32LE(dados.length, p + 8);
    cabeca.writeUInt32LE(inicio, p + 12);
    inicio += dados.length;
  });
  return Buffer.concat([cabeca, ...imagens.map((i) => i.dados)]);
}

/**
 * @param {string} fg cor do anel (adapta ao tema)
 * @param {string|null} mono cor única, ou null para o gradiente da marca
 * @param {boolean} anel desenha o anel externo
 */
export function markSvg(fg = "#EDF2F4", mono = null, anel = true) {
  const paint = mono ?? "url(#g)";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${BRAND_FROM}"/><stop offset="100%" stop-color="${BRAND_TO}"/></linearGradient>
<clipPath id="k"><rect x="0" y="0" width="800" height="${HEAD_CUT_Y}"/></clipPath>
<clipPath id="c"><circle cx="50" cy="50" r="45"/></clipPath>
<mask id="m"><rect width="100" height="100" fill="white"/><path transform="${JV_TF}" d="${JV_PATH}" fill="black"/></mask>
</defs>${anel ? `<circle cx="50" cy="50" r="46.3" fill="none" stroke="${fg}" stroke-opacity="0.32" stroke-width="1.3"/>` : ""}
<g clip-path="url(#c)" mask="url(#m)"><g transform="${HEAD_TF}" clip-path="url(#k)"><path d="${HEAD_PATH}" fill="${paint}"/></g></g></svg>`;
}

async function main() {
  await mkdir(OUT, { recursive: true });

  const variantes = {
    escuro: markSvg("#EDF2F4"),
    claro: markSvg("#0F172A"),
    mono: markSvg("#0F172A", "#0F172A"),
    "sem-anel": markSvg("#EDF2F4", null, false),
  };

  for (const [nome, svg] of Object.entries(variantes)) {
    await writeFile(`${OUT}/drjv-${nome}.svg`, svg);
    for (const s of [1024, 512, 192]) {
      await sharp(Buffer.from(svg), { density: 900 }).resize(s, s).png().toFile(`${OUT}/drjv-${nome}-${s}.png`);
    }
  }

  // ícones do app (fundo cheio — o celular recorta o canto do jeito dele)
  const cheio = iconeSvg(1.2);
  for (const [arquivo, lado] of [
    ["public/icon-512.png", 512],
    ["public/logo-512.png", 512],
    ["public/icon-192.png", 192],
    ["app/apple-icon.png", 180],
  ]) {
    await writeFile(arquivo, await png(cheio, lado));
  }
  // maskable: a marca precisa caber na zona segura (80%) do recorte do Android
  await writeFile("public/icon-maskable.png", await png(iconeSvg(0.9), 512));

  // a aba do navegador, com o canto arredondado
  const aba = iconeSvg(1.3, 18);
  await writeFile("app/icon.svg", aba);
  await writeFile(
    "app/favicon.ico",
    ico(await Promise.all([16, 32, 48].map(async (lado) => ({ lado, dados: await png(aba, lado) }))))
  );

  console.log(`marca gerada: ${Object.keys(variantes).length} versões em ${OUT}/ + ícones do site`);
}

main();
