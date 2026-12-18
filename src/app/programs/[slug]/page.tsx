import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { media } from "@/lib/media";
import { getCollection, getProgram, programs } from "@/lib/programs";
import { site } from "@/lib/site";
import { EnquiryButton } from "@/components/EnquiryButton";
import { mediaExists, Photo, Video } from "@/components/Media";
import { ProgramGrid } from "@/components/ProgramCard";
import { Schedule } from "@/components/Schedule";
import { Check } from "@/components/Section";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const p = getProgram((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function ProgramPage({ params }: PageProps<"/programs/[slug]">) {
  const program = getProgram((await params).slug);
  if (!program) notFound();
  const col = getCollection(program.kind === "live" ? "live-classes" : "video-courses")!;
  const second = media.program(program.slug, `${program.name} (photo 2)`, 2);
  const related = programs.filter((p) => p.slug !== program.slug && p.kind === program.kind).slice(0, 4);
  const { whatsapp, email } = site.contact;
  const question = `Hi, I have a question about ${program.name}`;

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10">
      <p className="text-sm text-ink-soft">
        <Link href="/">Home</Link> / <Link href={`/collections/${col.slug}`}>{col.name}</Link> / {program.name}
      </p>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="grid gap-3">
          <Photo item={media.program(program.slug, program.name)} className="rounded-2xl border border-line" priority />
          {mediaExists(second.src) && <Photo item={second} className="rounded-2xl border border-line" />}
        </div>
        <div>
          <p className="text-sm uppercase tracking-wider text-ink-soft">
            {program.kind === "live" ? "Live class" : "Video course"} · {program.ages} · {program.level}
          </p>
          <h1 className="mt-1 font-display text-4xl font-extrabold sm:text-5xl">{program.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{program.summary}</p>
          <ul className="mt-5 grid gap-2 rounded-2xl bg-cream p-5 sm:grid-cols-2">
            {program.details.map((d) => (
              <li key={d} className="flex gap-2 text-[15px]">
                <Check />
                {d}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <EnquiryButton slug={program.slug} size="lg" />
            <Link href="/book" className="btn-gold h-fit rounded-full py-3.5">
              Book a free demo
            </Link>
          </div>
          <ul className="mt-6 space-y-1 text-sm text-ink-soft">
            <li>🌍 Class times are shown in your own time zone</li>
            <li>👪 A parent is the contact for everything</li>
            {whatsapp ? (
              <li>
                💬 Questions?{" "}
                <a className="underline" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(question)}`} target="_blank" rel="noreferrer">
                  Ask on WhatsApp
                </a>
              </li>
            ) : email ? (
              <li>
                💬 Questions? <a className="underline" href={`mailto:${email}?subject=${encodeURIComponent(question)}`}>Email us</a>
              </li>
            ) : (
              <li>
                💬 Questions? <Link className="underline" href="/pages/contact-us">Contact us</Link>
              </li>
            )}
          </ul>

          <div className="mt-8 border-t border-line pt-6">
            <h2 className="mb-3 text-lg font-semibold">What your child will learn</h2>
            <ul className="space-y-2.5">
              {program.outcomes.map((o) => (
                <li key={o} className="flex gap-3">
                  <Check />
                  {o}
                </li>
              ))}
            </ul>
          </div>

          {program.lessons && (
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="mb-3 text-lg font-semibold">Lessons</h2>
              <ol className="divide-y divide-line rounded-2xl border border-line">
                {program.lessons.map((l, i) => (
                  <li key={l} className="flex items-center gap-4 p-3.5">
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-cream text-sm font-bold">{i + 1}</span>
                    <span className="flex-1">{l}</span>
                    {i === 0 && <span className="rounded-full bg-gold/25 px-3 py-1 text-xs font-bold">Free preview</span>}
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs text-ink-soft">Videos stream only and show the student&apos;s name faintly on screen, so they stay within your family.</p>
            </div>
          )}
        </div>
      </div>

      {program.kind === "video" && (
        <section className="mt-14">
          <h2 className="mb-6 font-display text-3xl font-extrabold">Watch the free preview</h2>
          <Video item={media.programPreview(program.slug)} youtubeId={program.previewYoutubeId} className="mx-auto max-w-4xl rounded-2xl" />
        </section>
      )}

      {program.kind === "live" && (
        <section className="mt-14 rounded-3xl bg-cream p-6 sm:p-10">
          <h2 className="mb-6 font-display text-3xl font-extrabold">Class times this week</h2>
          <Schedule compact />
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-display text-3xl font-extrabold">You may also like</h2>
          <ProgramGrid programs={related} />
        </section>
      )}
    </div>
  );
}
