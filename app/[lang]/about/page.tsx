import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Portrait from "../../components/Portrait";
import { getDictionary, hasLocale, href } from "@/lib/i18n";

// 文字内容（中英文）在 lib/i18n.ts 的 about 里修改

// 证书图片：放到 public/images/certificate.jpg 即会自动显示
const certificate = "/images/certificate.jpg";
const hasCertificate = fs.existsSync(path.join(process.cwd(), "public", certificate));

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).nav.about } : {};
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).about;

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 pt-12 md:grid-cols-[1fr_1.4fr]">
      <Portrait className="aspect-[3/4] w-full md:sticky md:top-8 md:self-start" />

      <div className="text-lg leading-relaxed text-[#374151]">
        <h1 className="text-4xl font-semibold tracking-tight text-ink">{t.title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-ink">{t.lead}</p>

        {/* 我为什么做“Sunny说” */}
        <h2 className="mt-12 text-2xl font-semibold tracking-tight text-ink">{t.whyTitle}</h2>
        <div className="mt-5 space-y-5">
          {t.whyParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="border-l-4 border-accent pl-5 font-medium text-ink">{t.whyHighlight}</p>
        </div>

        {/* 在这里，你可以找到 */}
        <h2 className="mt-12 text-2xl font-semibold tracking-tight text-ink">{t.offeringsTitle}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {t.offerings.map((o) => (
            <Link
              key={o.title}
              href={href(lang, o.href)}
              className="rounded-2xl border border-line bg-cream p-5 transition-colors hover:border-accent"
            >
              <h3 className="font-semibold text-ink">{o.title}</h3>
              <p className="mt-2 text-base text-muted">{o.text}</p>
            </Link>
          ))}
        </div>

        {/* 专业资质 */}
        <h2 className="mt-12 text-2xl font-semibold tracking-tight text-ink">{t.credentialsTitle}</h2>
        {hasCertificate ? (
          <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line">
            <Image src={certificate} alt={t.certificateAlt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-contain" />
          </div>
        ) : (
          <div className="mt-5 flex aspect-[4/3] w-full items-center justify-center rounded-2xl border-2 border-dashed border-line p-6 text-center text-sm text-muted">
            {t.certificateHint}
            {certificate}
          </div>
        )}

        <Link href={href(lang, "/contact")} className="mt-10 inline-block rounded-full bg-accent px-8 py-3 font-medium text-white hover:opacity-90">
          {t.cta}
        </Link>
      </div>
    </section>
  );
}
