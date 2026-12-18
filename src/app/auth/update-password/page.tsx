import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PasswordForm } from "@/components/AuthForms";
import { PageHero } from "@/components/Section";
import { authClient } from "@/lib/auth/server";
export const metadata: Metadata = { title: "Choose password", robots: { index: false, follow: false } };
async function VerifiedForm() {
  const client = await authClient();
  const result = client ? await client.auth.getUser() : null;
  if (!result?.data.user) return <p className="text-center">Open a valid password email link or <Link href="/auth/forgot-password" className="underline">request a new link</Link>.</p>;
  return <PasswordForm update />;
}
export default function UpdatePassword() {
  return <><PageHero eyebrow="Account security" title="Choose your password" intro="Use a unique password for your chess account." /><section className="px-5 py-12"><Suspense fallback={<p>Checking your link…</p>}><VerifiedForm /></Suspense></section></>;
}
