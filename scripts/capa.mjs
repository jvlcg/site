/**
 * Põe a capa de um artigo do blog.
 *
 *   npm run capa -- <slug> <foto> --alt "o que se vê na foto" \
 *     --banco Nappy --url https://nappy.co/photo/… [--autor "Nome"] [--foco 50,30]
 *   npm run capa -- <slug> <foto> --alt "…" --propria
 *
 * Corta em 3:2, reduz para no máximo 1200 px de largura, grava o webp em
 * `public/images/artigos/` e a origem em `content/capas.json`. O crédito é
 * obrigatório: Resolução CFM 2.336/2023, art. 14, II, "h".
 *
 * `--foco` é o ponto que não pode sair do corte, em % da largura e da altura.
 *
 * `--espelhar` desfaz a foto invertida. O Pixnio publica muitas assim: olhe um
 * relógio, uma placa ou um rótulo antes de usar.
 *
 * Trocar a capa grava um arquivo de nome novo e apaga o anterior. A Vercel
 * guarda a versão otimizada pelo endereço: com o mesmo nome, a foto antiga
 * continuaria no ar.
 */
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import sharp from "sharp";
import { BANCOS, urlDoBanco } from "./bancos-de-imagem.mjs";

const REGISTRO = "content/capas.json";
const PASTA = "public/images/artigos";

function sair(mensagem) {
  console.error(mensagem);
  process.exit(1);
}

const { values: op, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    alt: { type: "string" },
    autor: { type: "string" },
    banco: { type: "string" },
    url: { type: "string" },
    foco: { type: "string", default: "50,50" },
    espelhar: { type: "boolean", default: false },
    propria: { type: "boolean", default: false },
  },
});
const [slug, foto] = positionals;

if (!slug || !foto) sair('Uso: npm run capa -- <slug> <foto> --alt "…" --banco <banco> --url <endereço>');
if (!existsSync(`content/artigos/${slug}.mdx`)) sair(`Não existe content/artigos/${slug}.mdx`);
if (!existsSync(foto)) sair(`Não achei a foto ${foto}`);
if (!op.alt || op.alt.length < 15 || op.alt.length > 125) sair("--alt: descreva a cena, de 15 a 125 letras");
if (/^(foto|imagem|capa)\b/i.test(op.alt)) sair('--alt: comece pela cena, sem "Foto de"');
if (op.propria === Boolean(op.banco)) sair(`Diga a origem: --propria ou --banco (${Object.keys(BANCOS).join(", ")})`);
if (op.banco && !BANCOS[op.banco]) sair(`Banco fora da lista: ${Object.keys(BANCOS).join(", ")}`);
if (op.banco && !urlDoBanco(op.banco, op.url)) sair(`--url: o endereço da foto em ${BANCOS[op.banco]}`);
const foco = op.foco.split(",").map(Number);
if (foco.length !== 2 || foco.some((n) => !(n >= 0 && n <= 100))) sair("--foco: dois números de 0 a 100, como 50,30");

/** `rotate()` sem ângulo desvira a foto de celular gravada de lado. */
const emPe = await sharp(foto).rotate().toBuffer();
const { data, info } = await sharp(emPe).flop(op.espelhar).toBuffer({ resolveWithObject: true });
const deitada = info.width / info.height > 1.5;
const largura = deitada ? Math.round(info.height * 1.5) : info.width;
const altura = deitada ? info.height : Math.round(info.width / 1.5);
if (largura < 900) sair(`Foto pequena: o corte ficaria com ${largura} px de largura, e o mínimo é 900`);
const borda = (total, corte, pct) => Math.round(Math.min(Math.max((total * pct) / 100 - corte / 2, 0), total - corte));

const registro = JSON.parse(readFileSync(REGISTRO, "utf8"));
const anterior = registro[slug] && (registro[slug].arquivo ?? `${slug}.webp`);
const vez = anterior ? Number(anterior.match(/-v(\d+)\.webp$/)?.[1] ?? 1) + 1 : 1;
const arquivo = vez === 1 ? `${slug}.webp` : `${slug}-v${vez}.webp`;

const saida = await sharp(data)
  .extract({
    left: borda(info.width, largura, foco[0]),
    top: borda(info.height, altura, foco[1]),
    width: largura,
    height: altura,
  })
  .resize({ width: 1200, withoutEnlargement: true })
  .webp({ quality: 72 })
  .toFile(`${PASTA}/${arquivo}`);

registro[slug] = {
  alt: op.alt,
  ...(op.autor && { autor: op.autor }),
  ...(op.banco && { banco: op.banco, url: op.url }),
  ...(vez > 1 && { arquivo }),
};
const emOrdem = Object.fromEntries(Object.entries(registro).sort(([a], [b]) => a.localeCompare(b, "en")));
writeFileSync(REGISTRO, `${JSON.stringify(emOrdem, null, 2)}\n`);
if (anterior) rmSync(`${PASTA}/${anterior}`, { force: true });

console.log(`${PASTA}/${arquivo} · ${saida.width}×${saida.height} · ${Math.round(saida.size / 1024)} KB`);
console.log("Abra o arquivo e confira o corte antes do commit.");
