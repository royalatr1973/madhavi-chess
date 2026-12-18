# Madhavi Chess

Website for Madhavi's online chess classes for children aged 5 to 15 (USA & Europe).
Built with Next.js 16, React 19 and Tailwind CSS 4. Hosted on Vercel.

## What's on the site

- **Home**: intro video, why families choose us, meet the coach, plans with a **USD / EUR / GBP** switch,
  this week's class times shown **in the visitor's time zone**, video courses, a playable puzzle, FAQ
- **Live classes** (`/classes`): plans, what a class looks like, levels, schedule
- **Video courses** (`/courses`, `/courses/<slug>`): course pages with free preview, lesson list and buy button
- **Free puzzles** (`/puzzles`): interactive mate-in-one puzzles, no login
- **Tournaments**, **About**, **Contact**
- **Book a free demo** (`/book`): form that sends the request by email or WhatsApp
- **Student corner** and **Parent area**: Supabase email/password login, role-protected dashboards, sign-out and password recovery. Connect your Supabase project using **[AUTH_SETUP.md](AUTH_SETUP.md)** before enabling production access.
- Privacy (GDPR / COPPA), terms and refunds: **draft wording to review**

## Editing content

| What | File |
| --- | --- |
| Name, email, WhatsApp, social links, coach facts, class times, plans & prices, reviews, tournaments, FAQ | `src/lib/site.ts` |
| Video courses, lessons, prices, buy links | `src/lib/courses.ts` |
| Puzzles | `src/lib/puzzles.ts` |
| Photos and videos | see **[MEDIA.md](MEDIA.md)** |

Anything left as `null` or an empty list is hidden (prices show "Price on request", reviews stay hidden until real ones are added).

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. vercel.com → **Add New… → Project** → import `royalatr1973/madhavi-chess`.
2. Keep the defaults (framework: Next.js) and press **Deploy**.
3. Optional: set the environment variable `NEXT_PUBLIC_SITE_URL` to the final address (for example a custom domain).

Every push to `main` deploys automatically.

## Next stage

- Connect Supabase, configure SMTP and provision enrolled accounts (see **[AUTH_SETUP.md](AUTH_SETUP.md)**)
- Payments in USD / EUR (Stripe Payment Links work today via `buyUrl`; full checkout later)
- Protected course video streaming with a name watermark (Bunny Stream / Vimeo / Mux)
- Weekly homework puzzles and progress tracking per student
