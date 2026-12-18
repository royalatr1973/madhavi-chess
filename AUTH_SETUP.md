# Student and parent accounts

The website uses Supabase Auth email/password sign-in. The existing Member Area
(`/a/members`) and `/student` share the student login; `/parents` opens parent login. Only enrolled accounts
created by the coach can access dashboards. A server-verified `app_metadata.role`
must be `student` or `parent`; user-editable metadata never grants access.
There are no private application database tables in this release.

## Connect Supabase and Vercel

1. Create a Supabase project. In Authentication, enable Email sign-in and disable
   **Allow new users to sign up** (accounts are provisioned by the coach).
2. Set the Site URL to `https://madhavi-chess.vercel.app` (or the final custom
   domain). Add `https://madhavi-chess.vercel.app/auth/update-password` to allowed
   redirect URLs. Add localhost equivalents for local testing only.
3. Configure a production SMTP provider in Supabase so enrolled families can
   receive password emails. Set an appropriate email rate limit.
4. In Authentication → Email Templates → Reset Password, use this link instead
   of the default confirmation link:

   ```html
   <a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery">Set your password</a>
   ```

   This token-hash flow also works when the email is opened in another browser.
   If using Supabase invitations directly, use the same link with `type=invite`
   in the Invite template and assign `app_metadata.role` via the Admin API.
5. Set these Vercel environment variables and redeploy:
   - `NEXT_PUBLIC_SITE_URL` — canonical website URL
   - `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — public publishable key

For local development, copy `.env.example` to `.env.local` and fill those values.
Missing configuration shows a setup message and grants no access.

## Create enrolled accounts

Use a trusted administrator machine with Node.js 20.12+.
Create an ignored `.env.admin.local` containing:

```dotenv
NEXT_PUBLIC_SITE_URL=https://madhavi-chess.vercel.app
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_PRIVATE_SERVICE_ROLE_KEY
```

Never put the service-role key into browser code, Git, a `NEXT_PUBLIC_` variable,
or the website's Vercel environment. It is needed only by the local admin script.

```bash
node --env-file=.env.admin.local scripts/create-account.mjs parent parent@example.com
node --env-file=.env.admin.local scripts/create-account.mjs student parent+chess@example.com
```

Supabase needs a distinct email per account. Both mailboxes must be controlled
by the parent or guardian; use an alias only if their email provider supports
it. Do not request a child's personal email. The script sets the role, generates
an undisclosed random password and sends a password setup email. It never
prints credentials. If email delivery fails, the existing account can use
**Forgot password** after SMTP is fixed. It will not overwrite existing users.

To revoke access, remove the user's `app_metadata.role` or ban/delete the user
through Supabase administration. The app validates the user with Supabase on
each protected request, rather than trusting an old role from a browser cookie.

## Verify before launch

- Create a parent and student test account and complete their password emails.
- Test valid and invalid passwords, both roles, and the wrong login area.
- Reload each dashboard; sign out and confirm direct dashboard access fails.
- Test an expired session, revoked role, and invalid/expired password links.
- Request a reset, open it in another browser, save the password and sign in.
- Confirm the reset email reaches a real family mailbox.

The dashboards contain account access and links to public learning resources.
Personal class links, progress, homework, invoices and paid video entitlements
are not yet stored here. There are no fabricated student records. Adding those
features requires database tables with per-family authorization and RLS.

## Local automated checks

Run `npm ci`, `npm run build`, `npm run lint`, then `npm run test:auth`.
The integration check starts a production Next server and a local GoTrue test
double. It tests real HTTP requests, cookies, login actions, role isolation,
revoked access, expired sessions, recovery errors and sign-out. It sends no
real email and does not use a live Supabase account.
