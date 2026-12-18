import type { Metadata } from "next";
import { media } from "@/lib/media";
import { Photo } from "@/components/Media";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { PlanCards } from "@/components/Plans";
import { CurrencySwitch } from "@/components/Prefs";
import { Schedule } from "@/components/Schedule";
import { Check, PageHero, SectionHead } from "@/components/Section";

export const metadata: Metadata = { title: "Live classes & prices", description: "Live online chess classes for ages 5–15: small groups, one-to-one lessons and holiday camps." };

const levels = [
  { name: "Pawn", ages: "Ages 5–15", text: "How the pieces move, simple captures and first checkmates." },
  { name: "Knight", ages: "Ages 5–15", text: "Basic tactics, safe openings and winning with extra pieces." },
  { name: "Rook", ages: "Ages 5–15", text: "Combinations, endgames and playing in tournaments." },
];

export default function Classes() {
  return (
    <>
      <PageHero
        eyebrow="Live classes"
        title="Live online classes, in your time zone"
        intro="Small groups and private lessons on Zoom or Google Meet, for children aged 5 to 15."
      />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Plans" title="Classes and prices" intro="Every family starts with a free demo class, so you only choose a plan once you know it's a good fit." />
          <CurrencySwitch />
        </div>
        <div className="mt-12">
          <PlanCards />
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Inside a class" title="What happens in a 45-minute class" />
            <ul className="mt-6 space-y-3 text-[17px]">
              {[
                "A warm-up puzzle to get everyone thinking",
                "A short lesson on one new idea, with examples on screen",
                "Practice games and mini-challenges in pairs",
                "Homework puzzles to try during the week",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Photo item={media.liveClass} className="rounded-3xl shadow-xl" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHead eyebrow="Levels" title="A group for every stage" center />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {levels.map((l) => (
            <div key={l.name} className="rounded-3xl border border-line p-7">
              <p className="text-sm font-semibold text-ink-soft">{l.ages}</p>
              <h3 className="mt-1 font-display text-3xl font-bold">{l.name}</h3>
              <p className="mt-2 text-ink-soft">{l.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="times" className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <SectionHead eyebrow="Class times" title="Times this week" intro="Shown in the time zone you choose. Tap a time to book your free demo." />
          <div className="mt-10">
            <Schedule />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20">
        <SectionHead eyebrow="Questions" title="Good to know" center />
        <div className="mt-10">
          <Faq />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
