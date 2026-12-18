import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalLogin } from "@/components/Portal";
import { PageHero } from "@/components/Section";
export const metadata: Metadata = { title: "parent login", robots: { index: false, follow: false } };
export default function Page() {
 return <><PageHero eyebrow="parent area" title="Stay in the loop" intro="Sign in with your enrolled family’s parent account." /><section className="mx-auto max-w-xl px-5 py-16"><Suspense fallback={<p>Loading login…</p>}><PortalLogin role="parent" /></Suspense></section></>;
}
