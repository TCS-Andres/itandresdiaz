/**
 * Video testimonials from the AI class Andres teaches at Branches (the Miami-Dade
 * micro business program), recorded Dec 7 2026 and edited Dec 9 2026.
 *
 * Rules for this file:
 * - `quote` and `pull` are word for word from the finished video's captions.
 *   Trim with "..." if needed, never reword.
 * - `teaser` only restates what the person says on camera.
 * - Company names stay out until their spelling is confirmed (David's, Diva's and
 *   Frederica's are said on camera but not yet checked; Donna's is unknown). The
 *   woman in the red scarf never says her name, so she has no name yet.
 *
 * Files live in /public/testimonials: `{slug}.mp4` is a 720x1280 web copy of the
 * full edit, `{slug}-poster.jpg` its 9:16 cover, `{slug}-card.jpg` a 4:5 crop for cards.
 */

export type Testimonial = {
  slug: string;
  name: string;
  role: string;
  /** The headline line, shown big. */
  quote: string;
  /** A shorter cut of `quote` for the homepage cards, when the full line runs long. */
  short?: string;
  /** A second line from the same video, shown on the testimonials page only. */
  pull?: string;
  /** One or two sentences on what they talk about. */
  teaser: string;
  /** Label on the play button, when "Watch {name}'s story" doesn't fit. */
  watch?: string;
  /** Length of the video in seconds. */
  seconds: number;
};

export const testimonials: Testimonial[] = [
  {
    slug: "steve",
    name: "Steve",
    role: "Director, micro business program at Branches",
    quote: "He doesn't only teach the subject, but he teaches the person.",
    pull: "Andres has the ability to connect with his audience in a way that very few presenters can.",
    teaser:
      "Steve runs the program where Andres teaches. He talks about how Andres helps people who fear technology see AI as something anyone can learn, and why they keep coming back asking for more.",
    seconds: 170,
  },
  {
    slug: "donna",
    name: "Donna",
    role: "Owner, fresh juice and catering company",
    quote: "He meets everyone at their own level.",
    pull: "My score started at like a 45, 55, and now I'm at 75.",
    teaser:
      "Donna calls herself electronically challenged. She practiced her sales conversations with AI, found the questions she wasn't asking, and watched her score climb. Now she's pushing for 100.",
    seconds: 162,
  },
  {
    slug: "frederica",
    name: "Frederica",
    role: "CEO, marketing and consulting firm",
    quote: "It's a total game changer.",
    pull: "Just the activation has been amazing.",
    teaser:
      "A couple of months ago she and Andres built a Master Brain for her company. In class she put it to work on a live sales call and got feedback on how her business sells and closes the deal.",
    seconds: 50,
  },
  {
    slug: "audrey",
    name: "Audrey",
    role: "Artist and business owner",
    quote: "I sat down and used all of those instructions... and built this fabulous website for my art business.",
    short: "...and built this fabulous website for my art business.",
    pull: "It has been tremendous for me and I am just so happy.",
    teaser:
      "Audrey had no tech skills and a hard time promoting her art. After Andres coached the group on the tools, she built her own website, with pages for her gallery, her wearable art, and her awards.",
    seconds: 105,
  },
  {
    slug: "diva",
    name: "Diva",
    role: "Business owner",
    quote: "Andres will be able to tailor a strategy that works just for you.",
    pull: "He has been able to explain it thoroughly.",
    teaser:
      "Diva, the self-described radio queen, was puzzled by AI at first. Now it helps her business stay focused, and a sales strategy workshop helped her clarify her Caribbean Christmas promotion.",
    seconds: 95,
  },
  {
    slug: "david",
    name: "David",
    role: "President and CEO",
    quote: "It's helped me to focus on where I need to put my business so I can be making money.",
    pull: "It actually organizes what I need to put out front.",
    teaser:
      "David uses Claude and his Master Brain to decide what to put out front first, instead of pushing the big ticket item.",
    seconds: 38,
  },
  {
    slug: "student",
    name: "Class member",
    watch: "Watch her story",
    role: "AI class at Branches",
    quote: "I want to be an educator, an expert in expressing what I know, and AI has made it possible for me.",
    short: "AI has made it possible for me.",
    pull: "It's able to tell me where I need improvement.",
    teaser:
      "She practiced a sales call with AI in class and got feedback on exactly where to improve.",
    seconds: 55,
  },
];

export const testimonialsSection = {
  eyebrow: "In their words",
  title: "Hear it from them.",
  lede: "Owners from the AI class I teach at Branches, and the director who runs the program.",
  cta: "See all testimonials",
  href: "/testimonials",
  /** On the front card, before the video's length. */
  watch: "Watch",
  hint: "Drag, swipe or use the arrow keys to browse.",
};

export const testimonialsPage = {
  metaTitle: "Testimonials | Andres Diaz",
  metaDescription:
    "Business owners from the AI class Andres Diaz teaches at Branches, and the director who runs the program, on what it's like to learn AI with him.",
  eyebrow: "Testimonials",
  title: "In their own words.",
  lede: "Business owners from the AI class I teach at Branches, and the director who runs the program. Press play and hear it from them.",
  featuredLabel: "From the program director",
  moreLabel: "From the class",
  moreTitle: "Owners who learned it by doing it.",
  /** Under the hero's row of faces. */
  summary: (videos: number, minutes: number) => `${videos} videos, about ${minutes} minutes`,
  /** Each video's title for search engines. */
  videoName: (name: string) => `${name} on learning AI with Andres Diaz`,
  closing: {
    title: "Let's talk about your business.",
    lede: "No pitch, no pressure. Just an honest conversation about where you are and what would help most.",
    primary: "Book a call",
    secondary: "Take the free audit",
  },
  /** When the videos were published, for search engines. */
  uploadDate: "2026-12-09",
};

/** 170 -> "2:50" */
export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export const videoSrc = (slug: string) => `/testimonials/${slug}.mp4`;
export const posterSrc = (slug: string) => `/testimonials/${slug}-poster.jpg`;
export const cardSrc = (slug: string) => `/testimonials/${slug}-card.jpg`;
