import { reviews } from "@/lib/site";
import { SectionHead } from "./Section";

/** Hidden until real reviews are added in src/lib/site.ts. */
export function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <section id="reviews" className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <SectionHead eyebrow="Parent reviews" title="What parents say" center />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.parent + r.quote.slice(0, 20)} className="flex flex-col rounded-3xl bg-white p-7 shadow-sm">
              <p aria-hidden="true" className="font-display text-5xl leading-none text-gold">“</p>
              <blockquote className="mt-2 flex-1 text-lg leading-relaxed">{r.quote}</blockquote>
              <figcaption className="mt-5 font-bold">
                {r.parent} <span className="font-normal text-ink-soft">· {r.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
