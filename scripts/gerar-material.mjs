/**
 * Gera o PDF do material de apoio a partir de HTML, usando o Chromium.
 *
 * O arquivo fica em `content/materiais/`, **fora de `public/`**, de propósito:
 * qualquer coisa em `public/` tem endereço direto e é baixável por quem
 * souber o caminho — o que tornaria a troca "cadastre-se e receba" uma
 * formalidade. De lá, quem entrega é a rota que confere a conta.
 *
 * Rodar: `node scripts/gerar-material.mjs`
 * Rode sempre que mudar o HTML: o PDF não se atualiza sozinho. Ele já passou
 * semanas com uma linha de capa que o HTML não tinha mais.
 */

import { execSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

/** O Playwright não é dependência do projeto: fica instalado na máquina. */
async function carregarChromium() {
  const tentativas = [
    () => createRequire(import.meta.url).resolve("playwright"),
    () => {
      const raiz = execSync("npm root -g", { encoding: "utf8" }).trim();
      return createRequire(pathToFileURL(`${raiz}/`)).resolve("playwright");
    },
  ];
  for (const tentar of tentativas) {
    try {
      const mod = await import(pathToFileURL(tentar()).href);
      const chromium = mod.chromium ?? mod.default?.chromium;
      if (chromium) return chromium;
    } catch {
      /* tenta o próximo */
    }
  }
  console.error("Playwright não encontrado — instale com `npm i -g playwright`.");
  process.exit(2);
}

const RAIZ = path.resolve(import.meta.dirname, "..");
const SAIDA = path.join(RAIZ, "content", "materiais");

/** As letras do site, embutidas: o PDF sai igual em qualquer máquina que o gere. */
const fonte = (nome, peso, arquivo) =>
  `@font-face { font-family: "${nome}"; font-weight: ${peso}; src: url(data:font/woff;base64,${readFileSync(
    path.join(RAIZ, "lib", "fontes-og", arquivo)
  ).toString("base64")}) format("woff"); }`;
const FONTES = [
  fonte("Newsreader", 500, "newsreader-500.woff"),
  fonte("Source Sans 3", 400, "source-sans-3-400.woff"),
  fonte("Source Sans 3", 600, "source-sans-3-600.woff"),
].join("\n");

const html = readFileSync(path.join(SAIDA, "treino-e-alimentacao.html"), "utf8").replace(
  "<style>",
  `<style>${FONTES}</style>\n<style>`
);

await mkdir(SAIDA, { recursive: true });

const chromium = await carregarChromium();
const local = process.env.CHROMIUM ?? "/opt/pw-browsers/chromium";
const navegador = await chromium.launch(existsSync(local) ? { executablePath: local } : {});
const pagina = await navegador.newPage();
await pagina.setContent(html, { waitUntil: "networkidle" });
await pagina.evaluate(() => document.fonts.ready);

await pagina.pdf({
  path: path.join(SAIDA, "treino-e-alimentacao.pdf"),
  format: "A4",
  printBackground: true,
  margin: { top: "18mm", bottom: "20mm", left: "16mm", right: "16mm" },
  displayHeaderFooter: true,
  headerTemplate: "<div></div>",
  /*
    O rodapé com CRM e a numeração vão em todas as páginas. Um PDF circula
    solto — é reenviado, impresso, printado — e cada folha precisa dizer de
    quem é e que não substitui consulta, porque nem sempre a primeira página
    viaja junto.
  */
  footerTemplate: `
    <style>${FONTES}</style>
    <div style="width:100%;font-family:'Source Sans 3',sans-serif;font-size:8pt;color:#5c6964;padding:0 16mm;display:flex;justify-content:space-between;">
      <span>Dr. José Victor Lisboa Cardoso Gomes · CRM-GO 38508 · material educativo, não substitui consulta</span>
      <span><span class="pageNumber"></span> de <span class="totalPages"></span></span>
    </div>`,
});

await navegador.close();
console.log("PDF gerado em content/materiais/treino-e-alimentacao.pdf");
