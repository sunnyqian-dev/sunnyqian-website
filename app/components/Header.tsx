import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Header() {
  return (
    <header className="bg-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="text-3xl font-semibold tracking-tight">
            {site.name}.
          </Link>
          <nav className="flex flex-wrap gap-x-7 gap-y-2 text-sm uppercase tracking-wider sm:text-base">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-accent transition-colors">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
