/**
 * Everything Madhavi may want to change lives in this file.
 * Anything left as null or an empty list is hidden on the site until it is filled in.
 * The site deliberately shows no fees or prices.
 */

export const site = {
  name: "Madhavi Chess",
  coachName: "Madhavi",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://madhavi-chess.vercel.app",
  tagline: "Online chess classes for children aged 5 to 15",
  announcement: "Your child's first class is free",
  offers: ["Free demo class", "Ages 5 to 15", "Class times in your own time zone", "Families in the USA & Europe", "Small, friendly groups"],
  description:
    "Friendly live online chess classes for children aged 5 to 15 in the USA and Europe, with video courses, puzzles and tournaments. Book a free demo class.",

  /** Contact details. Leave null to hide. */
  contact: {
    email: null as string | null, // e.g. "hello@madhavichess.com"
    whatsapp: null as string | null, // international format, digits only, e.g. "15551234567"
  },

  /** Optional: a Calendly / Cal.com / Google booking page. */
  bookingUrl: null as string | null,

  social: {
    youtube: null as string | null,
    instagram: null as string | null,
    facebook: null as string | null,
    lichess: null as string | null,
    chesscom: null as string | null,
  },

  /** Intro video: public/videos/intro.mp4, or a YouTube video id here. */
  introYoutubeId: null as string | null,

  /** Short clips for the "See a class in action" row: public/videos/clips/1.mp4 … 3.mp4, or YouTube ids here. */
  clipYoutubeIds: [null, null, null] as (string | null)[],

  /** Facts about the coach. Leave null / empty to hide. Never fill these with guesses. */
  coach: {
    rating: null as string | null,
    yearsCoaching: null as string | null,
    certifications: [] as string[],
    basedIn: null as string | null,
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

/** The drop-down menu under "Programs" (like the shop menu on the magic shop site). */
export const programMenu = [
  {
    title: "Live Classes",
    href: "/collections/live-classes",
    items: [
      { name: "Small Group Classes", href: "/programs/small-group-classes" },
      { name: "One-to-One Lessons", href: "/programs/one-to-one-lessons" },
      { name: "Holiday Chess Camp", href: "/programs/holiday-chess-camp" },
    ],
  },
  {
    title: "Video Courses",
    href: "/collections/video-courses",
    items: [
      { name: "Chess for Beginners", href: "/programs/chess-for-beginners" },
      { name: "Winning Tactics", href: "/programs/winning-tactics" },
      { name: "Openings Made Easy", href: "/programs/openings-made-easy" },
    ],
  },
  {
    title: "By Age",
    href: "/collections/all",
    items: [
      { name: "Ages 5–8", href: "/collections/ages-6-8" },
      { name: "Ages 9–15", href: "/collections/ages-8-10" },
      { name: "New to Chess", href: "/collections/new-to-chess" },
    ],
  },
  {
    title: "Practice & Play",
    href: "/puzzles",
    items: [
      { name: "Free Puzzles", href: "/puzzles" },
      { name: "Tournaments", href: "/tournaments" },
      { name: "Student Corner", href: "/a/members" },
      { name: "Parent Area", href: "/parents" },
    ],
  },
];

/** The icon row under the banner. */
export const quickCategories = [
  { icon: "♟️", name: "New to Chess", href: "/collections/new-to-chess" },
  { icon: "👥", name: "Group Classes", href: "/programs/small-group-classes" },
  { icon: "🧑‍🏫", name: "One-to-One", href: "/programs/one-to-one-lessons" },
  { icon: "🏕️", name: "Holiday Camp", href: "/programs/holiday-chess-camp" },
  { icon: "🎬", name: "Video Courses", href: "/collections/video-courses" },
  { icon: "⚔️", name: "Tactics", href: "/programs/winning-tactics" },
  { icon: "🧩", name: "Free Puzzles", href: "/puzzles" },
  { icon: "🏆", name: "Tournaments", href: "/tournaments" },
];

export type Review = { quote: string; parent: string; place: string };
/** Real reviews from parents only. The section stays hidden while this list is empty. */
export const reviews: Review[] = [];

export type Tournament = { name: string; date: string; platform: string; link?: string };
export const tournaments: Tournament[] = [];

export const faqs = [
  {
    q: "Is my child too young to start?",
    a: "Children can start from age five. We welcome ages 5 to 15 and group children by experience and learning pace. Classes use stories, games and short puzzles so younger children stay engaged, and no earlier chess knowledge is needed.",
  },
  {
    q: "What happens in the free demo class?",
    a: "Your child meets Madhavi online for about 30 minutes. She finds out what they already know, plays a few games with them, and suggests the right group or programme. You are welcome to sit in.",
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
    q: "How do you keep children safe online?",
    a: "Classes use private meeting links, a parent's email is used for all contact, and we only ask for a child's first name and age. Recordings are shared only with enrolled families.",
  },
];
