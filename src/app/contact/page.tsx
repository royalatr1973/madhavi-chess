import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { PageHero } from "@/components/Section";

export const metadata: Metadata = { title: "Contact", description: `Get in touch with ${site.name}.` };

export default function Contact() {
  const { email, whatsapp } = site.contact;
  return (
    <>
      <PageHero eyebrow="Contact" title="We'd love to hear from you" intro="Questions about classes, courses or times? Send a message and we'll reply within a day." />
      <section className="mx-auto grid max-w-5xl gap-6 px-5 py-16 md:grid-cols-3">
        <div className="rounded-3xl border border-line p-7">
          <h2 className="font-display text-2xl font-bold">Email</h2>
          {email ? <a href={`mailto:${email}`} className="mt-2 block break-all font-semibold underline">{email}</a> : <p className="mt-2 text-ink-soft">Coming soon</p>}
        </div>
        <div className="rounded-3xl border border-line p-7">
          <h2 className="font-display text-2xl font-bold">WhatsApp</h2>
          {whatsapp ? <a href={`https://wa.me/${whatsapp}`} className="mt-2 block font-semibold underline">Chat on WhatsApp</a> : <p className="mt-2 text-ink-soft">Coming soon</p>}
        </div>
        <div className="rounded-3xl bg-gold/20 p-7">
          <h2 className="font-display text-2xl font-bold">Free demo</h2>
          <p className="mt-2 text-ink-soft">The quickest way to get started.</p>
          <Link href="/book" className="btn-navy mt-4 w-full py-3">Book now</Link>
        </div>
      </section>
    </>
  );
}
