import type { Metadata } from "next";
import { site } from "@/lib/site";
import { BookingForm } from "@/components/BookingForm";
import { Check, PageHero } from "@/components/Section";

export const metadata: Metadata = { title: "Book a free demo class", description: `Book a free 30-minute online chess class with ${site.coachName}.` };

export default function Book() {
  return (
    <>
      <PageHero
        eyebrow="Free demo class"
        title="Book a free 30-minute demo"
        intro={`Meet ${site.coachName} online, see how classes work, and find the right level for your child. It is completely free.`}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.4fr_0.6fr]">
        <BookingForm />
        <aside className="space-y-6">
          <div className="rounded-3xl bg-cream p-7">
            <h2 className="font-display text-2xl font-bold">In the demo</h2>
            <ul className="mt-4 space-y-3">
              {["A friendly chat and a few fun games", "A quick check of your child's level", "Advice on the best class or plan", "Time for your questions"].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          {site.bookingUrl && (
            <div className="rounded-3xl border border-line p-7">
              <h2 className="font-display text-2xl font-bold">Prefer to pick a slot yourself?</h2>
              <a href={site.bookingUrl} className="btn-navy mt-4 w-full py-3" rel="noopener">
                Open the booking calendar
              </a>
            </div>
          )}
        </aside>
      </section>
    </>
  );
}
