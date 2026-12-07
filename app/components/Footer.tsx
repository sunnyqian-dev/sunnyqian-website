import Link from "next/link";
import { site } from "@/lib/site";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();
  return (
    <footer className="mt-24 bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {site.name}. For educational purposes only — not financial advice.</p>
        <div className="flex gap-6">
          <Link href="/articles" className="hover:text-accent">Articles</Link>
          <a href={site.contact.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-accent">YouTube</a>
          <Link href="/contact" className="hover:text-accent">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
