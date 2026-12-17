import { youtubeId, type Video } from "@/lib/videos";
import type { Locale } from "@/lib/i18n";

export default function VideoCard({ video, lang }: { video: Video; lang: Locale }) {
  const id = youtubeId(video.url);
  return (
    <a href={video.url} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-cream">
        {id && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            // maxresdefault follows the cover set in YouTube (the vertical oar* images don't
            // update when the cover changes); object-cover crops its center to the 9:16 Short.
            src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-md transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-ink" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </span>
      </div>
      <h3 className="mt-3 text-base font-semibold leading-snug group-hover:text-accent transition-colors">
        {video.title[lang]}
      </h3>
      {video.description && <p className="mt-1 line-clamp-2 text-sm text-muted">{video.description[lang]}</p>}
    </a>
  );
}
