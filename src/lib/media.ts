/**
 * Every photo and video slot on the site, with the exact file it reads.
 * Drop a file at the path shown (inside the `public` folder) and it appears on the next deploy.
 * Until then, a placeholder shows its name and path.
 */
export type MediaItem = { src: string; label: string; ratio: string };

export const media = {
  banners: [1, 2].map((n) => ({
    desktop: { src: `/images/banners/banner-${n}.jpg`, label: `Banner ${n} (wide)`, ratio: "1920 / 700" },
    mobile: { src: `/images/banners/banner-${n}-mobile.jpg`, label: `Banner ${n} (phone)`, ratio: "4 / 5" },
  })),
  category: (slug: string, label: string): MediaItem => ({ src: `/images/categories/${slug}.jpg`, label, ratio: "4 / 5" }),
  program: (slug: string, label: string, n = 1): MediaItem => ({
    src: `/images/programs/${slug}${n > 1 ? `-${n}` : ""}.jpg`,
    label,
    ratio: "1 / 1",
  }),
  programPreview: (slug: string): MediaItem => ({ src: `/videos/programs/${slug}-preview.mp4`, label: "Free preview video", ratio: "16 / 9" }),
  coachPortrait: { src: "/images/coach/portrait.jpg", label: "Portrait of Madhavi", ratio: "4 / 5" },
  coachTeaching: { src: "/images/coach/teaching.jpg", label: "Madhavi teaching an online class", ratio: "3 / 2" },
  introPoster: { src: "/images/coach/intro-poster.jpg", label: "Intro video cover image", ratio: "16 / 9" },
  introVideo: { src: "/videos/intro.mp4", label: "Intro video: Madhavi says hello", ratio: "16 / 9" },
  clips: [1, 2, 3].map((n) => ({ src: `/videos/clips/${n}.mp4`, label: `Class clip ${n}`, ratio: "9 / 16" })),
  tournamentBanner: { src: "/images/tournaments/banner.jpg", label: "Tournament photo or banner", ratio: "16 / 9" },
  gallery: [1, 2, 3, 4, 5, 6].map((n) => ({ src: `/images/gallery/${n}.jpg`, label: `Gallery photo ${n}`, ratio: "1 / 1" })),
} as const;
