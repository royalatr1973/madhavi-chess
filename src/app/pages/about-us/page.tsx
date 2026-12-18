import type { Metadata } from "next";
import Link from "next/link";
import { media } from "@/lib/media";
import { site } from "@/lib/site";
import { Photo, Video } from "@/components/Media";
import { CtaBand } from "@/components/CtaBand";
import { Check, PageHero, SectionHead } from "@/components/Section";

export const metadata: Metadata = { title: `About ${site.coachName}`, description: `Meet ${site.coachName}, online chess coach for children aged 5 to 15.` };

export default function About() {
  const { rating, yearsCoaching, certifications, basedIn } = site.coach;
  const facts = [
    rating && { k: "Rating", v: rating },
    yearsCoaching && { k: "Coaching for", v: `${yearsCoaching}+ years` },
    basedIn && { k: "Based in", v: basedIn },
    ...certifications.map((c) => ({ k: "Certified", v: c })),
  ].filter(Boolean) as { k: string; v: string }[];

  return (
    <>
      <PageHero eyebrow="About" title={`Meet ${site.coachName}`} intro="A patient, playful chess coach for young children." />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid h-fit gap-4">
          <Photo item={media.coachPortrait} className="w-full rounded-[2rem] shadow-xl" sizes="(min-width: 1024px) 40vw, 100vw" priority />
          <Video item={media.introVideo} youtubeId={site.introYoutubeId} poster={media.introPoster} className="rounded-2xl" />
        </div>
        <div>
          <SectionHead eyebrow="My story" title="Why I teach chess to children" />
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>
              I teach chess to children aged 5 to 15 in live online classes, for families across the USA and Europe.
            </p>
            <p>
              Chess gives young children something rare: a reason to sit still, think carefully, and try again after a mistake.
              I keep lessons light and playful, with stories, mini games and puzzles, so children build these habits without
              noticing they are working hard.
            </p>
            <p>
              I keep groups small so I can get to know every child, and I share regular notes with parents so you always know how
              your child is getting on.
            </p>
          </div>
          {facts.length > 0 && (
            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.k + f.v} className="rounded-2xl bg-cream p-4">
                  <dt className="text-sm text-ink-soft">{f.k}</dt>
                  <dd className="font-display text-xl font-bold">{f.v}</dd>
                </div>
              ))}
            </dl>
          )}
          <h2 className="mt-10 font-display text-3xl font-bold">How I teach</h2>
          <ul className="mt-4 space-y-3 text-[17px]">
            {[
              "Short lessons with lots of hands-on play",
              "Puzzles every week to build pattern recognition",
              "Praise for good thinking, not just for winning",
              "A clear next step for every child after every class",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <Check />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <SectionHead eyebrow="In class" title="What a lesson looks like" intro="Each class mixes a short lesson, a game against the coach or classmates, and puzzles to try at home." />
            <Photo item={media.coachTeaching} className="rounded-3xl" />
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3">
            {media.gallery.map((g) => (
              <Photo key={g.src} item={g} className="rounded-2xl" sizes="(min-width: 768px) 33vw, 50vw" />
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Photos of children are only shared with their parents&apos; written permission. <Link href="/pages/privacy-policy" className="underline">Our privacy promise</Link>.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
