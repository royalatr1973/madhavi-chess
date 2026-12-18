export type Program = {
  slug: string;
  name: string;
  kind: "live" | "video";
  ages: string;
  level: "Beginner" | "Improver" | "All levels";
  /** Collections it appears in (see `collections` below). */
  collections: string[];
  /** Order on the "Featured" sort; lower first. */
  rank: number;
  summary: string;
  outcomes: string[];
  /** Short facts shown as a list, e.g. class length. */
  details: string[];
  /** Lesson list for video courses. */
  lessons?: string[];
  /** Free preview for video courses: public/videos/programs/<slug>-preview.mp4, or a YouTube id here. */
  previewYoutubeId?: string | null;
};

export const programs: Program[] = [
  {
    slug: "small-group-classes",
    name: "Small Group Classes",
    kind: "live",
    ages: "Ages 5–15",
    level: "All levels",
    collections: ["live-classes", "ages-6-8", "ages-8-10", "new-to-chess"],
    rank: 1,
    summary: "Learn and play with 4 to 6 children of the same level, live with coach Madhavi.",
    outcomes: ["A new chess idea every class", "Practice games with classmates", "Weekly puzzle homework", "A monthly progress note for parents"],
    details: ["2 live classes a week", "45 minutes each", "4 to 6 children per group", "On Zoom or Google Meet"],
  },
  {
    slug: "one-to-one-lessons",
    name: "One-to-One Lessons",
    kind: "live",
    ages: "Ages 5–15",
    level: "All levels",
    collections: ["live-classes", "ages-6-8", "ages-8-10"],
    rank: 2,
    summary: "Private lessons planned around your child's pace, at days and times that suit your family.",
    outcomes: ["Lessons shaped to your child", "Reviews of their own games", "Help preparing for tournaments"],
    details: ["Choose your own days and times", "45 or 60 minutes", "On Zoom or Google Meet"],
  },
  {
    slug: "holiday-chess-camp",
    name: "Holiday Chess Camp",
    kind: "live",
    ages: "Ages 5–15",
    level: "All levels",
    collections: ["live-classes", "ages-6-8", "ages-8-10", "new-to-chess"],
    rank: 3,
    summary: "Five fun days of chess in the school holidays, ending with a mini tournament.",
    outcomes: ["One theme a day", "Games, stories and puzzle races", "A mini tournament on the last day", "A certificate for every child"],
    details: ["5 days in a row", "60 minutes a day", "Dates announced before each school holiday"],
  },
  {
    slug: "chess-for-beginners",
    name: "Chess for Beginners",
    kind: "video",
    ages: "Ages 5–15",
    level: "Beginner",
    collections: ["video-courses", "ages-6-8", "new-to-chess"],
    rank: 4,
    summary: "From how the pieces move to the first checkmates, in short video lessons made for young children.",
    outcomes: ["Set up the board and move every piece", "Understand check, checkmate and stalemate", "Play a complete game with confidence"],
    details: ["10 video lessons", "Watch at your own pace", "Puzzles after every lesson"],
    lessons: [
      "Meet the board",
      "Rooks and bishops",
      "The queen and the knight",
      "The king and his pawns",
      "Capturing and trading",
      "Check!",
      "Checkmate with the queen",
      "Castling and special moves",
      "Stalemate: the tricky draw",
      "Your first full game",
    ],
    previewYoutubeId: null,
  },
  {
    slug: "winning-tactics",
    name: "Winning Tactics",
    kind: "video",
    ages: "Ages 5–15",
    level: "Improver",
    collections: ["video-courses", "ages-8-10"],
    rank: 5,
    summary: "Forks, pins and skewers: the tricks that win games, with puzzles after every lesson.",
    outcomes: ["Spot forks, pins and skewers", "Look for checks, captures and threats", "Win material and keep it"],
    details: ["8 video lessons", "Watch at your own pace", "Puzzles after every lesson"],
    lessons: [
      "Checks, captures and threats",
      "The knight fork",
      "Forks with every piece",
      "Pins",
      "Skewers",
      "Discovered attacks",
      "Removing the defender",
      "Putting it all together",
    ],
    previewYoutubeId: null,
  },
  {
    slug: "openings-made-easy",
    name: "Openings Made Easy",
    kind: "video",
    ages: "Ages 5–15",
    level: "Improver",
    collections: ["video-courses", "ages-8-10"],
    rank: 6,
    summary: "Good first moves and simple plans, without memorising long lines.",
    outcomes: ["Follow the three golden rules of the opening", "Avoid the common early traps", "Have a simple plan with White and with Black"],
    details: ["7 video lessons", "Watch at your own pace", "Puzzles after every lesson"],
    lessons: [
      "The three golden rules",
      "Fighting for the centre",
      "Developing your pieces",
      "Castle early, stay safe",
      "Traps to avoid",
      "A plan for White",
      "A plan for Black",
    ],
    previewYoutubeId: null,
  },
];

export const collections = [
  { slug: "live-classes", name: "Live Classes", description: "Live online classes on Zoom or Google Meet, at times that suit families in the USA and Europe." },
  { slug: "video-courses", name: "Video Courses", description: "Short, friendly video lessons with puzzles to practise. Watch at your own pace." },
  { slug: "ages-6-8", name: "Ages 5–8", description: "Gentle, playful programmes for younger children." },
  { slug: "ages-8-10", name: "Ages 9–15", description: "Programmes for older children ready for tactics, openings and tournaments." },
  { slug: "new-to-chess", name: "New to Chess", description: "The best places to start if your child has never played before." },
];

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const programsIn = (slug: string) =>
  (slug === "all" ? programs : programs.filter((p) => p.collections.includes(slug))).toSorted((a, b) => a.rank - b.rank);

export function searchPrograms(q: string) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return programs.filter((p) => {
    const text = [p.name, p.summary, p.ages, p.level, p.kind === "live" ? "live class" : "video course", ...p.outcomes, ...(p.lessons ?? [])].join(" ").toLowerCase();
    return words.every((w) => text.includes(w));
  });
}
