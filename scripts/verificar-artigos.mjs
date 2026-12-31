/**
 * Confere os artigos do blog antes de irem para o médico ler.
 *
 *   npm run verificar-artigos
 *
 * Vale para os artigos que já têm `referencias:`, que são os novos e os
 * revistos. Os antigos entram na conta conforme forem sendo melhorados.
 *
 * A capa é cobrada de todos: arquivo, descrição e origem.
 *
 * Reprova o que é regra (CFM, fonte ausente, perguntas ausentes) e só aponta o
 * que é gosto. O que ele não faz: conferir se o número está certo ou se a fonte
 * existe. Isso é leitura, e a skill `artigo-do-blog` explica como.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import matter from "gray-matter";
import { BANCOS, urlDoBanco } from "./bancos-de-imagem.mjs";

const DIR = "content/artigos";
const CAPAS = JSON.parse(readFileSync("content/capas.json", "utf8"));
const erros = [];
const avisos = [];
let revistos = 0;
let faltam = 0;

/** Publicidade médica: ver item 1 do AGENTS.md. */
const PROIBIDO = [
  /\bo melhor m[eé]dico\b/i,
  /\brefer[eê]ncia em\b/i,
  /\bcura garantida\b/i,
  /\bresultados? garantidos?\b/i,
  /\bprimeira consulta gr[aá]tis\b/i,
  /\bdepoimentos? de pacientes?\b/i,
  /\bsou especialista\b/i,
  /\bmeus? pacientes?\b/i,
  /\bno meu consult[oó]rio\b/i,
];
const CLICHES = [
  /n[aã]o (é|se trata) apenas/i,
  /é importante (ressaltar|destacar|lembrar)/i,
  /vale (ressaltar|lembrar|destacar)/i,
  /nos dias de hoje|no mundo atual/i,
  /em resumo|em suma/i,
  /desvendar|jornada/i,
  /medicina de precis[aã]o/i,
];

/** Foto de banco sem origem à vista fere a Resolução CFM 2.336/2023 (art. 14, II, "h"). */
function conferirCapa(slug) {
  const capa = CAPAS[slug];
  if (!capa) return ["sem capa: rode `npm run capa`"];
  const arquivo = `public/images/artigos/${capa.arquivo ?? `${slug}.webp`}`;
  const falhas = [];
  if (!existsSync(arquivo)) falhas.push(`falta o arquivo da capa, ${arquivo}`);
  else if (statSync(arquivo).size > 250 * 1024) falhas.push("capa acima de 250 KB");
  if (!capa.alt || capa.alt.length < 15) falhas.push("capa sem descrição");
  if (capa.banco && !BANCOS[capa.banco]) falhas.push(`banco de imagem fora da lista: ${capa.banco}`);
  else if (capa.banco && !urlDoBanco(capa.banco, capa.url)) falhas.push("capa de banco sem o endereço da foto");
  return falhas;
}

const frases = new Map();
const fotos = new Map();
for (const arquivo of readdirSync(DIR).filter((f) => f.endsWith(".mdx"))) {
  const slug = arquivo.slice(0, -4);
  const { data, content } = matter(readFileSync(`${DIR}/${arquivo}`, "utf8"));
  const cannabis = data.category === "Cannabis medicinal";

  for (const f of conferirCapa(slug)) erros.push(`${slug}: ${f}`);
  const foto = CAPAS[slug]?.url;
  if (foto) fotos.set(foto, [...(fotos.get(foto) ?? []), slug]);

  for (const f of content.split(/(?<=[.!?])\s+/)) {
    const limpa = f.trim();
    if (limpa.length < 70 || /192|SAMU|drjosevictor\.com/.test(limpa)) continue;
    frases.set(limpa, [...(frases.get(limpa) ?? []), slug]);
  }

  if (!data.referencias) {
    if (!cannabis) faltam++;
    continue;
  }
  revistos++;
  const erro = (m) => erros.push(`${slug}: ${m}`);
  const aviso = (m) => avisos.push(`${slug}: ${m}`);
  // As perguntas também são publicadas, na página e no Schema.
  const perguntas = (data.faq ?? []).map((f) => `${f.question} ${f.answer}`).join(" ");
  const texto = `${data.title} ${data.description} ${content} ${perguntas}`;

  if (!data.referencias.length) erro("lista de referências vazia");
  for (const r of data.referencias) {
    if (!r.texto || !/^https:\/\//.test(r.url ?? "")) erro("referência sem texto ou sem endereço");
  }
  if ((data.faq ?? []).length < 4) erro("menos de quatro perguntas frequentes");
  if (!data.description || data.description.length > 160) erro("descrição ausente ou acima de 160 caracteres");
  // Em 390 px a quarta coluna fica fora da tela, e costuma ser a do "o que fazer".
  for (const [linha] of content.matchAll(/^\|(?:\s*:?-+:?\s*\|)+\s*$/gm)) {
    const colunas = linha.trim().split("|").length - 2;
    if (colunas > 3) erro(`tabela de ${colunas} colunas: no celular a última some`);
  }
  if (!cannabis && /cannab|canabi/i.test(texto)) erro("menciona cannabis fora da categoria");
  for (const p of PROIBIDO) if (p.test(texto)) erro(`trecho vetado: ${texto.match(p)[0]}`);

  for (const c of CLICHES) if (c.test(content)) aviso(`frase pronta: "${content.match(c)[0]}"`);
  const travessoes = (content.match(/—/g) ?? []).length;
  if (travessoes > 4) aviso(`${travessoes} travessões`);
  if (content.split(/\s+/).length < 500) aviso("texto curto para o assunto");
}
for (const [f, onde] of frases) {
  if (onde.length > 1) avisos.push(`frase repetida em ${onde.join(", ")}: "${f.slice(0, 80)}…"`);
}

for (const onde of fotos.values()) {
  if (onde.length > 1) avisos.push(`mesma foto em ${onde.join(", ")}`);
}
for (const slug of Object.keys(CAPAS)) {
  if (!existsSync(`${DIR}/${slug}.mdx`)) avisos.push(`capa de artigo que não existe mais: ${slug}`);
}

console.log(`${revistos} artigos com fontes conferidos; ${faltam} ainda a rever.`);
if (avisos.length) console.log(`\nPara olhar (não reprova):\n${avisos.map((a) => `  · ${a}`).join("\n")}`);
if (erros.length) {
  console.log(`\nReprovado:\n${erros.map((e) => `  · ${e}`).join("\n")}`);
  process.exit(1);
}
console.log("\nArtigos dentro das regras.");
