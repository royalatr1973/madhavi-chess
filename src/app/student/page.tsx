import type { Metadata } from "next";
import { Card, LoginCard, PreviewBadge } from "@/components/PortalPreview";
import { PageHero } from "@/components/Section";

export const metadata: Metadata = { title: "Student corner", description: "Classes, homework puzzles, progress and video courses for enrolled students." };

const progress = [
  ["Jul", 30], ["Aug", 45], ["Sep", 40], ["Oct", 60], ["Nov", 72], ["Dec", 88],
] as const;

export default function Student() {
  return (
    <>
      <PageHero eyebrow="Student corner" title="Your chess home" intro="Join classes, solve homework puzzles, watch replays and watch your progress grow." />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.75fr_1.25fr]">
        <LoginCard who="Student" />
        <div className="rounded-3xl bg-cream p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold">What students will see</h2>
            <PreviewBadge />
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Card title="Next live class">
              <p className="font-display text-2xl font-bold">Saturday · 9:00 AM</p>
              <p className="text-sm text-ink-soft">Forks and pins · Knight group</p>
              <span className="btn-navy mt-auto py-2.5 text-sm">Join class</span>
            </Card>
            <Card title="This week's homework · 4 of 10">
              <div className="grid grid-cols-10 gap-1">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} className={`aspect-square rounded ${i < 4 ? "bg-gold" : "bg-line"}`} />
                ))}
              </div>
              <p className="mt-2 text-sm text-ink-soft">10 puzzles from the coach, due Friday</p>
              <span className="btn-outline mt-auto py-2.5 text-sm">Continue puzzles</span>
            </Card>
            <Card title="Puzzles solved each month">
              <div className="flex h-28 items-end gap-2">
                {progress.map(([m, v], i) => (
                  <div key={m} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                    <span className={`w-full rounded-t-md ${i === progress.length - 1 ? "bg-gold" : "bg-navy/25"}`} style={{ height: `${v}%` }} />
                    <span className="text-[11px] text-ink-soft">{m}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card title="My video courses">
              <p className="font-medium">Chess for Beginners · lesson 6 of 10</p>
              <div className="mt-2 h-2 rounded-full bg-line"><div className="h-full w-3/5 rounded-full bg-gold" /></div>
              <p className="mt-3 font-medium">Class replays · 8 recordings</p>
              <span className="btn-outline mt-auto py-2.5 text-sm">Keep watching</span>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
