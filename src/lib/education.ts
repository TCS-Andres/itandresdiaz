/**
 * /education: the landing page for "Andres the AI Guy", Andres's paid community
 * on Skool for small and micro business owners.
 *
 * Rules for this file:
 * - Everything here must match what is really inside the group. The source of
 *   truth is `Skool Community/Community Content.md`. When a course, price or call
 *   time changes in Skool, change it here the same day.
 * - Review quotes are word for word from the Sales Practice Lab feedback form
 *   (Dec 7 2026, 15 responses). Trim with "...", fix capital letters only, and put
 *   any word that had to change in [brackets]. Never reword a quote and never
 *   change a rating.
 * - The page shows the 14 five-star ratings. One response rated it 3 with
 *   "nothing" to change; Andres believes it was a mis-click and asked to leave it
 *   out (Dec 10 2026). So the copy counts 14 ratings and never says "all" or
 *   "every attendee".
 * - Reviewers show as first name plus last initial, the way they typed it on the
 *   form. Anyone who left the name blank is "Workshop attendee".
 * - No em dashes, and never promise results.
 */

/** Where every join button goes: the group's About page, which has the join and trial flow. */
export const SKOOL_URL = "https://www.skool.com/andres-the-ai-guy-6324/about";

export const PATH = "/education";

/**
 * Prices in US dollars a month. Skool keeps every member on the price they
 * joined at, which is what makes "locked in" true.
 */
export const pricing = {
  founding: 47,
  regular: 97,
  /** The founding price is open until midnight Eastern on Dec 31 2026. */
  foundingEnds: Date.parse("2027-01-01T05:00:00Z"),
  trialDays: 7,
};

/** The one-time founders' kickoff call, Tuesday Dec 15 2026, 7 to 8 PM Eastern. */
export const kickoff = {
  when: "Tuesday, December 15 at 7 PM ET",
  ends: Date.parse("2026-12-16T01:00:00Z"),
};

/**
 * What is true right now. The page regenerates every hour (see `revalidate` in
 * the page), so the founding price and the kickoff call drop off on their own.
 * Andres still has to change the price in Skool by hand on January 1.
 */
export function offerState(now = Date.now()) {
  return { founding: now < pricing.foundingEnds, kickoff: now < kickoff.ends };
}

export type Offer = ReturnType<typeof offerState>;

export const meta = {
  title: "Andres the AI Guy | The AI Community for Small Business Owners",
  description:
    "Learn AI for your business with Andres Diaz: the 90-Day Zero to Hero Challenge, 19 courses, his prompts and AI skills, and live calls twice a month. Try it free for 7 days.",
  image: { url: "/education/cover.jpg", width: 1084, height: 576, alt: "Zero to hero with AI, with Andres Diaz" },
};

export const hero = {
  eyebrow: "Andres the AI Guy community",
  headline: { before: "Go from zero to ", ink: "hero", after: " with AI." },
  lede: "A community for small and micro business owners. Step-by-step lessons, my prompts and AI skills, and live calls with me twice a month, so you save time, save money and grow your business.",
  primary: "Start your 7-day free trial",
  secondary: "See what's inside",
  rating: "5 out of 5",
  ratingNote: "from 14 owners at my last workshop",
  price: (offer: Offer) =>
    offer.founding
      ? `$${pricing.founding}/month founding price when you join by December 31`
      : `$${pricing.regular}/month. Cancel anytime.`,
};

export const stats = [
  { value: "14", label: "courses" },
  { value: "85", label: "lessons" },
  { value: "2", label: "live calls a month" },
  { value: "7", label: "days free to try it" },
];

export const forWho = {
  eyebrow: "Who it's for",
  title: "Built for owners, not tech people.",
  lede: "You know AI matters. You just don't have the time to figure it out alone. That's what this is for.",
  points: [
    {
      title: "You run a small business",
      body: "You wear every hat, and time is the one thing you can't make more of.",
    },
    {
      title: "You're new to AI, or stuck",
      body: "Lessons start from zero and go one step at a time. Nobody here is behind.",
    },
    {
      title: "You want practical, not hype",
      body: "No tech talk. Just what saves you time, saves you money and helps you grow.",
    },
  ],
  promise: "If you can send an email, you can do this.",
};

export const inside = {
  eyebrow: "What you'll learn",
  title: "Your path from zero to hero.",
  lede: "Start with the 90-Day Challenge. Then go deeper with five levels and nine hands-on builds.",
  challenge: {
    tag: "Start here",
    title: "90-Day Zero to Hero Challenge",
    image: "/education/challenge.jpg",
    body: "Learn AI and the right tool for every job, then build your Master Brain, your offer, your brand and your website. Finish with your marketing campaign, your AI sales agent and your first AI employee.",
    meta: ["One focus a week", "About 2 to 3 hours a week", "Start any day"],
    phases: [
      {
        days: "Weeks 1 to 4",
        title: "Learn AI, lay the foundation",
        weeks: [
          "Your starting line and AI basics",
          "The right AI tool for every job",
          "Build your Master Brain",
          "Your offer, your customer, your price",
        ],
      },
      {
        days: "Weeks 5 to 8",
        title: "Your brand and website",
        weeks: [
          "Your brand identity",
          "Your brand guide",
          "Plan and write your website",
          "Build and launch your website",
        ],
      },
      {
        days: "Weeks 9 to 12",
        title: "Customers and systems",
        weeks: [
          "Your 90-day marketing campaign",
          "Your content and follow-up engine",
          "Your AI sales agent",
          "Your first AI employee",
        ],
      },
    ],
    finish: "Day 90: graduation, and your plan for the next 90 days.",
  },
  levelsTitle: "Five levels, one step at a time.",
  levels: [
    {
      level: "Level 0",
      title: "AI Foundations",
      body: "What AI is, which tool to use, how to talk to it, and how to keep your business safe.",
    },
    {
      level: "Level 1",
      title: "Save Time with AI",
      body: "Hand off the busywork: email, meeting notes, SOPs, quotes and customer replies.",
    },
    {
      level: "Level 2",
      title: "Make More Money",
      body: "Marketing with AI: know your customer, create content faster, follow up, get more reviews and show up when people search.",
    },
    {
      level: "Level 3",
      title: "Your First AI Employee",
      body: "Put AI to work answering every call, following up with every lead and collecting more reviews.",
    },
    {
      level: "Level 4",
      title: "Run on Systems",
      body: "The 8 systems of a modern business, how to score yours, and your 90-day AI roadmap.",
    },
  ],
  buildsTitle: "Nine hands-on builds.",
  builds: [
    {
      title: "Build Your Master Brain",
      image: "/education/master-brain.jpg",
      tags: ["7 lessons", "About 2 hours"],
      body: "One document that teaches any AI tool the truth about your business, so your AI stops sounding generic. Works in ChatGPT, Claude and Gemini.",
    },
    {
      title: "Build Your AI Sales Agent",
      image: "/education/sales-agent.jpg",
      tags: ["9 lessons", "English or Spanish"],
      body: "Practice every objection with an AI customer modeled on your best clients and get a score out of 100 after every round. Then set up an assistant that preps your calls and writes your follow-ups.",
    },
    {
      title: "Your 90-Day Marketing Campaign",
      image: "/education/campaign.jpg",
      tags: ["7 lessons"],
      body: "Stop posting randomly. Answer five questions and finish with a campaign book, a calendar for every week and the one number to track.",
    },
    {
      title: "Build Your E‑commerce Business",
      image: "/education/ecommerce.jpg",
      tags: ["12 lessons"],
      body: "Start an online store from zero with AI at every step. It follows a real apparel brand I'm building right now, so you see every decision, not just the theory.",
    },
    {
      title: "Your AI Headshot, Voice and Video Avatar",
      image: "/education/avatar.jpg",
      tags: ["7 lessons", "English and Spanish"],
      body: "Professional headshots made from your real photos, a clone of your own voice and a video avatar of you. Then write and post your first 5 videos, labeled the right way.",
    },
    {
      title: "Your AI Webinar Sales Funnel",
      image: "/education/webinar.jpg",
      tags: ["10 lessons"],
      body: "Plan a class that teaches something useful and ends with one clear offer. Build the sign-up page, write the emails and texts, fill the seats, run it live and follow up.",
    },
    {
      title: "Never Miss a Call: Your AI Receptionist",
      image: "/education/receptionist.jpg",
      tags: ["6 lessons"],
      body: "Write the call script from your Master Brain, pick the right tool, set up missed-call text-back and handoffs to a real person, then test it with 20 calls before it answers for you.",
    },
    {
      title: "Your AI Policy in One Afternoon",
      image: "/education/policy.jpg",
      tags: ["4 lessons", "Fill-in template"],
      body: "One page of rules for your team: which tools to use, what never goes into AI and when a person checks the work. Then roll it out in a 20-minute meeting.",
    },
    {
      title: "Connect Your Apps: Your First 3 Automations",
      image: "/education/automations.jpg",
      tags: ["6 lessons", "No code"],
      body: "When this happens, do that. Set up a fast reply for every new lead, invoice reminders that go out on their own and a review request after every job.",
    },
  ],
};

export const included = {
  eyebrow: "What you get",
  title: "Everything you need to put AI to work.",
  items: [
    {
      key: "calls",
      title: "Live calls with me",
      body: "Twice a month, on the 1st and 3rd Tuesday at 7 PM ET. Bring your questions, your wins and whatever you're stuck on. Every call is recorded.",
    },
    {
      key: "courses",
      title: "19 courses, 118 lessons",
      body: "From your first prompt to full systems, step by step.",
      foundingNote: "Written lessons are ready now. Video lessons start in January.",
    },
    {
      key: "challenge",
      title: "The 90-Day Challenge",
      body: "A guided path with one focus a week. Start any day and go at your pace.",
    },
    {
      key: "prompts",
      title: "My prompt library",
      body: "My go-to prompts, ready to copy and paste, sorted by job: email, marketing, sales, operations and strategy.",
    },
    {
      key: "skills",
      title: "The skills vault",
      body: "Ready-made AI skills you can install in minutes, starting with your Brand Voice.",
    },
    {
      key: "community",
      title: "Owners like you",
      body: "Share wins, ask questions and learn from each other, and level up from Zero to AI Hero along the way.",
    },
  ],
  value:
    "Think about it: one hour with a consultant can cost a few hundred dollars. Here you get two live calls a month with me, plus every lesson, prompt and skill.",
};

export type Review = { name: string; quote: string };

export const reviews = {
  eyebrow: "Reviews",
  title: "Rated 5 out of 5.",
  lede: "After my Sales Practice Lab workshop on December 7, 14 business owners gave the session 5 out of 5 stars. Here's what they wrote, word for word.",
  average: "5.0",
  count: 14,
  source: "Sales Practice Lab, Dec 2026",
  items: [
    {
      name: "Fredricka W.",
      quote:
        "The presentation and demo was fun and I will be using it more to upgrade my selling confidence. It was time well spent in today's workshop!",
    },
    {
      name: "Naomie B.",
      quote: "I loved how it pushed me to deal with real problems I will face as a business owner.",
    },
    {
      name: "Roberto",
      quote: "Creating an AI agent to simulate sale calls. Amazing tool to sharpen my selling skills.",
    },
    {
      name: "Nicole S.",
      quote: "Andres did excellent with his presentation, nothing I would change. I learn something new every class.",
    },
    {
      name: "Karina H.",
      quote:
        "The sample conversation with a customer, I learned so much about it. Thank you for your patience and sharing knowledge with us!",
    },
    { name: "Workshop attendee", quote: "He did an amazing job teaching." },
    {
      name: "Sandra C.",
      quote: "I love the way he [teaches] the class and [makes] sure we understand as he [goes] on.",
    },
    {
      name: "Workshop attendee",
      quote:
        "How to speak with someone about a sale, I find that part of the workshop fascinating and interesting... Great presentation.",
    },
    { name: "Dr. Otega", quote: "He is the expert." },
    { name: "Audrey A.", quote: "Learning how to pitch and recognizing my downfalls." },
    {
      name: "Workshop attendee",
      quote:
        "Getting to learn their business and what they do as well as learning about their services. Also enjoyed the sales practice calls using AI.",
    },
  ] satisfies Review[],
};

export const coach = {
  eyebrow: "Your coach",
  title: "Hi, I'm Andres.",
  body: [
    "I run The Creative Strategist, where I help business owners grow with marketing and AI, and I teach the AI class for business owners at Branches.",
    "Every week I see the same thing: owners know AI matters, but they don't know where to start. So I built this place to teach everything I know, step by step, and to share the prompts and skills I actually use.",
  ],
  quote: "He doesn't only teach the subject, but he teaches the person.",
  quoteBy: "Steve",
  quoteRole: "Director, micro business program at Branches",
  image: "/andres-portrait.jpg",
};

export const steps = {
  eyebrow: "How it works",
  title: "Getting started is easy.",
  items: [
    { title: "Start your free trial", body: "Join on Skool. The first 7 days are free." },
    { title: "Take Start Here", body: "Ten minutes to learn how it all works. Then say hi to the group." },
    { title: "Begin the challenge", body: "One focus a week, at your own pace." },
    { title: "Join the live calls", body: "Bring your questions. Can't make it? Watch the replay." },
  ],
};

export const join = {
  eyebrow: "Join the community",
  title: (offer: Offer) => (offer.founding ? "Lock in the founding price." : "Join the community."),
  lede: (offer: Offer) =>
    offer.founding
      ? "Join by December 31 and your price stays at $47 a month for as long as you stay."
      : "Everything inside, for one simple monthly price.",
  badge: "Andres the AI Guy on Skool",
  planName: "Full membership",
  cta: "Start your 7-day free trial",
  badges: ["7 days free", "Cancel anytime"],
  priceNote: (offer: Offer) =>
    offer.founding ? "Founding price, locked in for as long as you stay." : "Billed monthly through Skool.",
  includesLabel: "What's included",
  includes: (offer: Offer) => [
    "Two live calls a month with me, plus every replay",
    "19 courses and 118 lessons",
    "The 90-Day Zero to Hero Challenge",
    "My prompt library and AI skills",
    "A community of business owners learning together",
    ...(offer.kickoff ? [`The founders' kickoff call, ${kickoff.when}`] : []),
  ],
  footer: (offer: Offer) =>
    offer.founding
      ? `From January 1, new members pay $${pricing.regular} a month. Secure checkout on Skool.`
      : "Secure checkout on Skool.",
};

export const faqs = (offer: Offer) => [
  {
    q: "Do I need to be good with technology?",
    a: "No. If you can send an email, you can do this. The lessons start from zero and go one step at a time, and you can ask me anything on the live calls.",
  },
  {
    q: "How much time does it take?",
    a: "The 90-Day Challenge is about 2 to 3 hours a week, one focus at a time. Start any day and go at your own pace.",
  },
  {
    q: "When are the live calls?",
    a: offer.kickoff
      ? "On the 1st and 3rd Tuesday of every month at 7 PM Eastern, starting January 5. Founding members also get a kickoff call on Tuesday, December 15 at 7 PM Eastern."
      : offer.founding
        ? "On the 1st and 3rd Tuesday of every month at 7 PM Eastern, starting January 5. You'll find every call on the community calendar."
        : "On the 1st and 3rd Tuesday of every month at 7 PM Eastern. You'll find every call on the community calendar.",
  },
  {
    q: "What if I can't make a live call?",
    a: "Every call is recorded, and the replay goes in the Classroom so you can watch it when it suits you.",
  },
  {
    q: "Which AI tools will I use?",
    a: "The lessons work with ChatGPT, Claude and Gemini. Level 0 helps you pick the right tool for each job, so you don't pay for what you don't need.",
  },
  {
    q: "How does the free trial work?",
    a: "Join on Skool and your first 7 days are free. If it's not for you, cancel before the trial ends and you won't be charged.",
  },
  ...(offer.founding
    ? [
        {
          q: "What happens to my price in January?",
          a: "If you join by December 31, you keep $47 a month for as long as you stay. New members pay $97 a month from January 1.",
        },
        {
          q: "Are the lessons written or video?",
          a: "Written lessons are ready now, so you can start today. Video lessons start in January.",
        },
      ]
    : []),
  {
    q: "Is this for my kind of business?",
    a: "It's built for small and micro business owners in any industry, from services and trades to retail and online stores.",
  },
];

export const closing = {
  title: "Let's put AI to work in your business.",
  lede: "Join a community of owners learning together, with me in your corner.",
  primary: "Start your 7-day free trial",
  secondary: "Have a question? Book a call",
};

/** The home page section that leads here. */
export const teaser = {
  eyebrow: "Learn AI with me",
  title: "Join my AI community.",
  lede: "My Skool community for small and micro business owners: step-by-step lessons, my prompts and AI skills, and live calls with me twice a month.",
  points: ["The 90-Day Zero to Hero Challenge", "19 courses and 118 lessons", "Live calls twice a month"],
  primary: "See what's inside",
  secondary: "Join on Skool",
  rating: "5 out of 5 from 14 owners at my last workshop",
  covers: ["/education/master-brain.jpg", "/education/sales-agent.jpg", "/education/challenge.jpg"],
};
