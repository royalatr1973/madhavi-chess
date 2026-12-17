"use client";

 
import Link from "next/link";
import { useEffect, useState } from "react";

export type Slide = {
  desktop: string | null;
  mobile: string | null;
  desktopPath: string;
  title: string;
  text: string;
  cta: { href: string; label: string };
};

/** Banner slideshow. A slide shows its photo once the banner files exist; until then a designed banner. */
export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [i, paused, slides.length]);
  const go = (d: number) => setI((v) => (v + d + slides.length) % slides.length);

  return (
    <section
      className="relative overflow-hidden bg-navy"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, k) => (
          <div key={s.desktopPath} className="w-full shrink-0" aria-hidden={k !== i} role="group" aria-roledescription="slide">
            {s.desktop ? (
              <Link href={s.cta.href} tabIndex={k === i ? 0 : -1}>
                <picture>
                  {s.mobile && <source media="(max-width: 767px)" srcSet={s.mobile} />}
                  <img src={s.desktop} alt={s.title} className="block h-auto w-full" loading={k === 0 ? "eager" : "lazy"} />
                </picture>
              </Link>
            ) : (
              <div className="hero-bg relative">
                <div className="mx-auto grid min-h-[440px] max-w-[1400px] items-center gap-8 px-6 py-14 sm:px-20 md:grid-cols-[1.3fr_1fr]">
                  <div className="text-white">
                    <p className="text-sm font-bold uppercase tracking-[0.14em] text-gold">Online chess · ages 6–10</p>
                    <h2 className="mt-3 font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl">{s.title}</h2>
                    <p className="mt-4 max-w-lg text-lg text-white/80">{s.text}</p>
                    <Link href={s.cta.href} tabIndex={k === i ? 0 : -1} className="btn-gold mt-7 px-7 py-3.5 text-lg">
                      {s.cta.label}
                    </Link>
                  </div>
                  <div aria-hidden className="hidden justify-center md:flex">
                    <div className="grid aspect-square w-72 grid-cols-4 grid-rows-4 overflow-hidden rounded-2xl border-[6px] border-navy-900 shadow-2xl rotate-3">
                      {Array.from({ length: 16 }, (_, n) => (
                        <span
                          key={n}
                          className={`flex items-center justify-center text-5xl ${(Math.floor(n / 4) + n) % 2 ? "bg-board-dark" : "bg-board-light"}`}
                        >
                          <span className="piece-black">{{ 5: "♞", 10: "♛", 0: "♜", 15: "♟" }[n] ?? ""}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <code className="absolute bottom-3 right-4 hidden rounded bg-black/30 px-2 py-0.5 text-[11px] text-white/60 sm:block">
                  Banner photo goes in public{s.desktopPath}
                </code>
              </div>
            )}
          </div>
        ))}
      </div>
      <button
        onClick={() => go(-1)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-2xl text-navy shadow sm:grid"
      >
        ‹
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-2xl text-navy shadow sm:grid md:right-20"
      >
        ›
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, k) => (
          <button
            key={k}
            onClick={() => setI(k)}
            aria-label={`Slide ${k + 1}`}
            aria-current={k === i}
            className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-gold" : "w-2 bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
