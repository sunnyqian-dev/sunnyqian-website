import Link from "next/link";
import { nav, site } from "@/lib/site";
import { getDictionary, href, type Locale } from "@/lib/i18n";
import LanguageSwitch from "./LanguageSwitch";

export default function Header({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <header className="bg-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-4">
            <Link href={href(lang, "/")} className="text-3xl font-semibold tracking-tight">
              {site.name}
            </Link>
            {/* 手机上切换按钮显示在名字右边 */}
            <div className="sm:hidden">
              <LanguageSwitch current={lang} label={t.languageSwitch} />
            </div>
          </div>
          <div className="flex items-center gap-7">
            <nav className="flex flex-wrap gap-x-7 gap-y-2 text-sm uppercase tracking-wider sm:text-base">
              {nav.map((n) => (
                <Link key={n.href} href={href(lang, n.href)} className="hover:text-accent transition-colors">
                  {t.nav[n.key]}
                </Link>
              ))}
            </nav>
            <div className="hidden sm:block">
              <LanguageSwitch current={lang} label={t.languageSwitch} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
