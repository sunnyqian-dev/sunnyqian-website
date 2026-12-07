// 新视频：在数组最前面加一条即可（只需 YouTube 链接）
export type Video = {
  title: string;
  url: string; // YouTube 链接，支持 watch?v= / youtu.be / shorts
  date: string; // YYYY-MM-DD
  description?: string;
};

export const videos: Video[] = [
  {
    title: "Term vs. Whole Life Insurance — Explained Simply",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    date: "2026-11-20",
    description: "The key differences, and how to think about which fits your family.",
  },
  {
    title: "3 Questions to Ask Before Buying Any Policy",
    url: "https://youtu.be/dQw4w9WgXcQ",
    date: "2026-11-05",
  },
];

export function youtubeId(url: string) {
  const m = url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return m?.[1] ?? null;
}

export function sortedVideos() {
  return [...videos].sort((a, b) => b.date.localeCompare(a.date));
}
