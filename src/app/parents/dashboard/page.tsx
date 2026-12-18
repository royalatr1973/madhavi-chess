import { Suspense } from "react";
import type { Metadata } from "next";
import { PortalDashboard } from "@/components/Portal";
export const metadata: Metadata = { title: "parent dashboard", robots: { index: false, follow: false } };
export default function Dashboard() {
 return <Suspense fallback={<p className="p-8">Loading your account…</p>}><PortalDashboard role="parent" /></Suspense>;
}
