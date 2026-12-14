import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "../components/ArticleCard";
import VideoCard from "../components/VideoCard";
import Portrait from "../components/Portrait";
import SectionHeading from "../components/SectionHeading";
import { getAllArticles } from "@/lib/articles";
import { sortedVideos } from "@/lib/videos";
import { getDictionary, hasLocale, href } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const articles = getAllArticles(lang).slice(0, 4);
  const videos = sortedVideos().slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pt-10 pb-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-muted sm:text-base">{t.site.tagline}</p>
            <h1 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{t.site.headline}</h1>
            <p className="mt-10 text-3xl font-semibold">{t.home.greeting}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{t.site.intro}</p>
            <Link href={href(lang, "/about")} className="mt-2 inline-block text-lg font-medium text-accent hover:underline sm:text-xl">
              {t.home.moreAboutMe}
            </Link>
          </div>
          <Portrait className="aspect-[3/4] w-full" />
        </div>
      </section>

      {/* Latest Articles */}
      {articles.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pt-10">
          <div className="flex items-end justify-between">
            <SectionHeading title={t.home.latestArticles} eyebrow={t.home.latestArticlesEyebrow} />
            <Link href={href(lang, "/articles")} className="mb-6 shrink-0 text-accent hover:underline">{t.home.viewAll}</Link>
          </div>
          <div className="grid gap-x-4 gap-y-10 md:grid-cols-2">
            {articles.map((a) => <ArticleCard key={a.slug} article={a} lang={lang} />)}
          </div>
        </section>
      )}

      {/* Videos */}
      {videos.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pt-20">
          <div className="flex items-end justify-between">
            <SectionHeading title={t.home.videos} eyebrow={t.home.videosEyebrow} />
            <Link href={href(lang, "/videos")} className="mb-6 shrink-0 text-accent hover:underline">{t.home.allVideos}</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {videos.map((v) => <VideoCard key={v.url} video={v} lang={lang} />)}
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="mx-auto max-w-6xl px-6 pt-20">
        <div className="rounded-3xl bg-cream px-8 py-12 text-center sm:px-16">
          <h2 className="text-3xl font-semibold tracking-tight">{t.home.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">{t.home.ctaText}</p>
          <Link href={href(lang, "/contact")} className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-medium text-white hover:opacity-90">
            {t.home.ctaButton}
          </Link>
        </div>
      </section>
    </>
  );
}
