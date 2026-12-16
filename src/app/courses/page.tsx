import type { Metadata } from "next";
import { courses } from "@/lib/courses";
import { CourseCard } from "@/components/CourseCard";
import { CtaBand } from "@/components/CtaBand";
import { CurrencySwitch } from "@/components/Prefs";
import { PageHero } from "@/components/Section";

export const metadata: Metadata = { title: "Video courses", description: "Recorded chess video courses for children aged 6 to 10. Watch any time." };

export default function Courses() {
  return (
    <>
      <PageHero
        eyebrow="Video courses"
        title="Chess video courses for young learners"
        intro="Short, friendly video lessons with puzzles to practise. Buy once and watch as often as you like."
      />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex justify-end">
          <CurrencySwitch />
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {courses.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
        <div className="mt-12 grid gap-4 rounded-3xl bg-cream p-7 sm:grid-cols-3">
          {[
            ["Watch anywhere", "On a laptop, tablet or phone."],
            ["Protected videos", "Lessons stream to your family's account only."],
            ["Practice included", "Puzzles after every lesson."],
          ].map(([t, d]) => (
            <div key={t}>
              <p className="font-display text-xl font-bold">{t}</p>
              <p className="text-ink-soft">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
