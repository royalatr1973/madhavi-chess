import type { Metadata } from "next";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms" };

export default function Terms() {
  return (
    <LegalPage title="Terms">
      <p>These terms apply to classes, camps and video courses from {site.name}.</p>
      <h2>Bookings</h2>
      <p>Classes are booked by a parent or guardian, who is responsible for the child during online lessons.</p>
      <h2>Payments</h2>
      <p>Group plans are paid [monthly in advance]. One-to-one lessons are paid [per lesson or in packs]. Prices are shown in USD, EUR or GBP.</p>
      <h2>Behaviour online</h2>
      <p>We expect kindness and respect in every class. Meeting links are private and must not be shared.</p>
      <h2>Video courses</h2>
      <p>Course videos are licensed for use by the purchasing family only and must not be downloaded, recorded or shared.</p>
      <h2>Changes</h2>
      <p>We may update these terms and will tell enrolled families about important changes by email.</p>
    </LegalPage>
  );
}
