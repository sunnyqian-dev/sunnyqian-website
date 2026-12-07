import type { Metadata } from "next";
import Link from "next/link";
import Portrait from "../components/Portrait";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 pt-12 md:grid-cols-[1fr_1.4fr]">
      <Portrait className="aspect-[3/4] w-full" />
      <div className="text-lg leading-relaxed text-[#374151]">
        <h1 className="text-4xl font-semibold tracking-tight text-ink">About Sunny</h1>
        {/* TODO: 替换成你自己的介绍 */}
        <p className="mt-6">
          I&apos;m a licensed insurance broker who believes financial decisions shouldn&apos;t feel overwhelming.
          My goal is to explain insurance and personal finance in plain language, so you can make choices that fit your life.
        </p>
        <p className="mt-4">
          Through articles and short videos, I share practical knowledge and real stories from the families I work with.
        </p>
        <Link href="/contact" className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-medium text-white hover:opacity-90">
          Get in touch
        </Link>
      </div>
    </section>
  );
}
