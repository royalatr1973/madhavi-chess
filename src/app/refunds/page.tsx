import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Refunds & cancellations" };

export default function Refunds() {
  return (
    <LegalPage title="Refunds & cancellations">
      <h2>Free demo class</h2>
      <p>The demo class is free. Please let us know if you cannot attend so the slot can go to another child.</p>
      <h2>Missed or rescheduled classes</h2>
      <p>Give at least [24 hours&apos;] notice to reschedule a one-to-one lesson. Missed group classes can be caught up through the class replay.</p>
      <h2>Monthly plans</h2>
      <p>You can stop a monthly plan at any time before the next payment date. [Refund rules for part-used months.]</p>
      <h2>Video courses</h2>
      <p>[For example: a full refund within 14 days of purchase if fewer than two lessons have been watched.]</p>
      <h2>How to ask</h2>
      <p>Email [email address] with your name and the class or course.</p>
    </LegalPage>
  );
}
