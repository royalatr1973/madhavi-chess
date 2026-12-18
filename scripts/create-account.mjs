// Run only from a trusted administrator machine. Never import into the website.
import { createClient } from "@supabase/supabase-js";
import { randomBytes } from "node:crypto";
const [role, email] = process.argv.slice(2);
if (!["student", "parent"].includes(role) || !email?.includes("@")) {
  console.error("Usage: node --env-file=.env.admin.local scripts/create-account.mjs parent|student account-email");
  process.exit(1);
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
if (!url || !key || !siteUrl) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and NEXT_PUBLIC_SITE_URL in .env.admin.local.");
const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
const { error } = await client.auth.admin.createUser({
  email, password: randomBytes(32).toString("base64url"), email_confirm: true,
  app_metadata: { role },
});
if (error) { console.error("Account was not created:", error.message); process.exit(1); }
const { error: resetError } = await client.auth.resetPasswordForEmail(email, { redirectTo: `${siteUrl}/auth/update-password` });
if (resetError) {
  console.error("Account created, but password email failed. Use Forgot password after checking email settings:", resetError.message);
  process.exit(1);
}
console.log("Account created. A password setup email has been sent to the parent-managed mailbox.");
