import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { site } from "@/lib/site";

const hasPortrait = fs.existsSync(path.join(process.cwd(), "public", site.portrait));

export default function Portrait({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-[#ebe6dd] ${className}`}>
      {hasPortrait ? (
        <Image src={site.portrait} alt={site.name} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted">
          Add your photo at public{site.portrait}
        </div>
      )}
    </div>
  );
}
