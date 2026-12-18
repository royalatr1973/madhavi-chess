import type { Metadata } from "next";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy & children's data" };

export default function Privacy() {
  return (
    <LegalPage title="Privacy & children's data">
      <p>{site.name} teaches children, so we keep the information we collect to a minimum and treat it with care. This policy is written with the EU and UK GDPR and the US Children&apos;s Online Privacy Protection Act (COPPA) in mind.</p>
      <h2>Who we are</h2>
      <p>{site.name} is run by {site.coachName}. Contact: [email address].</p>
      <h2>What we collect</h2>
      <ul>
        <li>From parents: name, email address, country and time zone, and payment records.</li>
        <li>About children: first name, age and chess level only. Student login accounts use an email address managed by a parent or guardian; children do not need a personal email. Supabase Auth manages account passwords and sessions.</li>
        <li>Class recordings, only where the parent has agreed.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To arrange and run classes and send progress notes.</li>
        <li>To take payments and keep accounting records.</li>
        <li>We never sell personal data or use it for advertising.</li>
      </ul>
      <h2>Parental consent</h2>
      <p>A parent or guardian makes every booking and gives consent for their child to take part. Photos or videos of a child are only published with the parent&apos;s written permission, which can be withdrawn at any time.</p>
      <h2>Who we share it with</h2>
      <p>Only the services we need to run classes, such as [video meeting provider], [payment provider] and [email provider]. Each keeps data under its own privacy terms.</p>
      <h2>How long we keep it</h2>
      <p>While your child is a student, and for up to [period] afterwards for accounting, unless you ask us to delete it sooner.</p>
      <h2>Your rights</h2>
      <p>You can ask to see, correct or delete your or your child&apos;s data at any time by emailing [email address]. In the EU and UK you can also complain to your data protection authority.</p>
      <h2>Cookies</h2>
      <p>This site stores your chosen currency and time zone in your browser. Essential authentication cookies keep you signed in to your student or parent account. It uses no advertising or tracking cookies.</p>
    </LegalPage>
  );
}
