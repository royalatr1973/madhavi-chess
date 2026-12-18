import Link from "next/link";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <div className="hero-bg relative overflow-hidden rounded-[2rem] px-8 py-14 text-center text-white sm:px-16">
        <div className="checker-strip absolute inset-x-0 top-0 h-2 opacity-90" />
        <h2 className="mx-auto max-w-2xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          Your child&apos;s first chess class is on us
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">
          Book a free 30-minute demo with {site.coachName}. It takes about 30 minutes.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/book" className="btn-gold px-7 py-4 text-lg">
            Book a free demo class
          </Link>
          <Link href="/collections/all" className="btn-ghost-light px-7 py-4 text-lg">
            See all programmes
          </Link>
        </div>
      </div>
    </section>
  );
}
