import type { Currency } from "./site";

export type Course = {
  slug: string;
  name: string;
  ages: string;
  level: "Beginner" | "Improver" | "Intermediate";
  summary: string;
  outcomes: string[];
  lessons: { title: string; minutes: number | null }[];
  /** Price per currency. null shows "Price on request". */
  prices: Record<Currency, number | null>;
  /**
   * Where the "Buy course" button goes, for example a Stripe Payment Link
   * (Stripe charges in USD, EUR or GBP). While null, the button asks the family to get in touch.
   */
  buyUrl: string | null;
  /** Cover image: public/images/courses/<slug>.jpg */
  /** Free preview video: public/videos/courses/<slug>-preview.mp4, or a YouTube id here. */
  previewYoutubeId: string | null;
};

const noPrice = { USD: null, EUR: null, GBP: null };

export const courses: Course[] = [
  {
    slug: "chess-for-beginners",
    name: "Chess for Beginners",
    ages: "Ages 5–15",
    level: "Beginner",
    summary: "From how the pieces move to the first checkmates, in short lessons made for young children.",
    outcomes: ["Set up the board and move every piece", "Understand check, checkmate and stalemate", "Play a complete game with confidence"],
    lessons: [
      { title: "Meet the board", minutes: null },
      { title: "Rooks and bishops", minutes: null },
      { title: "The queen and the knight", minutes: null },
      { title: "The king and his pawns", minutes: null },
      { title: "Capturing and trading", minutes: null },
      { title: "Check!", minutes: null },
      { title: "Checkmate with the queen", minutes: null },
      { title: "Castling and special moves", minutes: null },
      { title: "Stalemate: the tricky draw", minutes: null },
      { title: "Your first full game", minutes: null },
    ],
    prices: noPrice,
    buyUrl: null,
    previewYoutubeId: null,
  },
  {
    slug: "winning-tactics",
    name: "Winning Tactics",
    ages: "Ages 5–15",
    level: "Improver",
    summary: "Forks, pins and skewers: the tricks that win games, with puzzles after every lesson.",
    outcomes: ["Spot forks, pins and skewers", "Look for checks, captures and threats", "Win material and keep it"],
    lessons: [
      { title: "Looking for checks, captures and threats", minutes: null },
      { title: "The knight fork", minutes: null },
      { title: "Forks with every piece", minutes: null },
      { title: "Pins", minutes: null },
      { title: "Skewers", minutes: null },
      { title: "Discovered attacks", minutes: null },
      { title: "Removing the defender", minutes: null },
      { title: "Putting it all together", minutes: null },
    ],
    prices: noPrice,
    buyUrl: null,
    previewYoutubeId: null,
  },
  {
    slug: "openings-made-easy",
    name: "Openings Made Easy",
    ages: "Ages 5–15",
    level: "Intermediate",
    summary: "Good first moves and simple plans, without memorising long lines.",
    outcomes: ["Follow the three golden rules of the opening", "Avoid the common early traps", "Have a simple plan with White and with Black"],
    lessons: [
      { title: "The three golden rules", minutes: null },
      { title: "Fighting for the centre", minutes: null },
      { title: "Developing your pieces", minutes: null },
      { title: "Castle early, stay safe", minutes: null },
      { title: "Traps to avoid", minutes: null },
      { title: "A plan for White", minutes: null },
      { title: "A plan for Black", minutes: null },
    ],
    prices: noPrice,
    buyUrl: null,
    previewYoutubeId: null,
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
