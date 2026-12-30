import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { capaDe, type Capa } from "./capas";

export type ArticleFaq = { question: string; answer: string };

/** Fonte consultada. `texto` é a citação como se lê; `url`, o DOI ou a página oficial. */
export type ArticleReferencia = { texto: string; url: string };

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  tags: string[];
  readingMinutes: number;
  faq: ArticleFaq[];
  referencias: ArticleReferencia[];
  capa: Capa;
};

export type Article = ArticleMeta & { content: string };

const ARTICLES_DIR = path.join(process.cwd(), "content", "artigos");

function parseFile(filename: string): Article {
  const slug = filename.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  const words = content.split(/\s+/).length;
  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    updated: data.updated,
    /*
      A reserva é "Clínica médica", a mesma de `scripts/categorias.mjs` — a
      área mais ampla do consultório. Antes era "Medicina", que não existe na
      lista de categorias e apareceria ao leitor como um rótulo órfão.
    */
    category: data.category ?? "Clínica médica",
    tags: data.tags ?? [],
    faq: data.faq ?? [],
    referencias: data.referencias ?? [],
    capa: capaDe(slug),
    readingMinutes: Math.max(2, Math.round(words / 200)),
    content,
  };
}

export function getAllArticles(): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(parseFile)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/**
 * O que oferecer no fim da leitura: primeiro o mesmo assunto, depois o resto.
 *
 * Antes eram sempre os dois artigos mais novos do blog, em toda página: quem
 * terminava de ler sobre pressão alta recebia o que tivesse saído por último,
 * e os artigos mais antigos não recebiam link nenhum por aqui.
 */
export function artigosRelacionados(slug: string, quantos = 2): Article[] {
  const todos = getAllArticles();
  const atual = todos.find((a) => a.slug === slug);
  const outros = todos.filter((a) => a.slug !== slug);
  const mesmoAssunto = outros.filter((a) => a.category === atual?.category);
  /* Começa logo depois do próprio artigo e dá a volta, para que cada um aponte
     para vizinhos diferentes, em vez de todos apontarem para o mesmo par. */
  const depois = mesmoAssunto.filter((a) => atual && a.date <= atual.date);
  const antes = mesmoAssunto.filter((a) => !depois.includes(a));
  const resto = outros.filter((a) => !mesmoAssunto.includes(a));
  return [...depois, ...antes, ...resto].slice(0, quantos);
}

export function getArticle(slug: string): Article | undefined {
  const file = path.join(ARTICLES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return undefined;
  return parseFile(`${slug}.mdx`);
}
