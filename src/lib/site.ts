/**
 * Everything Madhavi may want to change lives in this file.
 * Anything left as null or an empty list is hidden on the site until it is filled in.
 */

export type Currency = "USD" | "EUR" | "GBP";

export const site = {
  name: "Madhavi Chess",
  coachName: "Madhavi",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://madhavi-chess.vercel.app",
  tagline: "Online chess classes for children aged 5 to 15",
  description:
    "Friendly live online chess classes for children aged 5 to 15 in the USA and Europe, with video courses, puzzles and tournaments. Book a free demo class.",

  /** Contact details. Leave null to hide. */
  contact: {
    email: null as string | null, // e.g. "hello@madhavichess.com"
    whatsapp: null as string | null, // international format, digits only, e.g. "15551234567"
  },

  /** Optional: a Calendly / Cal.com / Google booking page. When set, "Book a free demo" also offers it. */
  bookingUrl: null as string | null,

  /** Social links. Leave null to hide. */
  social: {
    youtube: null as string | null,
    instagram: null as string | null,
    facebook: null as string | null,
    lichess: null as string | null,
    chesscom: null as string | null,
  },

  /**
   * The intro video on the home page. Use ONE of these:
   *  - put a file at public/videos/intro.mp4 (keep it under ~20 MB), or
   *  - set a YouTube video id here (the part after watch?v=).
   */
  introYoutubeId: null as string | null,

  /** Facts about the coach. Leave null / empty to hide. Never fill these with guesses. */
  coach: {
    rating: null as string | null, // e.g. "FIDE 1850"
    yearsCoaching: null as string | null, // e.g. "8"
    certifications: [] as string[], // e.g. ["FIDE Arena Instructor"]
    basedIn: null as string | null, // e.g. "Chennai, India"
  },

  /** The time zone the class times below are written in. */
  scheduleTimeZone: "America/New_York",

  /** Weekly slots for live classes and free demos, in scheduleTimeZone. Sample times: change freely. */
  weeklySlots: [
    { day: "Monday", time: "17:00" },
    { day: "Tuesday", time: "10:00" },
    { day: "Wednesday", time: "18:00" },
    { day: "Thursday", time: "11:00" },
    { day: "Saturday", time: "09:00" },
    { day: "Sunday", time: "12:00" },
  ],
};

export const timeZones = [
  { id: "America/New_York", label: "US Eastern" },
  { id: "America/Chicago", label: "US Central" },
  { id: "America/Denver", label: "US Mountain" },
  { id: "America/Los_Angeles", label: "US Pacific" },
  { id: "Europe/London", label: "UK & Ireland" },
  { id: "Europe/Berlin", label: "Central Europe" },
  { id: "Europe/Athens", label: "Eastern Europe" },
  { id: "Asia/Kolkata", label: "India" },
];

export const currencies: { id: Currency; symbol: string }[] = [
  { id: "USD", symbol: "$" },
  { id: "EUR", symbol: "€" },
  { id: "GBP", symbol: "£" },
];

export type Plan = {
  id: string;
  name: string;
  summary: string;
  points: string[];
  per: string;
  /** Price per currency. null shows "Price on request". */
  prices: Record<Currency, number | null>;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "group",
    name: "Small group",
    summary: "Learn with 4 to 6 children of the same level.",
    points: ["2 live classes a week, 45 minutes each", "Weekly puzzle homework", "Monthly progress note for parents"],
    per: "per month",
    prices: { USD: null, EUR: null, GBP: null },
    featured: true,
  },
  {
    id: "private",
    name: "One-to-one",
    summary: "Private lessons planned around your child.",
    points: ["Choose your own days and times", "Lessons shaped to your child's pace", "Game reviews of their own games"],
    per: "per lesson",
    prices: { USD: null, EUR: null, GBP: null },
  },
  {
    id: "camp",
    name: "Holiday camp",
    summary: "Five fun days in the school holidays.",
    points: ["One theme a day", "Ends with a mini tournament", "Certificate for every child"],
    per: "per camp",
    prices: { USD: null, EUR: null, GBP: null },
  },
];

export type Review = { quote: string; parent: string; place: string };

/** Real reviews from parents only. The section stays hidden while this list is empty. */
export const reviews: Review[] = [];

export type Tournament = { name: string; date: string; platform: string; link?: string };

/** Upcoming tournaments. When empty, the page says dates are coming soon. */
export const tournaments: Tournament[] = [];

export const nav = [
  { href: "/classes", label: "Live classes" },
  { href: "/courses", label: "Video courses" },
  { href: "/puzzles", label: "Puzzles" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/about", label: "About Madhavi" },
];

export const faqs = [
  {
    q: "Is my child too young to start?",
    a: "Children can start from age five. We welcome ages 5 to 15 and group children by experience and learning pace. Classes use stories, games and short puzzles so younger children stay engaged, and no earlier chess knowledge is needed.",
  },
  {
    q: "What happens in the free demo class?",
    a: "Your child meets Madhavi online for about 30 minutes. She finds out what they already know, plays a few games with them, and suggests the right group or plan. You are welcome to sit in.",
  },
  {
    q: "What do we need at home?",
    a: "A laptop or tablet with a camera, a stable internet connection and Zoom or Google Meet. A physical chess board is nice to have but not required.",
  },
  {
    q: "Which time zones do you teach in?",
    a: "Classes are scheduled for families in the USA and Europe. Every time on this site is shown in the time zone you pick, so there is no mental maths.",
  },
  {
    q: "How do payments work?",
    a: "Prices are shown in US dollars, euros or pounds. Payment details are shared after the free demo, once you have chosen a plan.",
  },
  {
    q: "How do you keep children safe online?",
    a: "Classes use private meeting links, a parent's email is used for all contact, and we only ask for a child's first name and age. Recordings are shared only with enrolled families.",
  },
];
