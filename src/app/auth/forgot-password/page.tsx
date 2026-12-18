import type { Metadata } from "next";
import { PasswordForm } from "@/components/AuthForms";
import { PageHero } from "@/components/Section";
export const metadata: Metadata = { title: "Reset password", robots: { index: false, follow: false } };
export default function ForgotPassword() {
  return <><PageHero eyebrow="Account access" title="Set or reset your password" intro="Enter the account email given to you by the coach. Student accounts use a parent-managed email." /><section className="px-5 py-12"><PasswordForm /></section></>;
}
