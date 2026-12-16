/**
 * Every photo and video slot on the site, with the exact file it reads.
 * Drop a file at the path shown (inside the `public` folder) and it appears on the next deploy.
 * Until then, a neat placeholder shows its name and path.
 */
export const media = {
  coachPortrait: { src: "/images/coach/portrait.jpg", label: "Portrait of Madhavi", ratio: "4 / 5" },
  coachTeaching: { src: "/images/coach/teaching.jpg", label: "Madhavi teaching an online class", ratio: "3 / 2" },
  introPoster: { src: "/images/hero/intro-poster.jpg", label: "Intro video cover image", ratio: "16 / 9" },
  introVideo: { src: "/videos/intro.mp4", label: "Intro video: Madhavi says hello", ratio: "16 / 9" },
  liveClass: { src: "/images/classes/live-class.jpg", label: "Screenshot of a live class", ratio: "16 / 9" },
  planGroup: { src: "/images/classes/group.jpg", label: "Small group class", ratio: "3 / 2" },
  planPrivate: { src: "/images/classes/private.jpg", label: "One-to-one lesson", ratio: "3 / 2" },
  planCamp: { src: "/images/classes/camp.jpg", label: "Holiday camp", ratio: "3 / 2" },
  tournamentBanner: { src: "/images/tournaments/banner.jpg", label: "Tournament photo or banner", ratio: "16 / 9" },
  gallery: [1, 2, 3, 4, 5, 6].map((n) => ({ src: `/images/gallery/${n}.jpg`, label: `Gallery photo ${n}`, ratio: "1 / 1" })),
  courseCover: (slug: string) => ({ src: `/images/courses/${slug}.jpg`, label: "Course cover", ratio: "16 / 9" }),
  coursePreview: (slug: string) => ({ src: `/videos/courses/${slug}-preview.mp4`, label: "Free preview video", ratio: "16 / 9" }),
} as const;

export type MediaItem = { src: string; label: string; ratio: string };
