import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CollectionView } from "@/components/CollectionView";
import { collections, getCollection, programsIn } from "@/lib/programs";

export function generateStaticParams() {
  return [{ handle: "all" }, ...collections.map((c) => ({ handle: c.slug }))];
}

export async function generateMetadata({ params }: PageProps<"/collections/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const col = handle === "all" ? { name: "All Programs", description: "" } : getCollection(handle);
  return col ? { title: col.name, description: col.description || undefined } : {};
}

export default async function CollectionPage({ params, searchParams }: PageProps<"/collections/[handle]">) {
  const { handle } = await params;
  const col = handle === "all" ? { name: "All Programs", description: "Every live class and video course for children aged 6 to 10." } : getCollection(handle);
  if (!col) notFound();
  return (
    <CollectionView
      base={`/collections/${handle}`}
      title={col.name}
      description={col.description}
      items={programsIn(handle)}
      sp={await searchParams}
      crumbs={
        <>
          <Link href="/collections">Collections</Link> / {col.name}
        </>
      }
    />
  );
}
