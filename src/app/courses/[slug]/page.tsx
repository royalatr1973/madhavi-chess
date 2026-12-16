import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, getCourse } from "@/lib/courses";
import { media } from "@/lib/media";
import { Video } from "@/components/Media";
import { CurrencySwitch, Price } from "@/components/Prefs";
import { Check } from "@/components/Section";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const c = getCourse((await params).slug);
  return c ? { title: c.name, description: c.summary } : {};
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const course = getCourse((await params).slug);
  if (!course) notFound();
  return (
    <>
      <section className="hero-bg text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm text-white/60">
              <Link href="/courses" className="hover:text-white">Video courses</Link> / {course.name}
            </p>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-gold">
              {course.ages} · {course.level} · {course.lessons.length} lessons
            </p>
            <h1 className="mt-3 font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl">{course.name}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/80">{course.summary}</p>
          </div>
          <div>
            <Video item={{ ...media.coursePreview(course.slug), label: "Free preview lesson" }} youtubeId={course.previewYoutubeId} poster={media.courseCover(course.slug)} className="rounded-3xl ring-1 ring-white/10" />
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <h2 className="font-display text-3xl font-bold">What your child will learn</h2>
          <ul className="mt-5 space-y-3 text-[17px]">
            {course.outcomes.map((o) => (
              <li key={o} className="flex gap-3">
                <Check />
                {o}
              </li>
            ))}
          </ul>
          <h2 className="mt-12 font-display text-3xl font-bold">Lessons</h2>
          <ol className="mt-5 divide-y divide-line rounded-3xl border border-line">
            {course.lessons.map((l, i) => (
              <li key={l.title} className="flex items-center gap-4 p-4">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-cream font-bold">{i + 1}</span>
                <span className="flex-1 font-medium">{l.title}</span>
                {i === 0 ? (
                  <span className="rounded-full bg-gold/25 px-3 py-1 text-xs font-bold">Free preview</span>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-soft" aria-label="Unlocks after purchase">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                )}
                {l.minutes && <span className="text-sm text-ink-soft">{l.minutes} min</span>}
              </li>
            ))}
          </ol>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-line p-7 shadow-lg">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink-soft">Full course</p>
              <CurrencySwitch />
            </div>
            <Price prices={course.prices} className="mt-4 font-display text-4xl font-extrabold" />
            {course.buyUrl ? (
              <a href={course.buyUrl} className="btn-gold mt-5 w-full py-4 text-lg" rel="noopener">
                Buy course
              </a>
            ) : (
              <Link href="/contact" className="btn-gold mt-5 w-full py-4 text-lg">
                Ask about this course
              </Link>
            )}
            <ul className="mt-6 space-y-2.5 text-[15px]">
              {["Lifetime access for your family", "Watch on any device", "Puzzles after every lesson"].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-ink-soft">
              Videos stream only and show the student&apos;s name faintly on screen, so they stay within your family.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
