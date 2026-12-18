"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, resetPassword, updatePassword } from "@/app/auth/actions";
import type { PortalRole } from "@/lib/auth/config";

export function LoginCard({ role, configured }: { role: PortalRole; configured: boolean }) {
  const [state, action, pending] = useActionState(login, {});
  const title = role === "student" ? "Student" : "Parent";
  return <div className="rounded-3xl border border-line bg-white p-7 shadow-lg">
    <h2 className="font-display text-3xl font-bold">{title} login</h2>
    <p className="mt-2 text-ink-soft">Use the account provided by the coach after enrolment. Student accounts use an email address managed by a parent or guardian.</p>
    {!configured && <p role="status" className="mt-4 rounded-xl bg-cream p-4">Login setup is being completed. Please contact the coach for access.</p>}
    <form action={action} className="mt-6 grid gap-4">
      <input type="hidden" name="role" value={role} />
      <label className="grid gap-1.5 text-sm font-semibold">Account email<input name="email" type="email" autoComplete="username" required maxLength={254} className="field" /></label>
      <label className="grid gap-1.5 text-sm font-semibold">Password<input name="password" type="password" autoComplete="current-password" required maxLength={256} className="field" /></label>
      {state.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button disabled={pending || !configured} className="btn-navy py-3 disabled:opacity-60">{pending ? "Signing in…" : "Log in"}</button>
    </form>
    <p className="mt-4 text-sm"><Link href="/auth/forgot-password" className="underline">Forgot password or setting it for the first time?</Link></p>
    <p className="mt-5 text-sm text-ink-soft">Not enrolled yet? <Link href="/book" className="font-semibold text-navy underline">Book a free demo</Link>.</p>
    <p className="mt-3 text-sm"><Link href={role === "student" ? "/parents" : "/student"} className="underline">{role === "student" ? "Parent login" : "Student login"}</Link></p>
  </div>;
}

export function PasswordForm({ update = false }: { update?: boolean }) {
  const [state, action, pending] = useActionState(update ? updatePassword : resetPassword, {});
  return <form action={action} className="mx-auto grid max-w-lg gap-5 rounded-3xl border border-line bg-white p-7">
    {update ? <>
      <label className="grid gap-2">New password<input className="field" name="password" type="password" required minLength={12} maxLength={256} autoComplete="new-password" /></label>
      <label className="grid gap-2">Confirm new password<input className="field" name="confirm" type="password" required minLength={12} maxLength={256} autoComplete="new-password" /></label>
      <p className="text-sm text-ink-soft">Use at least 12 characters.</p>
    </> : <label className="grid gap-2">Account email<input className="field" name="email" type="email" required maxLength={254} autoComplete="email" /></label>}
    {state.error && <p role="alert" className="text-red-700">{state.error}</p>}
    {state.message && <p role="status">{state.message}</p>}
    <button disabled={pending} className="btn-navy py-3 disabled:opacity-60">{pending ? "Please wait…" : update ? "Save password" : "Send reset link"}</button>
    <Link href="/student" className="text-sm underline">Student login</Link>
    <Link href="/parents" className="text-sm underline">Parent login</Link>
  </form>;
}
