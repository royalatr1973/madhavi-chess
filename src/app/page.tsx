import Link from "next/link";
import { media } from "@/lib/media";
import { programsIn } from "@/lib/programs";
import { puzzles } from "@/lib/puzzles";
import { quickCategories, site } from "@/lib/site";
import { HeroCarousel, type Slide } from "@/components/HeroCarousel";
import { OfferStrip } from "@/components/Header";
import { mediaExists, Photo, Video } from "@/components/Media";
import { ProgramGrid } from "@/components/ProgramCard";
import { PuzzleBoard } from "@/components/PuzzleBoard";
import { Reviews } from "@/components/Reviews";
import { Schedule } from "@/components/Schedule";

const slideText = [
  {
    title: "Smart moves, happy minds",
    text: "Live chess classes for children aged 6 to 10, at times that suit families in the USA and Europe.",
    cta: { href: "/book", label: "Book a free demo class" },
  },
  {
    title: "Learn chess at home, any time",
    text: "Short video courses with puzzles after every lesson, made for young learners.",
    cta: { href: "/collections/video-courses", label: "Explore video courses" },
  },
];

const groups = [
  { title: "Live Classes", slug: "live-classes", href: "/collections/live-classes", note: "Small groups & one-to-one" },
  { title: "Video Courses", slug: "video-courses", href: "/collections/video-courses", note: "Learn at your own pace" },
  { title: "Holiday Camps", slug: "holiday-camps", href: "/programs/holiday-chess-camp", note: "Five fun days of chess" },
  { title: "Free Puzzles", slug: "puzzles", href: "/puzzles", note: "No login needed" },
];

const features = [
  ["🧒", "Made for Ages 6–10", "Stories, games and puzzles"],
  ["👥", "Small Groups", "Every child gets attention"],
  ["🌍", "Your Time Zone", "USA & Europe friendly times"],
  ["📈", "Visible Progress", "Homework & monthly notes"],
  ["🔒", "Safe Online", "Private links, parent contact only"],
];

const platforms = ["Zoom", "Google Meet", "Lichess", "Chess.com"];

export default function Home() {
  const slides: Slide[] = media.banners.map((b, k) => ({
    desktop: mediaExists(b.desktop.src) ? b.desktop.src : null,
    mobile: mediaExists(b.mobile.src) ? b.mobile.src : null,
    desktopPath: b.desktop.src,
    ...slideText[k],
  }));
  const live = programsIn("live-classes");
  const videos = programsIn("video-courses");

  return (
    <>
      <HeroCarousel slides={slides} />
      <OfferStrip />

      <section className="mx-auto max-w-[1400px] px-4 py-10">
        <div className="flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-8">
          {quickCategories.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="flex min-w-28 flex-col items-center rounded-2xl border border-line px-3 py-5 text-center transition hover:border-navy hover:shadow-md"
            >
              <span className="text-4xl" aria-hidden>
                {c.icon}
              </span>
              <span className="mt-2 text-sm font-semibold leading-tight">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-8">
        <Heading kicker="Find the right fit for your child" title="Explore Our Programs" />
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {groups.map((g) => (
            <Link key={g.title} href={g.href} className="group relative overflow-hidden rounded-2xl bg-navy">
              <div className="transition duration-500 group-hover:scale-105">
                <Photo item={media.category(g.slug, g.title)} sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-5 pt-16 text-white">
                <p className="text-lg font-bold uppercase tracking-wide">{g.title}</p>
                <p className="text-sm text-white/75">{g.note}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-8">
        <Heading kicker="Learn live with coach Madhavi" title="Live Classes" href="/collections/live-classes" />
        <ProgramGrid programs={live} />
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-8">
        <Heading kicker="Watch, pause, practise" title="Video Courses" href="/collections/video-courses" />
        <ProgramGrid programs={videos} />
      </section>

      <section className="my-10 bg-cream">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-4 py-10 text-center md:grid-cols-5">
          {features.map(([icon, title, text]) => (
            <div key={title}>
              <span className="text-4xl" aria-hidden>
                {icon}
              </span>
              <p className="mt-2 text-sm font-bold uppercase tracking-wide">{title}</p>
              <p className="text-sm text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold tracking-widest text-gold-700">MEET YOUR COACH</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold leading-tight sm:text-5xl">Hello, I&apos;m {site.coachName}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            I teach chess to children aged 6 to 10 in live online classes, for families across the USA and Europe. Lessons are built
            around stories, games and puzzles, because young children learn best when they are having fun.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/pages/about-us" className="btn-navy px-6 py-3">
              About {site.coachName}
            </Link>
            <Link href="/book" className="btn-gold px-6 py-3">
              Book a free demo
            </Link>
          </div>
        </div>
        <Video item={media.introVideo} youtubeId={site.introYoutubeId} poster={media.introPoster} className="rounded-2xl" />
      </section>

      <section className="bg-navy-900 py-10">
        <div className="mx-auto max-w-[1400px] px-4">
          <p className="text-center font-display text-2xl font-bold text-white">Classes and tournaments run on</p>
          <div className="mt-6 grid grid-cols-2 items-center gap-4 md:grid-cols-4">
            {platforms.map((p) => (
              <div key={p} className="rounded-xl border border-white/15 py-5 text-center text-xl font-bold text-white/85">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-14 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-sm font-semibold tracking-widest text-gold-700">SEE A CLASS IN ACTION</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Watch Before
            <br />
            You Join!
          </h2>
          <p className="mt-4 text-ink-soft">Short clips from real lessons. See how classes feel before you book your free demo.</p>
          {site.social.youtube ? (
            <a href={site.social.youtube} target="_blank" rel="noreferrer" className="btn-navy mt-6 px-8 py-3">
              Explore Videos
            </a>
          ) : (
            <Link href="/book" className="btn-navy mt-6 px-8 py-3">
              Book a free demo
            </Link>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {media.clips.map((c, k) => (
            <Video key={c.src} item={c} youtubeId={site.clipYoutubeIds[k]} className="rounded-2xl" />
          ))}
        </div>
      </section>

      <section className="hero-bg text-white">
        <div className="mx-auto max-w-[1400px] px-4 py-16">
          <p className="text-sm font-semibold tracking-widest text-gold">PUZZLE OF THE DAY</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">Can your child solve it?</h2>
          <div className="mt-10">
            <PuzzleBoard puzzle={puzzles[0]} dark />
          </div>
          <Link href="/puzzles" className="mt-8 inline-block font-bold text-gold hover:underline">
            More free puzzles →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14">
        <Heading kicker="Shown in your own time zone" title="This Week's Class Times" />
        <Schedule compact />
      </section>

      <Reviews />

      <section className="mx-auto max-w-[1400px] px-4 pt-6">
        <div className="hero-bg rounded-3xl px-8 py-14 text-center text-white">
          <p className="text-sm font-semibold tracking-widest text-gold">NEW TO CHESS?</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">Find Your Child&apos;s First Class</h2>
          <p className="mt-4 text-white/75">Easy, beginner-friendly programmes to get started.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/collections/new-to-chess" className="btn-gold px-8 py-3">
              Explore Programs
            </Link>
            <Link href="/book" className="btn-ghost-light px-8 py-3">
              Book a free demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Heading({ kicker, title, href }: { kicker: string; title: string; href?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-2">
      <div>
        <p className="text-sm text-ink-soft">{kicker}</p>
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="text-sm font-semibold underline underline-offset-4 hover:text-gold-700">
          Show all
        </Link>
      )}
    </div>
  );
}
