import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const { email, whatsapp } = site.contact;
  const socials = Object.entries(site.social).filter(([, url]) => url) as [string, string][];
  const names: Record<string, string> = { youtube: "YouTube", instagram: "Instagram", facebook: "Facebook", lichess: "Lichess", chesscom: "Chess.com" };
  return (
    <footer className="bg-navy-900 text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo light />
          <p className="max-w-sm text-sm leading-relaxed">
            {site.tagline}, taught live online for families in the USA and Europe.
          </p>
          <Link href="/book" className="btn-gold inline-flex px-5 py-2.5 text-sm">
            Book a free demo
          </Link>
        </div>
        <div>
          <p className="font-semibold text-white">Learn</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Families</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/student" className="hover:text-white">Student corner</Link></li>
            <li><Link href="/parents" className="hover:text-white">Parent area</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            {email && <li><a href={`mailto:${email}`} className="hover:text-white">{email}</a></li>}
            {whatsapp && <li><a href={`https://wa.me/${whatsapp}`} className="hover:text-white">WhatsApp</a></li>}
            {socials.map(([k, url]) => (
              <li key={k}><a href={url} className="hover:text-white" rel="noopener">{names[k]}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Policies</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-white">Privacy &amp; children&apos;s data</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li><Link href="/refunds" className="hover:text-white">Refunds &amp; cancellations</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-white/50">© {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
