import type { Metadata } from "next";
import { Card, LoginCard, PreviewBadge } from "@/components/PortalPreview";
import { Check, PageHero } from "@/components/Section";

export const metadata: Metadata = { title: "Parent area", description: "Progress reports, attendance, invoices and scheduling for parents." };

export default function Parents() {
  return (
    <>
      <PageHero eyebrow="Parent area" title="Stay in the loop" intro="See how your child is getting on, manage classes and payments, and message the coach." />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.75fr_1.25fr]">
        <LoginCard who="Parent" />
        <div className="rounded-3xl bg-cream p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold">What parents will see</h2>
            <PreviewBadge />
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Card title="Monthly report">
              <p className="leading-relaxed">“Great progress with forks this month. Next we will work on checking the board before each move.”</p>
              <p className="mt-2 text-sm text-ink-soft">From the coach · sample</p>
            </Card>
            <Card title="Attendance & homework">
              <p className="font-display text-3xl font-bold">7 of 8 classes</p>
              <p className="text-sm text-ink-soft">34 homework puzzles solved this month</p>
            </Card>
            <Card title="Invoices">
              <p className="font-medium">December · Small group</p>
              <p className="text-sm text-ink-soft">Paid in your currency (USD, EUR or GBP)</p>
            </Card>
            <Card title="Manage">
              <ul className="space-y-2">
                {["Reschedule or cancel a class", "Message the coach", "Update contact details"].map((t) => (
                  <li key={t} className="flex gap-2"><Check />{t}</li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
