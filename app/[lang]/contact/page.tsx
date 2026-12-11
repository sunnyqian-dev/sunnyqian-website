import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).contact.title } : {};
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).contact;
  const { email, phone, wechat, youtube, bookingUrl } = site.contact;
  const items = [
    email && { label: t.email, value: email, href: `mailto:${email}` },
    phone && { label: t.phone, value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    wechat && { label: t.wechat, value: wechat },
    youtube && { label: t.youtube, value: t.youtubeValue, href: youtube },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <section className="mx-auto max-w-3xl px-6 pt-12">
      <h1 className="text-4xl font-semibold tracking-tight">{t.title}</h1>
      <p className="mt-4 text-lg text-muted">{t.intro}</p>

      <dl className="mt-10 divide-y divide-line border-y border-line">
        {items.map((i) => (
          <div key={i.label} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm uppercase tracking-wider text-muted">{i.label}</dt>
            <dd className="text-lg">
              {i.href ? (
                <a href={i.href} className="text-accent hover:underline" target={i.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                  {i.value}
                </a>
              ) : (
                i.value
              )}
            </dd>
          </div>
        ))}
      </dl>

      {bookingUrl && (
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-10 inline-block rounded-full bg-accent px-8 py-3 font-medium text-white hover:opacity-90">
          {t.booking}
        </a>
      )}
    </section>
  );
}
