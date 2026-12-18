import Link from "next/link";
import { programMenu, site } from "@/lib/site";
import { KnightMark } from "./Logo";

export function Footer() {
  const { email, whatsapp } = site.contact;
  const names: Record<string, string> = { youtube: "YouTube", instagram: "Instagram", facebook: "Facebook", lichess: "Lichess", chesscom: "Chess.com" };
  const socials = Object.entries(site.social).filter(([, url]) => url) as [string, string][];
  return (
    <footer className="mt-16 bg-navy-900 text-white/70">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-12 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <KnightMark className="h-12 w-12" />
            <span className="font-display text-2xl font-extrabold text-white">{site.name}</span>
          </Link>
          <p className="mt-4 font-semibold text-white">Smart moves, happy minds</p>
          <p className="mt-2">{site.tagline}, taught live online for families in the USA and Europe.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {socials.map(([k, url]) => (
              <a key={k} href={url} target="_blank" rel="noreferrer" className="rounded-full bg-gold px-4 py-2 font-semibold text-navy">
                {names[k]}
              </a>
            ))}
            {socials.length === 0 && (
              <Link href="/book" className="rounded-full bg-gold px-4 py-2 font-semibold text-navy">
                Book a free demo
              </Link>
            )}
          </div>
        </div>
        <div>
          <p className="mb-3 font-semibold text-white">Programs</p>
          <ul className="space-y-2">
            <li><Link href="/collections/all" className="hover:text-white">All Programs</Link></li>
            {programMenu.map((g) => (
              <li key={g.title}><Link href={g.href} className="hover:text-white">{g.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold text-white">Information</p>
          <ul className="space-y-2">
            <li><Link href="/pages/about-us" className="hover:text-white">About Us</Link></li>
            <li><Link href="/pages/contact-us" className="hover:text-white">Contact Us</Link></li>
            <li><Link href="/tournaments" className="hover:text-white">Tournaments</Link></li>
            <li><Link href="/pages/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/pages/terms-conditions" className="hover:text-white">Terms and Conditions</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold text-white">Contact</p>
          <p>Online classes for families in the USA and Europe</p>
          {email && <p className="mt-2 break-all"><a href={`mailto:${email}`} className="hover:text-white">{email}</a></p>}
          {whatsapp && <p className="mt-2"><a href={`https://wa.me/${whatsapp}`} className="hover:text-white">WhatsApp</a></p>}
          {!email && !whatsapp && <p className="mt-2">Email and WhatsApp coming soon</p>}
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs">© {site.name}. All rights reserved.</p>
    </footer>
  );
}
