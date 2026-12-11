import type { Metadata } from "next";
import ArticleCard from "../components/ArticleCard";
import SectionHeading from "../components/SectionHeading";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = { title: "Articles" };

export default function ArticlesPage() {
  const articles = getAllArticles();
  return (
    <section className="mx-auto max-w-6xl px-6 pt-12">
      <SectionHeading title="Articles" eyebrow="Thoughts, stories & practical knowledge" />
      <div className="grid gap-x-4 gap-y-12 md:grid-cols-2">
        {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
    </section>
  );
}
