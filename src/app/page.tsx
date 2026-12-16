import Link from "next/link";
import { courses } from "@/lib/courses";
import { media } from "@/lib/media";
import { puzzles } from "@/lib/puzzles";
import { site } from "@/lib/site";
import { Photo, Video } from "@/components/Media";
import { CourseCard } from "@/components/CourseCard";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { PlanCards } from "@/components/Plans";
import { CurrencySwitch } from "@/components/Prefs";
import { PuzzleBoard } from "@/components/PuzzleBoard";
import { Reviews } from "@/components/Reviews";
import { Schedule } from "@/components/Schedule";
import { Check, Eyebrow, SectionHead } from "@/components/Section";

const reasons = [
  { icon: "♞", title: "Small, friendly groups", text: "Four to six children of the same level, so every child gets attention and nobody gets left behind." },
  { icon: "🌍", title: "Times that suit you", text: "Classes are planned for families in the USA and Europe, and every time is shown in your own time zone." },
  { icon: "🧩", title: "Learning through play", text: "Stories, games and short puzzles keep young minds busy and make thinking ahead feel like fun." },
  { icon: "📈", title: "Progress you can see", text: "Weekly homework, a progress chart and a monthly note from the coach show how your child is growing." },
];

const steps = [
  { n: "1", title: "Book a free demo", text: "Choose a time that suits you. It takes two minutes." },
  { n: "2", title: `Meet ${site.coachName}`, text: "A relaxed 30-minute online class to find your child's level." },
  { n: "3", title: "Join the right class", text: "Start in a group or one-to-one class matched to your child." },
];

export default function Home() {
  const facts = [site.coach.rating, site.coach.yearsCoaching && `${site.coach.yearsCoaching}+ years coaching`, ...site.coach.certifications].filter(Boolean) as string[];
  return (
    <>
      {/* Hero */}
      <section className="hero-bg text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Eyebrow light>Online chess for ages 6–10 · USA &amp; Europe</Eyebrow>
            <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.0] sm:text-6xl xl:text-7xl">
              Smart moves, <span className="text-gold">happy minds.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              Live chess classes your child will look forward to, with coach {site.coachName}. Small groups, puzzles between lessons,
              and class times in your own time zone.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book" className="btn-gold px-7 py-4 text-lg">
                Book a free demo class
              </Link>
              <Link href="/classes" className="btn-ghost-light px-7 py-4 text-lg">
                Classes &amp; prices
              </Link>
            </div>
            <ul className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3 text-[15px] text-white/85">
              {["Free first class", "Live on Zoom or Meet", "Ages 6 to 10", "No experience needed"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="rounded-[1.75rem] bg-white/5 p-2 ring-1 ring-white/10">
              <Video item={media.introVideo} youtubeId={site.introYoutubeId} poster={media.introPoster} className="rounded-[1.4rem]" />
            </div>
            <p className="mt-3 text-center text-sm text-white/60">A quick hello from {site.coachName}</p>
          </div>
        </div>
        <div className="checker-strip h-3" />
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
        <SectionHead
          eyebrow="Why families choose us"
          title="Chess that builds focus, patience and confidence"
          intro="Chess teaches children to slow down, think ahead and keep trying after a mistake. Our classes make that feel like play."
          center
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-3xl border border-line bg-white p-7 transition hover:shadow-lg">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-3xl" aria-hidden="true">
                {r.icon}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Coach */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <Photo item={media.coachPortrait} className="mx-auto w-full max-w-md rounded-[2rem] shadow-2xl" sizes="(min-width: 1024px) 40vw, 90vw" />
          <div>
            <SectionHead eyebrow="Meet your coach" title={`Hello, I'm ${site.coachName}`} />
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              I teach chess to children aged 6 to 10 in live online classes, for families across the USA and Europe. My lessons
              are built around stories, games and puzzles, because young children learn best when they are having fun.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Every child moves at their own pace. Whether your child has never seen a chess board or already plays in tournaments,
              we start where they are and build from there.
            </p>
            {facts.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {facts.map((f) => (
                  <li key={f} className="rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm">
                    {f}
                  </li>
                ))}
              </ul>
            )}
            <Link href="/about" className="btn-navy mt-8 px-6 py-3.5">
              More about {site.coachName}
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
        <SectionHead eyebrow="Getting started" title="Three easy steps" center />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-3xl border border-line p-8">
              <span className="font-display text-6xl font-extrabold text-gold">{s.n}</span>
              <h3 className="mt-2 font-display text-2xl font-bold">{s.title}</h3>
              <p className="mt-2 text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Plans */}
      <section id="classes" className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Live classes" title="Pick the class that fits your child" intro="All classes are live on Zoom or Google Meet. Prices in your currency." />
            <CurrencySwitch />
          </div>
          <div className="mt-12">
            <PlanCards />
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHead eyebrow="Class times" title="This week's class times, in your time zone" intro="Choose your time zone and the times change to match. Tap a time to book a free demo." />
            <ul className="mt-6 space-y-2.5 text-ink-soft">
              <li className="flex gap-2.5"><Check />Summer time changes are handled for you</li>
              <li className="flex gap-2.5"><Check />Extra times can be arranged for one-to-one lessons</li>
            </ul>
          </div>
          <Schedule compact />
        </div>
      </section>

      {/* Courses */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              eyebrow="Video courses"
              title="Learn at home, any time"
              intro="Short video lessons with puzzles to practise. Watch on any device, as often as you like."
            />
            <Link href="/courses" className="btn-outline px-5 py-3">
              All courses
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {courses.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Puzzle */}
      <section className="hero-bg text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
          <SectionHead eyebrow="Free puzzle" title="Can your child solve it?" light />
          <div className="mt-10">
            <PuzzleBoard puzzle={puzzles[0]} dark />
          </div>
          <Link href="/puzzles" className="mt-8 inline-block font-bold text-gold hover:underline">
            More free puzzles →
          </Link>
        </div>
      </section>

      {/* Families */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
        <SectionHead eyebrow="For enrolled families" title="Everything in one place" center />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { title: "Student corner", text: "Join live classes, solve weekly homework puzzles, watch class replays and see progress grow.", href: "/student", cta: "Student login" },
            { title: "Parent area", text: "Monthly progress notes, attendance, invoices in your currency and easy rescheduling.", href: "/parents", cta: "Parent login" },
            { title: "Tournaments", text: "Friendly online tournaments for students, with a certificate for every player.", href: "/tournaments", cta: "See tournaments" },
          ].map((c) => (
            <div key={c.title} className="flex flex-col rounded-3xl border border-line p-7">
              <h3 className="font-display text-2xl font-bold">{c.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{c.text}</p>
              <Link href={c.href} className="btn-outline mt-6 py-3">
                {c.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Reviews />

      {/* FAQ */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="Questions" title="Questions parents ask" intro={<>Something else on your mind? <Link href="/contact" className="font-semibold text-navy underline">Get in touch</Link>.</>} />
          <Faq />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
