import Link from "next/link";
import { site } from "@/lib/site";

export function KnightMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="var(--color-gold)" />
      <path
        d="M14 31h13l-1.2-4.2c2.9-2.1 4.2-5.4 3.7-9.3-.6-4.6-4.4-8-9.1-8.3l-1.2-2.2-1.5 2.8c-2.5 1.1-4.4 3-5.4 5.6l-2 5.1 2.5 1.4 3-2 2.2.3-4.6 6.6L14 31z"
        fill="var(--color-navy)"
      />
      <circle cx="19.5" cy="14.8" r="1.2" fill="var(--color-gold)" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <KnightMark className="h-10 w-10" />
      <span className={`font-display text-2xl font-extrabold leading-none ${light ? "text-white" : "text-navy"}`}>
        {site.name}
      </span>
    </Link>
  );
}
