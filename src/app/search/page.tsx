import type { Metadata } from "next";
import { CollectionView } from "@/components/CollectionView";
import { searchPrograms } from "@/lib/programs";

export const metadata: Metadata = { title: "Search" };

export default async function Search({ searchParams }: PageProps<"/search">) {
  const sp = await searchParams;
  const q = (Array.isArray(sp.q) ? sp.q[0] : sp.q) ?? "";
  return (
    <>
      <form action="/search" role="search" className="mx-auto max-w-3xl px-4 pt-10">
        <input
          name="q"
          defaultValue={q}
          aria-label="Search programmes"
          placeholder="Search classes, courses, tactics…"
          className="w-full rounded-full border border-gray-300 px-5 py-3 outline-none focus:border-navy"
        />
      </form>
      <CollectionView base="/search" title={q ? `Search results for “${q}”` : "Search"} items={searchPrograms(q)} sp={sp} />
    </>
  );
}
