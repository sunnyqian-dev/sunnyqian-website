// 中英文文案 —— 修改这里即可更新网站上的文字
// 每一项都要同时有 en（英文）和 zh（中文）两个版本

export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
// 记住访客选择的语言
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

// 切换按钮上显示的名字
export const localeNames: Record<Locale, string> = { en: "EN", zh: "中文" };
// <html lang="..."> 的值
export const htmlLang: Record<Locale, string> = { en: "en", zh: "zh-CN" };

const en = {
  site: {
    tagline: "Personal Finance · Insurance Knowledge",
    headline: "Clearer knowledge. More confident decisions.",
    intro: "I share practical knowledge and real-life stories to make financial topics easier to understand.",
  },
  nav: { home: "Home", about: "About", articles: "Articles", videos: "Videos", contact: "Contact" },
  languageSwitch: "Language",
  home: {
    greeting: "I'm Sunny.",
    moreAboutMe: "More about me →",
    latestArticles: "Latest Articles",
    latestArticlesEyebrow: "Thoughts, stories & practical knowledge",
    viewAll: "View all →",
    videos: "Watch & Learn",
    videosEyebrow: "Short videos on YouTube",
    allVideos: "All videos →",
    ctaTitle: "Have a question about your coverage?",
    ctaText: "Every family is different. Let's talk through your situation — no pressure, just clear answers.",
    ctaButton: "Get in touch",
  },
  about: {
    title: "About Sunny",
    lead: "I'm Sunny. I'm currently working toward my BC insurance licence. I moved to Canada in 2022 and now live in Coquitlam with my husband and our child.",
    whyTitle: "Why I started “Sunny Talks”",
    whyParagraphs: [
      "I worked as a software engineer for 11 years, 7 of them building insurance software. Every day I worked with policy data and insurance systems, but I only started thinking seriously about insurance after my child was born.",
      "As a new mom, I began planning our family's finances. In my spare time I studied insurance in depth, and I even trained to become an insurance broker. But my child was very young, work and family filled every hour, and there was no room to be a part-time broker, so I set it aside.",
      "When we moved to Canada, everything started over. RRSPs, TFSAs, all kinds of insurance: at first I was just as confused as anyone. Over the years, figuring things out while managing our family's finances, I built up real experience, and I no longer feel lost about our own plans.",
      "Now I'm lucky to have the chance to rethink my career. I believe insurance knowledge truly helps, whether for yourself or for others.",
    ],
    whyHighlight:
      "That's why I started “Sunny Talks”: to share the path I've walked and the mistakes I've made, through real cases and plain language, so you can avoid a few detours.",
    offeringsTitle: "What you'll find here",
    offerings: [
      { title: "Real cases", text: "Understand the key details of insurance through real stories", href: "/articles" },
      { title: "Practical knowledge", text: "Insurance, RRSPs, TFSAs and other money topics explained simply", href: "/articles" },
      { title: "“Sunny Talks” videos", text: "Learn one idea in just a few minutes", href: "/videos" },
      { title: "One-on-one chat", text: "Questions about your family's protection? Feel free to reach out", href: "/contact" },
    ],
    credentialsTitle: "Credentials",
    certificateAlt: "Professional certificate",
    certificateHint: "Certificate image: add it at public",
    cta: "Get in touch",
  },
  articles: {
    title: "Articles",
    eyebrow: "Thoughts, stories & practical knowledge",
    empty: "No articles yet. Check back soon.",
    back: "← All articles",
    minRead: (n: number) => `${n} min read`,
    ctaTitle: "Want to talk about your own situation?",
    ctaLink: "Get in touch →",
  },
  videos: {
    title: "Videos",
    eyebrow: "Short explainers on YouTube",
    subscribe: "Subscribe on YouTube →",
  },
  contact: {
    title: "Let's talk",
    intro: "Have a question about life insurance, coverage, or planning for your family? Reach out — I'm happy to help.",
    email: "Email",
    phone: "Phone",
    wechat: "WeChat",
    youtube: "YouTube",
    youtubeValue: "Watch my videos",
    booking: "Book a free consultation",
  },
  footer: {
    disclaimer: "For educational purposes only — not financial advice.",
    articles: "Articles",
    contact: "Contact",
  },
};

export type Dictionary = typeof en;

const zh: Dictionary = {
  site: {
    tagline: "个人理财 · 保险知识",
    headline: "把知识讲清楚，让决定更有底气。",
    intro: "我用实用知识和真实故事，让理财话题更容易看懂。",
  },
  nav: { home: "首页", about: "关于我", articles: "文章", videos: "视频", contact: "联系我" },
  languageSwitch: "语言",
  home: {
    greeting: "我是 Sunny。",
    moreAboutMe: "了解更多 →",
    latestArticles: "最新文章",
    latestArticlesEyebrow: "思考、故事与实用知识",
    viewAll: "查看全部 →",
    videos: "看视频学知识",
    videosEyebrow: "YouTube 短视频",
    allVideos: "全部视频 →",
    ctaTitle: "对自己的保障有疑问？",
    ctaText: "每个家庭的情况都不一样。我们可以一起聊聊你的情况，没有压力，只有清楚的解答。",
    ctaButton: "联系我",
  },
  about: {
    title: "关于 Sunny",
    lead: "我是 Sunny，正在考取BC省保险执照。2022年来到加拿大，现在和先生、孩子住在高贵林（Coquitlam）。",
    whyTitle: "我为什么做“Sunny说”",
    whyParagraphs: [
      "我做了11年软件工程师，其中7年在开发保险软件。那些年，我每天跟保单数据和系统打交道，但真正开始认真思考保险，是在孩子出生以后。",
      "当了妈妈，我开始为家庭做财务规划，也利用工作之余系统学习保险知识，还学习过做保险经纪人。只是那时孩子太小，工作和家庭已经占满了时间，兼职做经纪人实在顾不过来，只好先放下。",
      "来到加拿大后，一切从头开始。RRSP、TFSA、各种保险，我一开始也是一头雾水。这些年一边摸索一边管理家庭财务，慢慢积累了一些心得，对自己的规划也不再迷茫。",
      "现在，我很幸运有机会重新规划自己的职业。我相信，保险知识不论对自己还是对别人，都是真正有帮助的。",
    ],
    whyHighlight: "所以我开始做“Sunny说”，用真实案例和简单的语言，把我走过的路、踩过的坑分享出来，希望能帮你少走一些弯路。",
    offeringsTitle: "在这里，你可以找到",
    offerings: [
      { title: "真实案例", text: "从真实故事里看懂保险的关键细节", href: "/articles" },
      { title: "实用知识", text: "用简单的语言讲清楚保险、RRSP、TFSA等理财话题", href: "/articles" },
      { title: "“Sunny说”视频", text: "几分钟就能听懂一个知识点", href: "/videos" },
      { title: "一对一沟通", text: "对自己家庭的保障有疑问？欢迎联系我聊聊", href: "/contact" },
    ],
    credentialsTitle: "专业资质",
    certificateAlt: "专业资质证书",
    certificateHint: "证书图片：放到 public",
    cta: "联系我",
  },
  articles: {
    title: "文章",
    eyebrow: "思考、故事与实用知识",
    empty: "暂时还没有文章，敬请期待。",
    back: "← 全部文章",
    minRead: (n: number) => `阅读约 ${n} 分钟`,
    ctaTitle: "想聊聊你自己的情况？",
    ctaLink: "联系我 →",
  },
  videos: {
    title: "视频",
    eyebrow: "YouTube 上的知识短片",
    subscribe: "在 YouTube 订阅 →",
  },
  contact: {
    title: "联系我",
    intro: "对人寿保险、保障额度或家庭规划有疑问？欢迎联系我，很乐意帮忙。",
    email: "邮箱",
    phone: "电话",
    wechat: "微信",
    youtube: "YouTube",
    youtubeValue: "看我的视频",
    booking: "预约免费咨询",
  },
  footer: {
    disclaimer: "本网站内容仅供学习参考，不构成财务建议。",
    articles: "文章",
    contact: "联系我",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, zh };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

// 给站内链接加上语言前缀：href("zh", "/about") -> "/zh/about"
export function href(locale: Locale, path: string) {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
