import Link from "next/link";
import { media } from "@/lib/media";
import type { Program } from "@/lib/programs";
import { EnquiryButton } from "./EnquiryButton";
import { Photo } from "./Media";

export function ProgramCard({ program }: { program: Program }) {
  const href = `/programs/${program.slug}`;
  return (
    <div className="group relative flex flex-col bg-white">
      <div className="relative overflow-hidden rounded-lg border border-gray-100">
        <span
          className={`absolute left-2 top-2 z-10 rounded px-2 py-1 text-xs font-bold ${
            program.kind === "live" ? "bg-gold text-navy" : "bg-navy text-white"
          }`}
        >
          {program.kind === "live" ? "Live class" : "Video course"}
        </span>
        <Link href={href} className="block transition duration-300 group-hover:scale-[1.03]" tabIndex={-1} aria-hidden>
          <Photo item={media.program(program.slug, program.name)} sizes="(min-width: 1024px) 25vw, 50vw" />
        </Link>
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <Link href={href} className="line-clamp-2 font-semibold leading-snug hover:underline">
          {program.name}
        </Link>
        <p className="mt-1 text-sm text-ink-soft">
          {program.ages} · {program.level}
        </p>
        <div className="mt-auto pt-3">
          <EnquiryButton slug={program.slug} />
        </div>
      </div>
    </div>
  );
}

export function ProgramGrid({ programs }: { programs: Program[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
      {programs.map((p) => (
        <ProgramCard key={p.slug} program={p} />
      ))}
    </div>
  );
}
