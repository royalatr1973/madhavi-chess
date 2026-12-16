import type { Metadata } from "next";
import { media } from "@/lib/media";
import { tournaments } from "@/lib/site";
import { Photo } from "@/components/Media";
import { CtaBand } from "@/components/CtaBand";
import { Check, PageHero, SectionHead } from "@/components/Section";

export const metadata: Metadata = { title: "Tournaments", description: "Friendly online chess tournaments for students aged 6 to 10." };

export default function Tournaments() {
  return (
    <>
      <PageHero
        eyebrow="Tournaments"
        title="Friendly online tournaments"
        intro="A safe, fun first taste of competition, played online with classmates from around the world."
      />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="How it works" title="Every player wins something" />
          <ul className="mt-6 space-y-3 text-[17px]">
            {[
              "Played online on Lichess or Chess.com in a private, students-only arena",
              "Short games, sorted by age and level",
              "A certificate for every child who takes part",
              "Results and a leaderboard shared with families",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <Check />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <Photo item={media.tournamentBanner} className="rounded-3xl shadow-xl" />
      </section>
      <section className="bg-cream">
        <div className="mx-auto max-w-4xl px-5 py-20">
          <SectionHead eyebrow="Calendar" title="Upcoming tournaments" center />
          {tournaments.length === 0 ? (
            <p className="mx-auto mt-8 max-w-xl rounded-3xl bg-white p-8 text-center text-lg text-ink-soft">
              New dates are announced to enrolled families first. Book a free demo to join the next one.
            </p>
          ) : (
            <ul className="mt-10 divide-y divide-line rounded-3xl bg-white">
              {tournaments.map((t) => (
                <li key={t.name + t.date} className="flex flex-wrap items-center justify-between gap-4 p-6">
                  <div>
                    <p className="font-display text-2xl font-bold">{t.name}</p>
                    <p className="text-ink-soft">
                      {t.date} · {t.platform}
                    </p>
                  </div>
                  {t.link && (
                    <a href={t.link} className="btn-navy px-5 py-2.5" rel="noopener">
                      Register
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
