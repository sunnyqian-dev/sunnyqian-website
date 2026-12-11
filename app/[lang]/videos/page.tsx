import type { Metadata } from "next";
import SectionHeading from "../components/SectionHeading";
import VideoCard from "../components/VideoCard";
import { sortedVideos } from "@/lib/videos";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Videos" };

export default function VideosPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-12">
      <div className="flex items-end justify-between">
        <SectionHeading title="Videos" eyebrow="Short explainers on YouTube" />
        <a href={site.contact.youtube} target="_blank" rel="noopener noreferrer" className="mb-6 shrink-0 text-accent hover:underline">
          Subscribe on YouTube →
        </a>
      </div>
      <div className="grid gap-x-4 gap-y-12 md:grid-cols-3">
        {sortedVideos().map((v) => <VideoCard key={v.url} video={v} />)}
      </div>
    </section>
  );
}
