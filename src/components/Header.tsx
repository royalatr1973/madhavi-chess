import Link from "next/link";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 py-3.5">
        <Logo />
        <nav aria-label="Main" className="ml-4 hidden flex-1 items-center gap-6 text-[15px] font-medium lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-navy/80 hover:text-navy">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2.5 lg:flex">
          <Link href="/student" className="btn-outline px-4 py-2.5 text-sm">
            Student login
          </Link>
          <Link href="/book" className="btn-gold px-5 py-2.5 text-sm">
            Book a free demo
          </Link>
        </div>
        <details className="group relative ml-auto lg:hidden">
          <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-line [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Menu</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
              <path d="M6 6l12 12M18 6 6 18" className="hidden group-open:block" />
            </svg>
          </summary>
          <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-line bg-white p-3 shadow-xl">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="block rounded-lg px-3 py-2.5 font-medium hover:bg-cream">
                {n.label}
              </Link>
            ))}
            <div className="mt-2 grid gap-2 border-t border-line pt-3">
              <Link href="/student" className="btn-outline py-2.5 text-sm">
                Student login
              </Link>
              <Link href="/parents" className="btn-outline py-2.5 text-sm">
                Parent login
              </Link>
              <Link href="/book" className="btn-gold py-2.5 text-sm">
                Book a free demo
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
