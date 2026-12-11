import Link from "next/link";
import ArticleCard from "./components/ArticleCard";
import VideoCard from "./components/VideoCard";
import Portrait from "./components/Portrait";
import SectionHeading from "./components/SectionHeading";
import { getAllArticles } from "@/lib/articles";
import { sortedVideos } from "@/lib/videos";
import { site } from "@/lib/site";

export default function Home() {
  const articles = getAllArticles().slice(0, 4);
  const videos = sortedVideos().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pt-10 pb-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-muted sm:text-base">{site.tagline}</p>
            <h1 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{site.headline}</h1>
            <p className="mt-10 text-3xl font-semibold">I&apos;m Sunny.</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{site.intro}</p>
            <Link href="/about" className="mt-2 inline-block text-lg font-medium text-accent hover:underline sm:text-xl">
              More about me →
            </Link>
          </div>
          <Portrait className="aspect-[3/4] w-full" />
        </div>
      </section>

      {/* Latest Articles */}
      <section className="mx-auto max-w-6xl px-6 pt-10">
        <div className="flex items-end justify-between">
          <SectionHeading title="Latest Articles" eyebrow="Thoughts, stories & practical knowledge" />
          <Link href="/articles" className="mb-6 shrink-0 text-accent hover:underline">View all →</Link>
        </div>
        <div className="grid gap-x-4 gap-y-10 md:grid-cols-2">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      {/* Videos */}
      {videos.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pt-20">
          <div className="flex items-end justify-between">
            <SectionHeading title="Watch & Learn" eyebrow="Short videos on YouTube" />
            <Link href="/videos" className="mb-6 shrink-0 text-accent hover:underline">All videos →</Link>
          </div>
          <div className="grid gap-x-4 gap-y-10 md:grid-cols-3">
            {videos.map((v) => <VideoCard key={v.url} video={v} />)}
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="mx-auto max-w-6xl px-6 pt-20">
        <div className="rounded-3xl bg-cream px-8 py-12 text-center sm:px-16">
          <h2 className="text-3xl font-semibold tracking-tight">Have a question about your coverage?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            Every family is different. Let&apos;s talk through your situation — no pressure, just clear answers.
          </p>
          <Link href="/contact" className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-medium text-white hover:opacity-90">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
