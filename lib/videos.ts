// 新视频：在数组最前面加一条即可（只需 YouTube 链接）
export type Video = {
  title: string;
  url: string; // YouTube 链接，支持 watch?v= / youtu.be / shorts
  date: string; // YYYY-MM-DD
  description?: string;
};

export const videos: Video[] = [
  {
    title: "Naming Your Child as Life Insurance Beneficiary in BC? Don't Forget This Step",
    url: "https://www.youtube.com/shorts/tZER7nE30zE",
    date: "2026-12-07",
    description: "Trustee is very important when you name your child as a beneficiary.",
  }
];

export function youtubeId(url: string) {
  const m = url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return m?.[1] ?? null;
}

export function sortedVideos() {
  return [...videos].sort((a, b) => b.date.localeCompare(a.date));
}
