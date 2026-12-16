import type { Metadata } from "next";
import Link from "next/link";
import { puzzles } from "@/lib/puzzles";
import { PuzzleBoard } from "@/components/PuzzleBoard";
import { PageHero } from "@/components/Section";

export const metadata: Metadata = { title: "Free chess puzzles for kids", description: "Free checkmate-in-one chess puzzles for children. No login needed." };

export default function Puzzles() {
  return (
    <>
      <PageHero
        eyebrow="Free puzzles"
        title="Chess puzzles for curious kids"
        intro="Free for everyone, no login needed. Tap a white piece, then the square it should move to."
      />
      <div className="mx-auto max-w-6xl space-y-20 px-5 py-16">
        {puzzles.map((p, i) => (
          <section key={p.id} aria-labelledby={`p-${p.id}`} className={i % 2 ? "rounded-[2rem] bg-cream p-6 sm:p-10" : "p-0 sm:px-10"}>
            <h2 id={`p-${p.id}`} className="sr-only">
              Puzzle {i + 1}: {p.title}
            </h2>
            <PuzzleBoard puzzle={p} />
          </section>
        ))}
        <p className="text-center text-lg text-ink-soft">
          Students get 10 new puzzles every week in the <Link href="/student" className="font-semibold text-navy underline">student corner</Link>.
        </p>
      </div>
    </>
  );
}
