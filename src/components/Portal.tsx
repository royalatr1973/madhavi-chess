import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginCard } from "./AuthForms";
import { authConfig, portalPath, portalRole, type PortalRole } from "@/lib/auth/config";
import { authClient, requirePortal } from "@/lib/auth/server";
import { logout } from "@/app/auth/actions";

export async function PortalLogin({ role }: { role: PortalRole }) {
  const client = await authClient();
  if (client) {
    const { data: { user } } = await client.auth.getUser();
    const actual = user ? portalRole(user) : null;
    if (actual) redirect(`${portalPath(actual)}/dashboard`);
  }
  return <LoginCard role={role} configured={Boolean(authConfig())} />;
}

export async function PortalDashboard({ role }: { role: PortalRole }) {
  const user = await requirePortal(role);
  return <div className="mx-auto max-w-5xl px-5 py-12">
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-cream p-7">
      <div><h2 className="font-display text-3xl font-bold">Welcome to your {role} area</h2><p className="mt-2 break-all">Signed in as {user.email}</p></div>
      <form action={logout}><button className="btn-navy px-5 py-3">Log out</button></form>
    </div>
    <div className="mt-6 grid gap-5 sm:grid-cols-2">
      {role === "student" ? <>
        <PortalTile title="Practise chess" text="Solve our free chess puzzles at your own pace." href="/puzzles" label="Start puzzles" />
        <PortalTile title="Video courses" text="Explore the course catalogue and available previews." href="/collections/video-courses" label="Explore courses" />
        <PortalTile title="Your classes and homework" text="Your coach will share your personal class link and homework directly with your parent or guardian. No personal assignments have been published here yet." />
      </> : <>
        <PortalTile title="Classes" text="Browse class plans and available teaching times. Confirm your child's assigned class with the coach." href="/collections/live-classes" label="View class information" />
        <PortalTile title="Contact the coach" text="Ask about your child's progress, attendance, payments or scheduling." href="/pages/contact-us" label="Contact Madhavi" />
        <PortalTile title="Progress and payments" text="Your coach will share individual reports and payment details directly with you. No personal reports or invoices have been published here yet." />
      </>}
      <PortalTile title="Account security" text="Choose a new password for this account." href="/auth/update-password" label="Change password" />
    </div>
  </div>;
}

function PortalTile({ title, text, href, label }: { title: string; text: string; href?: string; label?: string }) {
  return <section className="rounded-2xl border border-line bg-white p-6"><h3 className="font-display text-xl font-bold">{title}</h3><p className="mt-3 text-ink-soft">{text}</p>{href && <Link href={href} className="btn-outline mt-5 px-4 py-2">{label}</Link>}</section>;
}
