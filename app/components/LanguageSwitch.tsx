"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/lib/i18n";

// 右上角语言切换：保持在同一页面，只换语言前缀（/en/about <-> /zh/about）
export default function LanguageSwitch({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(en|zh)(?=\/|$)/, "");

  return (
    <div role="group" aria-label={label} className="flex shrink-0 rounded-full border border-line bg-paper p-1 text-sm">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          lang={l === "zh" ? "zh-CN" : "en"}
          aria-current={l === current ? "true" : undefined}
          onClick={() => {
            document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
          }}
          className={`rounded-full px-3 py-1 transition-colors ${
            l === current ? "bg-accent text-white" : "text-muted hover:text-accent"
          }`}
        >
          {localeNames[l]}
        </Link>
      ))}
    </div>
  );
}
