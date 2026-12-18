import type { Metadata } from "next";
import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = { title: "Enquiry list", robots: { index: false } };

export default function Enquiry() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm text-ink-soft">
        <Link href="/">Home</Link> / Enquiry list
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold">Your enquiry list</h1>
      <p className="mt-2 text-ink-soft">Tell us a little about your child and we&apos;ll get back to you about the programmes below.</p>
      <div className="mt-8">
        <BookingForm withList />
      </div>
    </div>
  );
}
