"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ListIcon, SearchIcon, UserIcon } from "./Icons";

export function FloatingBar() {
  // Only on the home page, as on the magic shop site, so it never covers buttons elsewhere.
  if (usePathname() !== "/") return null;
  const items = [
    { href: "/enquiry", label: "Enquiry list", icon: <ListIcon className="h-5 w-5" /> },
    { href: "/a/members", label: "Member area", icon: <UserIcon className="h-5 w-5" /> },
    { href: "/search", label: "Search", icon: <SearchIcon className="h-5 w-5" /> },
    { href: "/book", label: "Book a free demo", icon: <span className="text-lg" aria-hidden>♞</span> },
  ];
  return (
    <div className="fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 rounded-l-xl bg-navy p-2 text-white shadow-lg md:flex">
      {items.map((i) => (
        <Link key={i.label} href={i.href} aria-label={i.label} title={i.label} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-white/15">
          {i.icon}
        </Link>
      ))}
    </div>
  );
}
