// 网站基本信息 —— 修改这里即可更新全站内容
export const site = {
  name: "Sunny Qian",
  url: "https://sunnyqian.com",
  // 标语、标题、简介的中英文在 lib/i18n.ts 的 site 里
  // 把你的照片放到 public/images/sunny.jpg
  portrait: "/images/sunny.jpg",
  contact: {
    email: "sunnyqiantalks@gmail.com",
    phone: "",
    wechat: "",
    youtube: "https://www.youtube.com/channel/UCbrX3PV5lB6Rme36esJhYxA",
    bookingUrl: "",
  },
};

// 导航菜单：显示的文字在 lib/i18n.ts 的 nav 里（中英文）
export const nav = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/articles", key: "articles" },
  { href: "/videos", key: "videos" },
  { href: "/contact", key: "contact" },
] as const;
