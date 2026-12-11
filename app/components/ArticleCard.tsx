import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";
import { getDictionary, href, type Locale } from "@/lib/i18n";

export default function ArticleCard({ article, lang }: { article: Article; lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <Link href={href(lang, `/articles/${article.slug}`)} className="group block">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-cream">
        {article.cover ? (
          <Image
            src={article.cover}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-end bg-gradient-to-br from-[#efe9df] to-[#e3ddd2] p-6">
            <span className="text-sm uppercase tracking-wider text-muted">{article.category}</span>
          </div>
        )}
      </div>
      <h3 className="mt-4 text-2xl font-semibold leading-snug group-hover:text-accent transition-colors">
        {article.title}
      </h3>
      <p className="mt-1 text-muted">
        {article.category} · {t.articles.minRead(article.minutes)}
      </p>
    </Link>
  );
}
