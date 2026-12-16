# Where to put photos and videos

Put each file at the exact path below (inside the `public` folder), commit it, and Vercel will show it on the next deploy.
Until a file is there, the site shows a dark placeholder with the file's name and path.

Use **.jpg** photos about **1600 px wide** (under ~500 KB each). Videos should be **.mp4**.

## Photos

| Where it shows | File | Shape |
| --- | --- | --- |
| Home page + About page: Madhavi's portrait | `public/images/coach/portrait.jpg` | portrait, 4 : 5 |
| About page: Madhavi teaching online | `public/images/coach/teaching.jpg` | landscape, 3 : 2 |
| Home page: cover image for the intro video | `public/images/hero/intro-poster.jpg` | wide, 16 : 9 |
| Classes page: screenshot of a live class | `public/images/classes/live-class.jpg` | wide, 16 : 9 |
| Plan card: Small group | `public/images/classes/group.jpg` | landscape, 3 : 2 |
| Plan card: One-to-one | `public/images/classes/private.jpg` | landscape, 3 : 2 |
| Plan card: Holiday camp | `public/images/classes/camp.jpg` | landscape, 3 : 2 |
| Course cover: Chess for Beginners | `public/images/courses/chess-for-beginners.jpg` | wide, 16 : 9 |
| Course cover: Winning Tactics | `public/images/courses/winning-tactics.jpg` | wide, 16 : 9 |
| Course cover: Openings Made Easy | `public/images/courses/openings-made-easy.jpg` | wide, 16 : 9 |
| Tournaments page banner | `public/images/tournaments/banner.jpg` | wide, 16 : 9 |
| About page gallery (6 photos) | `public/images/gallery/1.jpg` … `public/images/gallery/6.jpg` | square, 1 : 1 |

Only use photos of children with their parents' written permission.

## Videos

| Where it shows | File (or setting) |
| --- | --- |
| Home page intro video (60–90 seconds) | `public/videos/intro.mp4` **or** set `introYoutubeId` in `src/lib/site.ts` |
| Free preview lesson on each course page | `public/videos/courses/<course-slug>-preview.mp4` **or** set `previewYoutubeId` for that course in `src/lib/courses.ts` |

Keep files in `public/videos` small (under ~20 MB). Larger videos are better on YouTube (unlisted is fine).

### Paid course lessons: do not put them in `public`

Anything in `public` can be downloaded by anyone. Paid lessons should live on a private video host that
streams only to signed-in buyers and can add the student's name as a watermark, for example
**Bunny Stream**, **Vimeo** (private, domain-restricted) or **Mux**. Connecting that, along with real student and
parent logins, is the next stage of the site.
