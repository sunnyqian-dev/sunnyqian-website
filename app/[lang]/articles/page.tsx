import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "../../components/ArticleCard";
import SectionHeading from "../../components/SectionHeading";
import { getAllArticles } from "@/lib/articles";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/articles">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).articles.title } : {};
}

export default async function ArticlesPage({ params }: PageProps<"/[lang]/articles">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).articles;
  // 只显示当前语言的文章（文章 frontmatter 里的 lang）
  const articles = getAllArticles(lang);

  return (
    <section className="mx-auto max-w-6xl px-6 pt-12">
      <SectionHeading title={t.title} eyebrow={t.eyebrow} />
      {articles.length > 0 ? (
        <div className="grid gap-x-4 gap-y-12 md:grid-cols-2">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} lang={lang} />)}
        </div>
      ) : (
        <p className="text-lg text-muted">{t.empty}</p>
      )}
    </section>
  );
}
