import Link from "next/link";
import type { ReactNode } from "react";
import type { Program } from "@/lib/programs";
import { ProgramGrid } from "./ProgramCard";

const sorts = [
  { value: "", label: "Featured" },
  { value: "a-z", label: "Alphabetically, A–Z" },
  { value: "age", label: "Youngest first" },
];
const types = [
  { value: "", label: "All" },
  { value: "live", label: "Live classes" },
  { value: "video", label: "Video courses" },
];

type Params = { [k: string]: string | string[] | undefined };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const minAge = (p: Program) => parseInt(p.ages.replace(/\D+/, " ")) || 0;

export function CollectionView({
  base,
  title,
  description,
  items,
  sp,
  crumbs,
}: {
  base: string;
  title: string;
  description?: string;
  items: Program[];
  sp: Params;
  crumbs?: ReactNode;
}) {
  const sort = one(sp.sort);
  const type = one(sp.type);
  const q = one(sp.q);
  let list = type ? items.filter((p) => p.kind === type) : items;
  list = list.toSorted((a, b) => {
    if (sort === "a-z") return a.name.localeCompare(b.name);
    if (sort === "age") return minAge(a) - minAge(b) || a.rank - b.rank;
    return a.rank - b.rank;
  });

  const href = (patch: Record<string, string>) => {
    const params = new URLSearchParams({ ...(q && { q }), ...(sort && { sort }), ...(type && { type }), ...patch });
    for (const [k, v] of [...params]) if (!v) params.delete(k);
    const s = params.toString();
    return s ? `${base}?${s}` : base;
  };
  const chip = (on: boolean) => `rounded-full border px-3 py-1 ${on ? "border-navy bg-navy text-white" : "border-gray-300 hover:border-navy"}`;

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10">
      <p className="text-sm text-ink-soft">
        <Link href="/">Home</Link> / {crumbs ?? title}
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold">{title}</h1>
      {description && <p className="mt-2 max-w-3xl text-ink-soft">{description}</p>}

      <div className="mb-8 mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-ink-soft">{list.length} programmes</span>
          {types.map((t) => (
            <Link key={t.value} href={href({ type: t.value })} className={chip(type === t.value)}>
              {t.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {sorts.map((s) => (
            <Link key={s.value} href={href({ sort: s.value })} className={chip(sort === s.value)}>
              {s.label}
            </Link>
          ))}
        </div>
      </div>

      {list.length ? (
        <ProgramGrid programs={list} />
      ) : (
        <p className="py-20 text-center text-ink-soft">
          Nothing found.{" "}
          <Link href="/collections/all" className="font-semibold underline">
            See all programmes
          </Link>
        </p>
      )}
    </div>
  );
}
