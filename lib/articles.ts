import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import type { Locale } from "./i18n";

const DIR = path.join(process.cwd(), "content/articles");

export type Article = {
  slug: string;
  title: string;
  date: string;
  category: string;
  lang: Locale;
  minutes: number;
  excerpt: string;
  cover?: string;
  draft?: boolean;
  body: string;
};

// 解析简单的 frontmatter（--- key: value ---）
function parse(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const data: Record<string, string> = {};
  if (!m) return { data, body: raw };
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    data[line.slice(0, i).trim()] = line
      .slice(i + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  }
  return { data, body: m[2] };
}

function wordsToMinutes(body: string) {
  const cjk = (body.match(/[一-鿿]/g) ?? []).length;
  const words = body.replace(/[一-鿿]/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220 + cjk / 400));
}

// 每篇文章两个文件：同名 + 语言后缀，例如
//   my-article.en.md  （英文）
//   my-article.zh.md  （中文）
// 两个文件共用一个网址 /en/articles/my-article 和 /zh/articles/my-article
// 只写了一种语言时，另一种语言的网站也会显示这篇（原文）

// 读取所有文章文件（每种语言各一条）
function readAll(): Article[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, body } = parse(fs.readFileSync(path.join(DIR, file), "utf8"));
      const [, slug, suffix] = file.match(/^(.+?)(?:\.(en|zh))?\.md$/)!;
      // 语言：先看文件名后缀，再看 frontmatter 的 lang，最后按标题是否含中文判断
      const lang = (suffix ?? (data.lang === "zh" || data.lang === "en" ? data.lang : /[一-鿿]/.test(data.title ?? "") ? "zh" : "en")) as Locale;
      return {
        slug,
        title: data.title ?? slug,
        date: data.date ?? "",
        category: data.category ?? "Articles",
        lang,
        minutes: Number(data.readTime) || wordsToMinutes(body),
        excerpt: data.excerpt ?? "",
        cover: data.cover || undefined,
        draft: data.draft === "true",
        body,
      };
    })
    .filter((a) => !a.draft);
}

// 文章列表：每篇只出现一次，优先用 lang 版本，没有翻译时用原文
export function getAllArticles(lang: Locale): Article[] {
  const bySlug = new Map<string, Article>();
  for (const a of readAll()) {
    const existing = bySlug.get(a.slug);
    if (!existing || (a.lang === lang && existing.lang !== lang)) bySlug.set(a.slug, a);
  }
  return [...bySlug.values()].sort((a, b) => b.date.localeCompare(a.date));
}

// 所有文章的网址名（slug）
export function getAllSlugs(): string[] {
  return [...new Set(readAll().map((a) => a.slug))];
}

export function getArticle(slug: string, lang: Locale) {
  return getAllArticles(lang).find((a) => a.slug === slug);
}

export function renderMarkdown(md: string) {
  const html = marked.parse(md, { async: false }) as string;
  // Wrap tables so wide ones scroll horizontally on small screens.
  return html
    // Open external links in a new tab so readers don't leave the article.
    .replace(/<a href="(https?:\/\/[^"]*)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"')
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");
}

export function formatDate(date: string, lang: Locale = "en") {
  if (!date) return "";
  return new Date(date + "T00:00:00").toLocaleDateString(lang === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
