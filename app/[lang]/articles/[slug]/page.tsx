import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatDate, getAllSlugs, getArticle, renderMarkdown } from "@/lib/articles";
import { getDictionary, hasLocale, href, locales } from "@/lib/i18n";

// 每篇文章都有 /en 和 /zh 两个网址，显示对应语言的版本（没有翻译时显示原文）
export function generateStaticParams() {
  return locales.flatMap((lang) => getAllSlugs().map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/articles/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const a = getArticle(slug, lang);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: { title: a.title, description: a.excerpt, type: "article", images: a.cover ? [a.cover] : undefined },
  };
}

// 页面框架先显示，文章内容在 Suspense 里加载，切换页面更快
export default function ArticlePage({ params }: PageProps<"/[lang]/articles/[slug]">) {
  return (
    <Suspense fallback={<div className="mx-auto min-h-[60vh] max-w-3xl px-6 pt-12" />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: { params: PageProps<"/[lang]/articles/[slug]">["params"] }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const article = getArticle(slug, lang);
  if (!article) notFound();
  const t = getDictionary(lang).articles;

  return (
    <article lang={article.lang === "zh" ? "zh-CN" : "en"} className="mx-auto max-w-3xl px-6 pt-12">
      <Link href={href(lang, "/articles")} className="text-accent hover:underline">{t.back}</Link>
      <p className="mt-8 text-sm uppercase tracking-wider text-muted">
        {article.category} · {t.minRead(article.minutes)}
      </p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{article.title}</h1>
      <p className="mt-4 text-muted">{formatDate(article.date, lang)}</p>
      {article.cover && (
        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl">
          <Image src={article.cover} alt="" fill priority sizes="768px" className="object-cover" />
        </div>
      )}
      <div className="prose-article mt-10" dangerouslySetInnerHTML={{ __html: renderMarkdown(article.body) }} />
      <div className="mt-16 rounded-2xl bg-cream p-8">
        <p className="text-xl font-semibold">{t.ctaTitle}</p>
        <Link href={href(lang, "/contact")} className="mt-3 inline-block font-medium text-accent hover:underline">{t.ctaLink}</Link>
      </div>
    </article>
  );
}
