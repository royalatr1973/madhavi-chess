import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalLogin } from "@/components/Portal";
import { PageHero } from "@/components/Section";
export const metadata: Metadata = { title: "student login", robots: { index: false, follow: false } };
export default function Page() {
 return <><PageHero eyebrow="student area" title="Your chess home" intro="Sign in to your student account and keep learning." /><section className="mx-auto max-w-xl px-5 py-16"><Suspense fallback={<p>Loading login…</p>}><PortalLogin role="student" /></Suspense></section></>;
}
