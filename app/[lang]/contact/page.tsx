import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const { email, phone, wechat, youtube, bookingUrl } = site.contact;
  const items = [
    email && { label: "Email", value: email, href: `mailto:${email}` },
    phone && { label: "Phone", value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    wechat && { label: "WeChat", value: wechat },
    youtube && { label: "YouTube", value: "Watch my videos", href: youtube },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <section className="mx-auto max-w-3xl px-6 pt-12">
      <h1 className="text-4xl font-semibold tracking-tight">Let&apos;s talk</h1>
      <p className="mt-4 text-lg text-muted">
        Have a question about life insurance, coverage, or planning for your family? Reach out — I&apos;m happy to help.
      </p>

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
          Book a free consultation
        </a>
      )}
    </section>
  );
}
