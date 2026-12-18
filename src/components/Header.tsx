"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { programMenu, site } from "@/lib/site";
import { useEnquiry } from "./EnquiryProvider";
import { ChevronDown, ListIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";
import { KnightMark } from "./Logo";

const nav = [
  { href: "/", label: "Home" },
  { href: "/pages/about-us", label: "About Us" },
  { href: "/collections/all", label: "Programs", dropdown: true },
  { href: "/puzzles", label: "Puzzles" },
  { href: "/pages/contact-us", label: "Contact Us" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useEnquiry();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [q, setQ] = useState("");

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : href === "/collections/all"
        ? pathname.startsWith("/collections") || pathname.startsWith("/programs")
        : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="border-b border-dashed border-white/40 bg-navy px-4 py-2.5 text-center text-sm font-semibold text-white">
        {site.announcement}{" "}
        <Link href="/book" className="ml-2 text-gold underline underline-offset-4">
          Book a free demo
        </Link>
      </div>

      <div className="relative border-b border-line">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center gap-6 px-4">
          <button className="lg:hidden" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            <MenuIcon />
          </button>
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={site.name}>
            <KnightMark className="h-11 w-11" />
            <span className="font-display text-2xl font-extrabold leading-none text-navy">{site.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden flex-1 justify-center gap-9 self-stretch text-sm font-semibold uppercase tracking-wider lg:flex">
            {nav.map((item) =>
              item.dropdown ? (
                <div key={item.href} className="group flex">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 border-b-2 ${isActive(item.href) ? "border-navy" : "border-transparent"}`}
                  >
                    {item.label} <ChevronDown />
                  </Link>
                  <div className="invisible absolute left-0 right-0 top-full border-t border-line bg-white normal-case tracking-normal opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="mx-auto grid max-w-[1400px] grid-cols-4 gap-8 px-8 py-8">
                      {programMenu.map((group) => (
                        <div key={group.title}>
                          <Link href={group.href} className="mb-3 block text-sm font-bold uppercase tracking-wider hover:text-gold-700">
                            {group.title}
                          </Link>
                          <ul className="space-y-2 font-normal text-ink-soft">
                            {group.items.map((c) => (
                              <li key={c.href + c.name}>
                                <Link href={c.href} className="hover:text-navy hover:underline">
                                  {c.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center border-b-2 ${isActive(item.href) ? "border-navy" : "border-transparent"}`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <Link href="/a/members" className="hidden items-center gap-2 text-sm font-medium xl:flex">
            <span aria-hidden>🗒️</span> Member Area
          </Link>

          <div className="ml-auto flex items-center gap-5 lg:ml-0">
            <button aria-label="Search" onClick={() => setSearchOpen((v) => !v)}>
              <SearchIcon />
            </button>
            <Link href="/a/members" aria-label="Student login" className="hidden sm:block">
              <UserIcon />
            </Link>
            <Link href="/enquiry" aria-label={`Enquiry list, ${count} item${count === 1 ? "" : "s"}`} className="flex items-center gap-1">
              <ListIcon /> <span className="text-sm">({count})</span>
            </Link>
          </div>
        </div>

        {searchOpen && (
          <form
            role="search"
            className="mx-auto max-w-3xl px-4 pb-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSearchOpen(false);
              router.push(`/search?q=${encodeURIComponent(q)}`);
            }}
          >
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search programmes"
              placeholder="Search classes, courses, tactics…"
              className="w-full rounded-full border border-gray-300 px-5 py-3 outline-none focus:border-navy"
            />
          </form>
        )}

        {menuOpen && (
          <nav aria-label="Mobile" className="flex max-h-[70vh] flex-col overflow-y-auto border-t px-4 py-3 font-medium lg:hidden">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="border-b border-gray-100 py-2.5">
                {item.label}
              </Link>
            ))}
            {programMenu.map((g) => (
              <details key={g.title} className="border-b border-gray-100">
                <summary className="cursor-pointer py-2.5">{g.title}</summary>
                <div className="flex flex-col pb-2 pl-4">
                  <Link href={g.href} onClick={() => setMenuOpen(false)} className="py-1.5 text-sm font-semibold text-gold-700">
                    View all
                  </Link>
                  {g.items.map((c) => (
                    <Link key={c.href + c.name} href={c.href} onClick={() => setMenuOpen(false)} className="py-1.5 text-sm text-ink-soft">
                      {c.name}
                    </Link>
                  ))}
                </div>
              </details>
            ))}
            <Link href="/a/members" onClick={() => setMenuOpen(false)} className="py-2.5">
              🗒️ Member Area
            </Link>
            <Link href="/book" onClick={() => setMenuOpen(false)} className="btn-gold mt-2 py-3">
              Book a free demo
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

export function OfferStrip() {
  const text = site.offers.join("  ♞  ");
  return (
    <div className="overflow-hidden whitespace-nowrap bg-navy py-3 text-base font-semibold text-white sm:text-lg" aria-label={site.offers.join(", ")}>
      <div className="marquee-track inline-block" aria-hidden>
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="px-10">
            {text} <span className="pl-10 text-gold">♞</span>
          </span>
        ))}
      </div>
    </div>
  );
}
