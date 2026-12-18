import type { Metadata } from "next";
import Link from "next/link";
import { media } from "@/lib/media";
import { collections, programsIn } from "@/lib/programs";
import { Photo } from "@/components/Media";

export const metadata: Metadata = { title: "Collections" };

export default function Collections() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10">
      <p className="text-sm text-ink-soft"><Link href="/">Home</Link> / Collections</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold">Collections</h1>
      <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
        <Link href="/collections/all" className="flex aspect-square flex-col justify-end rounded-2xl bg-navy p-6 text-white">
          <span className="text-xl font-bold">All Programs</span>
        </Link>
        {collections.map((c) => (
          <Link key={c.slug} href={`/collections/${c.slug}`} className="group overflow-hidden rounded-2xl border border-line">
            <Photo item={media.category(c.slug, c.name)} sizes="(min-width: 1024px) 16vw, 50vw" />
            <div className="p-4">
              <p className="font-semibold group-hover:underline">{c.name}</p>
              <p className="text-sm text-ink-soft">{programsIn(c.slug).length} programmes</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
