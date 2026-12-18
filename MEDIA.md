# Where to put photos and videos

Put each file at the exact path below (inside the `public` folder), commit it, and Vercel shows it on the next deploy.
Until a file is there, the site shows a dark placeholder with the file's name and path.

Use **.jpg** photos (under ~500 KB each). Videos should be **.mp4**.

## Home page banner slideshow

| Slide | Computer (about 1920 × 700) | Phone (about 1080 × 1350) |
| --- | --- | --- |
| 1 – "Smart moves, happy minds" | `public/images/banners/banner-1.jpg` | `public/images/banners/banner-1-mobile.jpg` |
| 2 – "Learn chess at home" | `public/images/banners/banner-2.jpg` | `public/images/banners/banner-2-mobile.jpg` |

Until a banner photo is added, a designed navy banner with a chessboard is shown instead.

## Programme photos (like product photos, square, about 1200 × 1200)

| Programme | Main photo | Optional second photo |
| --- | --- | --- |
| Small Group Classes | `public/images/programs/small-group-classes.jpg` | `…/small-group-classes-2.jpg` |
| One-to-One Lessons | `public/images/programs/one-to-one-lessons.jpg` | `…/one-to-one-lessons-2.jpg` |
| Holiday Chess Camp | `public/images/programs/holiday-chess-camp.jpg` | `…/holiday-chess-camp-2.jpg` |
| Chess for Beginners | `public/images/programs/chess-for-beginners.jpg` | `…/chess-for-beginners-2.jpg` |
| Winning Tactics | `public/images/programs/winning-tactics.jpg` | `…/winning-tactics-2.jpg` |
| Openings Made Easy | `public/images/programs/openings-made-easy.jpg` | `…/openings-made-easy-2.jpg` |

## Category tiles (portrait, 4 : 5, about 1000 × 1250)

| Tile | File |
| --- | --- |
| Live Classes | `public/images/categories/live-classes.jpg` |
| Video Courses | `public/images/categories/video-courses.jpg` |
| Holiday Camps | `public/images/categories/holiday-camps.jpg` |
| Free Puzzles | `public/images/categories/puzzles.jpg` |
| Ages 6–8 / Ages 8–10 / New to Chess (Collections page) | `public/images/categories/ages-6-8.jpg`, `ages-8-10.jpg`, `new-to-chess.jpg` |

## Coach, gallery and tournaments

| Where it shows | File | Shape |
| --- | --- | --- |
| About page: Madhavi's portrait | `public/images/coach/portrait.jpg` | portrait, 4 : 5 |
| About page: Madhavi teaching online | `public/images/coach/teaching.jpg` | landscape, 3 : 2 |
| Cover image for the intro video | `public/images/coach/intro-poster.jpg` | wide, 16 : 9 |
| About page gallery (6 photos) | `public/images/gallery/1.jpg` … `6.jpg` | square |
| Tournaments page banner | `public/images/tournaments/banner.jpg` | wide, 16 : 9 |

Only use photos of children with their parents' written permission.

## Videos

| Where it shows | File (or setting) |
| --- | --- |
| Intro video, home page "Meet your coach" + About page (60–90 seconds) | `public/videos/intro.mp4` **or** `introYoutubeId` in `src/lib/site.ts` |
| "Watch Before You Join!" – 3 short upright clips (phone-style, 9 : 16) | `public/videos/clips/1.mp4`, `2.mp4`, `3.mp4` **or** `clipYoutubeIds` in `src/lib/site.ts` |
| Free preview on each video course page | `public/videos/programs/<programme>-preview.mp4` **or** `previewYoutubeId` in `src/lib/programs.ts` |

Keep files in `public/videos` small (under ~20 MB). Longer videos are better on YouTube (unlisted is fine).

**Full course lessons should not go in `public`**: anything there can be downloaded by anyone. They belong on a private
video host (for example Bunny Stream, private Vimeo or Mux) connected to student logins in the next stage.
