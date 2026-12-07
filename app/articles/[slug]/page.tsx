import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllArticles, getArticle, renderMarkdown } from "@/lib/articles";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: { title: a.title, description: a.excerpt, type: "article", images: a.cover ? [a.cover] : undefined },
  };
}

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 pt-12">
      <Link href="/articles" className="text-accent hover:underline">← All articles</Link>
      <p className="mt-8 text-sm uppercase tracking-wider text-muted">
        {article.category} · {article.readTime}
      </p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{article.title}</h1>
      <p className="mt-4 text-muted">{formatDate(article.date)}</p>
      {article.cover && (
        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl">
          <Image src={article.cover} alt="" fill priority sizes="768px" className="object-cover" />
        </div>
      )}
      <div className="prose-article mt-10" dangerouslySetInnerHTML={{ __html: renderMarkdown(article.body) }} />
      <div className="mt-16 rounded-2xl bg-cream p-8">
        <p className="text-xl font-semibold">Want to talk about your own situation?</p>
        <Link href="/contact" className="mt-3 inline-block font-medium text-accent hover:underline">Get in touch →</Link>
      </div>
    </article>
  );
}
