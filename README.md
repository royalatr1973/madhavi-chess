# Madhavi Chess

Website for Madhavi's online chess classes for children aged 5 to 15 (USA & Europe).
Built with Next.js 16, React 19 and Tailwind CSS 4. Hosted on Vercel.

## What's on the site

The layout follows the Jagadeesh Magic Shop site, with no fees or prices anywhere:

- **Home**: announcement bar, banner slideshow, scrolling message strip, category icons, programme tiles,
  Live Classes and Video Courses grids, feature strip, meet the coach + intro video, "Watch before you join" clips,
  puzzle of the day, class times **in the visitor's time zone**, call to action
- **Programs menu** (drop-down like the shop menu) → **collections** (`/collections/...`, filter and sort) →
  **programme pages** (`/programs/...`)
- **Enquiry list** (the list icon, in place of the shop's cart): parents add programmes, then send one enquiry by email
  or WhatsApp
- **Search**, **Member Area** (`/a/members`, student login), **Parent area**, **Free puzzles**, **Tournaments**
- **Book a free demo** (`/book`), **About Us**, **Contact Us** (with FAQ), **Privacy** and **Terms** (draft wording)
- A floating side bar on the home page, as on the shop site

The first version of the site is kept on the branch `version-1-original`.

Student and parent areas use Supabase email/password authentication with separate, server-verified roles, password recovery and sign-out. See **[AUTH_SETUP.md](AUTH_SETUP.md)** for production configuration.

## Editing content

| What | File |
| --- | --- |
| Name, announcement, email, WhatsApp, social links, coach facts, class times, menu, icons, reviews, tournaments, FAQ | `src/lib/site.ts` |
| Programmes (classes and video courses) and collections | `src/lib/programs.ts` |
| Puzzles | `src/lib/puzzles.ts` |
| Photos and videos | see **[MEDIA.md](MEDIA.md)** |

Anything left as `null` or an empty list is hidden (reviews stay hidden until real ones are added).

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
- Protected course video streaming with a name watermark (Bunny Stream / Vimeo / Mux)
- Weekly homework puzzles and progress tracking per student
