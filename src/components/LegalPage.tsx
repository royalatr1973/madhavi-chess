import type { ReactNode } from "react";
import { PageHero } from "./Section";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Policies" title={title} />
      <article className="prose-legal mx-auto max-w-3xl px-5 py-14">
        <p className="rounded-xl bg-gold/20 p-4 text-sm font-medium text-navy">
          Draft wording. Please review it (ideally with a professional) before relying on it, and update the placeholders in square brackets.
        </p>
        {children}
      </article>
    </>
  );
}
