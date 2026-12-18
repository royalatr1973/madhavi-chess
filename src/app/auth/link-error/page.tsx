import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Password link expired", robots: { index: false, follow: false } };
export default function LinkError() {
  return <section className="mx-auto max-w-xl px-5 py-16"><h1 className="font-display text-3xl font-bold">This link is invalid or expired</h1><p className="mt-4">Password links can only be used once. <Link className="underline" href="/auth/forgot-password">Request a new password link</Link>.</p></section>;
}
