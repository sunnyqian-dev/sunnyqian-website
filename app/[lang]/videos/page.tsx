import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectionHeading from "../../components/SectionHeading";
import VideoCard from "../../components/VideoCard";
import { sortedVideos } from "@/lib/videos";
import { site } from "@/lib/site";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/videos">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).videos.title } : {};
}

export default async function VideosPage({ params }: PageProps<"/[lang]/videos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).videos;

  return (
    <section className="mx-auto max-w-6xl px-6 pt-12">
      <div className="flex items-end justify-between">
        <SectionHeading title={t.title} eyebrow={t.eyebrow} />
        <a href={site.contact.youtube} target="_blank" rel="noopener noreferrer" className="mb-6 shrink-0 text-accent hover:underline">
          {t.subscribe}
        </a>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {sortedVideos().map((v) => <VideoCard key={v.url} video={v} lang={lang} />)}
      </div>
    </section>
  );
}
