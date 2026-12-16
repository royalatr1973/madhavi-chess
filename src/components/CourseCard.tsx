import Link from "next/link";
import type { Course } from "@/lib/courses";
import { media } from "@/lib/media";
import { Photo } from "./Media";
import { Price } from "./Prefs";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative">
        <Photo item={{ ...media.courseCover(course.slug), label: course.name }} sizes="(min-width: 768px) 33vw, 100vw" />
        <span className="absolute left-3 top-3 rounded-lg bg-gold px-2.5 py-1 text-xs font-bold text-navy">
          {course.lessons.length} video lessons
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold text-ink-soft">
          {course.ages} · {course.level}
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold group-hover:underline">{course.name}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{course.summary}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <Price prices={course.prices} className="font-display text-2xl font-extrabold" />
          <span className="text-sm font-bold text-navy">View course →</span>
        </div>
      </div>
    </Link>
  );
}
