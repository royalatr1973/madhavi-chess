"use client";

import Link from "next/link";
import { useEnquiry } from "./EnquiryProvider";

export function EnquiryButton({ slug, size = "sm" }: { slug: string; size?: "sm" | "lg" }) {
  const { has, toggle } = useEnquiry();
  const added = has(slug);
  const pad = size === "lg" ? "py-3.5 text-base" : "py-2 text-sm";
  return (
    <div className="grid gap-2">
      <button
        type="button"
        onClick={() => toggle(slug)}
        aria-pressed={added}
        className={`w-full rounded-full font-semibold transition ${pad} ${
          added ? "border border-navy bg-white text-navy" : "bg-navy text-white hover:bg-navy-800"
        }`}
      >
        {added ? "✓ In enquiry list" : "Add to enquiry list"}
      </button>
      {added && size === "lg" && (
        <Link href="/enquiry" className="text-center text-sm font-semibold underline underline-offset-4">
          View enquiry list
        </Link>
      )}
    </div>
  );
}
