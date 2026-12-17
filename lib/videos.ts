// 新视频：在数组最前面加一条即可（YouTube 链接 + 中英文标题）
import type { Locale } from "./i18n";

type Localized = Record<Locale, string>;

export type Video = {
  title: Localized;
  url: string; // YouTube 链接，支持 watch?v= / youtu.be / shorts
  date: string; // YYYY-MM-DD
  description?: Localized;
};

export const videos: Video[] = [
  {
    title: {
      zh: "离婚时勾了不可撤销受益人，再婚后保单还能改吗？",
      en: "You Named Your Ex an Irrevocable Beneficiary. Can You Change It After You Remarry?",
    },
    url: "https://www.youtube.com/shorts/TRhINTlhqxQ",
    date: "2026-12-17",
    description: {
      zh: "离婚时把前任设为不可撤销受益人，再婚后改受益人、退保、抵押保单，都要先拿到对方的书面同意。",
      en: "Name your ex as an irrevocable beneficiary at divorce, and changing it, surrendering or pledging the policy after you remarry all need their written consent.",
    },
  },
  {
    title: {
      zh: "保费是你交的，保单却不归你？",
      en: "You Paid the Premiums, but the Policy Isn't Yours?",
    },
    url: "https://www.youtube.com/shorts/WHVYyFBf53Q",
    date: "2026-12-14",
    description: {
      zh: "替父母交保费，保险金却不一定归你。决定一切的是保单持有人。",
      en: "Paying your parents' premiums doesn't mean the payout is yours. The policy owner decides everything.",
    },
  },
  {
    title: {
      zh: "保单写前妻，遗嘱写妹妹，这笔钱归谁？",
      en: "Ex-Wife on the Policy, Sister in the Will: Who Gets the Money?",
    },
    url: "https://www.youtube.com/shorts/9DtqoKDxGVg",
    date: "2026-12-11",
    description: {
      zh: "离婚后忘了改受益人，遗嘱又写了妹妹。两份文件冲突时，保险金归谁？",
      en: "He never updated his beneficiary after a divorce, then left the policy to his sister in his will. When the two conflict, who gets paid?",
    },
  },
  {
    title: {
      zh: "买人寿保险，受益人写孩子还不够！少了这一项很麻烦",
      en: "Naming Your Child as Beneficiary Isn't Enough: Don't Skip This Step",
    },
    url: "https://www.youtube.com/shorts/qMk8wKsTKeI",
    date: "2026-12-11",
    description: {
      zh: "孩子未成年时，只写受益人还不够，还要指定受托人（Trustee）。",
      en: "When your child is a minor, naming them as beneficiary isn't enough. You also need to name a trustee.",
    },
  },
  {
    title: {
      zh: "离婚多年，前妻还能拿到他的人寿保险金吗？",
      en: "Divorced for Years: Can His Ex-Wife Still Get His Life Insurance?",
    },
    url: "https://www.youtube.com/shorts/Th9Q1tJdDLI",
    date: "2026-11-27",
    description: {
      zh: "离婚后没更新受益人，保险金可能还是会给前妻。",
      en: "If you don't update your beneficiary after a divorce, the payout may still go to your ex.",
    },
  },
];

export function youtubeId(url: string) {
  const m = url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return m?.[1] ?? null;
}

export function sortedVideos() {
  return [...videos].sort((a, b) => b.date.localeCompare(a.date));
}
