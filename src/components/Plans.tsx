import Link from "next/link";
import { media } from "@/lib/media";
import { plans } from "@/lib/site";
import { Photo } from "./Media";
import { Price } from "./Prefs";
import { Check } from "./Section";

const photo = { group: media.planGroup, private: media.planPrivate, camp: media.planCamp } as const;

export function PlanCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((p) => (
        <article
          key={p.id}
          className={`relative flex flex-col overflow-hidden rounded-3xl border bg-white ${p.featured ? "border-gold shadow-xl shadow-gold/15" : "border-line"}`}
        >
          {p.featured && (
            <span className="absolute right-4 top-4 z-10 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">Most popular</span>
          )}
          <Photo item={photo[p.id as keyof typeof photo] ?? media.planGroup} sizes="(min-width: 768px) 33vw, 100vw" />
          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-display text-2xl font-bold">{p.name}</h3>
            <p className="mt-1 text-ink-soft">{p.summary}</p>
            <Price prices={p.prices} per={p.per} className="mt-4 font-display text-3xl font-extrabold" />
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-2.5">
                  <Check />
                  {pt}
                </li>
              ))}
            </ul>
            <Link href="/book" className={`mt-6 py-3 ${p.featured ? "btn-gold" : "btn-navy"}`}>
              Start with a free demo
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
