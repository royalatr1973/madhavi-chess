"use server";

import { redirect } from "next/navigation";
import { authClient } from "@/lib/auth/server";
import { portalPath, portalRole } from "@/lib/auth/config";
import { site } from "@/lib/site";

export type AuthState = { error?: string; message?: string };

export async function login(_: AuthState, form: FormData): Promise<AuthState> {
  const requested = form.get("role");
  if (requested !== "student" && requested !== "parent") return { error: "Choose a valid login area." };
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || email.length > 254 || !password || password.length > 256) return { error: "Enter your email and password." };
  const client = await authClient();
  if (!client) return { error: "Login setup is not complete. Please contact the coach." };
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { error: "Unable to sign in. Check your email and password, or reset your password." };
  const role = portalRole(data.user);
  if (!role || role !== requested) {
    await client.auth.signOut({ scope: "local" });
    return { error: "This account does not have access to this area. Use the correct login area or contact the coach." };
  }
  redirect(`${portalPath(role)}/dashboard`);
}

export async function logout() {
  const client = await authClient();
  if (client) await client.auth.signOut({ scope: "local" });
  redirect("/");
}

export async function resetPassword(_: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get("email") ?? "").trim();
  if (!email || email.length > 254 || !email.includes("@")) return { error: "Enter your account email address." };
  const client = await authClient();
  if (!client) return { error: "Login setup is not complete. Please contact the coach." };
  const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: `${site.url}/auth/update-password` });
  if (error) return { error: "Unable to send a reset link right now. Please try again later or contact the coach." };
  return { message: "If an account exists for this email, you will receive a password reset link. Check your inbox and spam folder." };
}

export async function updatePassword(_: AuthState, form: FormData): Promise<AuthState> {
  const password = String(form.get("password") ?? "");
  if (password.length < 12 || password.length > 256) return { error: "Use a password between 12 and 256 characters." };
  if (password !== form.get("confirm")) return { error: "The passwords do not match." };
  const client = await authClient();
  if (!client) return { error: "Login setup is not complete." };
  const { data: { user } } = await client.auth.getUser();
  if (!user) return { error: "This link has expired. Request a new password reset link." };
  const role = portalRole(user);
  if (!role) return { error: "Ask the coach to activate your account." };
  const { error } = await client.auth.updateUser({ password });
  if (error) return { error: "Unable to save this password. Try a different password or request a new reset link." };
  redirect(`${portalPath(role)}/dashboard`);
}
