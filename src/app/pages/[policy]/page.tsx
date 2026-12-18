import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/LegalPage";

const policies: Record<string, { title: string; page: () => ReactNode }> = {
  "privacy-policy": {
    title: "Privacy & children's data",
    page: () => (
      <LegalPage title="Privacy & children's data">
        <p>{site.name} teaches children, so we keep the information we collect to a minimum and treat it with care. This policy is written with the EU and UK GDPR and the US Children&apos;s Online Privacy Protection Act (COPPA) in mind.</p>
        <h2>Who we are</h2>
        <p>{site.name} is run by {site.coachName}. Contact: [email address].</p>
        <h2>What we collect</h2>
        <ul>
          <li>From parents: name, email address, country and time zone.</li>
          <li>About children: first name, age and chess level only. Student login accounts use an email address managed by a parent or guardian; children do not need a personal email. Supabase Auth manages account passwords and sessions.</li>
          <li>Class recordings, only where the parent has agreed.</li>
        </ul>
        <h2>How we use it</h2>
        <ul>
          <li>To arrange and run classes and send progress notes.</li>
          <li>We never sell personal data or use it for advertising.</li>
        </ul>
        <h2>Parental consent</h2>
        <p>A parent or guardian makes every booking and gives consent for their child to take part. Photos or videos of a child are only published with the parent&apos;s written permission, which can be withdrawn at any time.</p>
        <h2>Who we share it with</h2>
        <p>Only the services we need to run classes, such as [video meeting provider] and [email provider]. Each keeps data under its own privacy terms.</p>
        <h2>How long we keep it</h2>
        <p>While your child is a student, and for up to [period] afterwards, unless you ask us to delete it sooner.</p>
        <h2>Your rights</h2>
        <p>You can ask to see, correct or delete your or your child&apos;s data at any time by emailing [email address]. In the EU and UK you can also complain to your data protection authority.</p>
        <h2>Cookies</h2>
        <p>This site stores your chosen currency and time zone in your browser. Essential authentication cookies keep you signed in to your student or parent account. It uses no advertising or tracking cookies.</p>
      </LegalPage>
    ),
  },
  "terms-conditions": {
    title: "Terms and Conditions",
    page: () => (
      <LegalPage title="Terms and Conditions">
        <p>These terms apply to classes, camps and video courses from {site.name}.</p>
        <h2>Bookings</h2>
        <p>Classes are booked by a parent or guardian, who is responsible for the child during online lessons.</p>
        <h2>Behaviour online</h2>
        <p>We expect kindness and respect in every class. Meeting links are private and must not be shared.</p>
        <h2>Video courses</h2>
        <p>Course videos are licensed for use by the enrolled family only and must not be downloaded, recorded or shared.</p>
        <h2>Changes</h2>
        <p>We may update these terms and will tell enrolled families about important changes by email.</p>
      </LegalPage>
    ),
  },
};

export function generateStaticParams() {
  return Object.keys(policies).map((policy) => ({ policy }));
}

export async function generateMetadata({ params }: PageProps<"/pages/[policy]">): Promise<Metadata> {
  const p = policies[(await params).policy];
  return p ? { title: p.title } : {};
}

export default async function PolicyPage({ params }: PageProps<"/pages/[policy]">) {
  const p = policies[(await params).policy];
  if (!p) notFound();
  return p.page();
}
