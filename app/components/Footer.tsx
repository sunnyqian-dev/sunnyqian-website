import Link from "next/link";
import { site } from "@/lib/site";
import { getDictionary, href, type Locale } from "@/lib/i18n";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer({ lang }: { lang: Locale }) {
  const year = await currentYear();
  const t = getDictionary(lang);
  return (
    <footer className="mt-24 bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {site.name}. {t.footer.disclaimer}</p>
        <div className="flex gap-6">
          <Link href={href(lang, "/articles")} className="hover:text-accent">{t.footer.articles}</Link>
          <a href={site.contact.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-accent">YouTube</a>
          <Link href={href(lang, "/contact")} className="hover:text-accent">{t.footer.contact}</Link>
        </div>
      </div>
    </footer>
  );
}
