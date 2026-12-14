/**
 * The Services tab: /services and one page per service at /services/[slug].
 *
 * Source of truth is the TCS Master Brain v3 (service catalog, voice rules and
 * the 8 Systems order rules). Rules for this file:
 * - No prices or dollar figures. The Master Brain keeps itsandresdiaz.com
 *   consultative: we scope it together and the investment comes before commitment.
 * - No promised results, no "best" or "only", no em dashes, never "rituals".
 * - Industry neutral. Sell AI by the problem it solves ("Stop losing calls to voicemail"), never by a promised result.
 * - Every page: an eyebrow, a heading of a few words, a short lede, three calls
 *   to action (hero, middle, contact) and related services.
 */

import { interest, type Interest } from "@/lib/site";

export const SERVICES_PATH = "/services";

export type IconKey =
  | "target"
  | "handshake"
  | "bot"
  | "book"
  | "zap"
  | "globe"
  | "camera"
  | "megaphone"
  | "palette"
  | "users"
  | "monitor"
  | "heart";

export type CategoryKey = "strategy" | "ai" | "marketing" | "education";

export const categories: {
  key: CategoryKey;
  number: string;
  label: string;
  tagline: string;
  lede: string;
}[] = [
  {
    key: "strategy",
    number: "01",
    label: "Strategy",
    tagline: "The plan before the tactics",
    lede: "I'm a strategist first. Before anything gets built, we get clear on who you serve, what makes you different and where your next stretch of growth comes from.",
  },
  {
    key: "ai",
    number: "02",
    label: "AI Implementation",
    tagline: "Save time and money",
    lede: "AI that takes the busywork off your plate. It answers the calls you miss and follows up with every lead, and it sounds like you because it's built on your Master Brain.",
  },
  {
    key: "marketing",
    number: "03",
    label: "Marketing",
    tagline: "Make more money",
    lede: "My team runs the work that gets you seen and chosen: your website, search, content, ads and brand, all pointed at one plan.",
  },
  {
    key: "education",
    number: "04",
    label: "AI Education",
    tagline: "Make AI simple",
    lede: "Plain language AI training for owners and teams, in English or Spanish. Sit down with me, bring me to your event, or keep learning in my community.",
  },
];

/** What a menu, card or related link needs. */
export type ServiceLink = {
  slug: string;
  name: string;
  short: string;
  icon: IconKey;
  category: CategoryKey;
  href: string;
};

type Item = { title: string; body: string };

export type ServicePage = ServiceLink & {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    /** The heading. `ink` gets the orange underline. */
    title: { before: string; ink: string; after: string };
    lede: string;
    /** "call" opens the booking calendar; "contact" jumps to the form, with this service picked. */
    cta: { kind: "call" | "contact"; label: string };
  };
  /** A real photo for the hero. Pages without one show the `glance` card. */
  image?: { src: string; alt: string; caption: string };
  glance: string[];
  pains: Item[];
  included: { eyebrow: string; title: string; lede: string; items: Item[]; footnote?: string };
  /** The middle call to action: one line in the brand's voice. */
  callout: string;
  formats?: { eyebrow: string; title: string; items: Item[] };
  steps: Item[];
  fit: { good: string[]; notFit?: string[] };
  /** Proof from his own work. `quotes` are testimonial slugs, shown word for word. */
  proof?: {
    eyebrow: string;
    title: string;
    body: string;
    list?: Item[];
    quotes?: { slug: string; line: "quote" | "pull" }[];
  };
  faqs: { q: string; a: string }[];
  related: string[];
  interest: Interest;
};

const page = (slug: string) => `${SERVICES_PATH}/${slug}`;

export const servicePages: ServicePage[] = [
  /* ---------------------------------------------------------------- Strategy */
  {
    slug: "fractional-cmo",
    name: "Fractional CMO",
    short: "A marketing leader at your table, part time.",
    icon: "handshake",
    category: "strategy",
    href: page("fractional-cmo"),
    meta: {
      title: "Fractional CMO Services | Andres Diaz",
      description:
        "Andres Diaz joins your leadership team as a part-time CMO: strategy, positioning and a growth roadmap, with AI built in. For businesses with a team but nobody directing marketing.",
    },
    hero: {
      eyebrow: "Fractional CMO",
      title: { before: "A marketing leader at your ", ink: "table", after: "." },
      lede: "You get a seasoned marketing leader on your leadership team, part time. I set the direction, lead the people and vendors doing the work, and keep everything tied to growth.",
      cta: { kind: "call", label: "Book a call with me" },
    },
    glance: [
      "A clear marketing direction",
      "One plan your whole team follows",
      "Someone accountable for marketing",
      "AI built into how marketing runs",
    ],
    pains: [
      {
        title: "Everyone's busy, nobody's steering",
        body: "Your team and vendors are all doing something. Nobody owns the plan, so it never quite adds up.",
      },
      {
        title: "Marketing lands on your desk",
        body: "You're the CEO, the sales lead and the marketing director. Marketing gets whatever time is left, which is usually none.",
      },
      {
        title: "A full-time CMO doesn't fit yet",
        body: "You need leadership level thinking, without the salary, the search and the overhead of a full-time hire.",
      },
    ],
    included: {
      eyebrow: "What's included",
      title: "Leadership, not just tactics.",
      lede: "An agency does the work. A fractional CMO decides what work is worth doing and leads the people doing it.",
      items: [
        {
          title: "Strategy and direction",
          body: "Positioning, messaging and a growth roadmap with clear priorities, so every dollar has a job.",
        },
        {
          title: "Leadership for your team",
          body: "I direct your marketing staff, agencies and freelancers so everyone works from the same plan.",
        },
        {
          title: "A seat at the leadership table",
          body: "I join your leadership meetings and bring the marketing view to the decisions that shape growth.",
        },
        {
          title: "Your customer journey",
          body: "How people find you, choose you and come back, mapped and fixed where they slip away.",
        },
        {
          title: "AI strategy built in",
          body: "Where AI saves your team time and where it shouldn't touch, decided with the same care as the rest of the plan.",
        },
        {
          title: "Reporting you can read",
          body: "A simple monthly report on what's working, what isn't and what we're doing next.",
        },
      ],
    },
    callout: "Marketing is an investment, not an expense.",
    steps: [
      { title: "We talk", body: "You walk me through the business, the team and where growth is stuck." },
      {
        title: "I learn the business",
        body: "Your numbers, your customers and your Master Brain, so the plan fits how you actually run.",
      },
      {
        title: "We set the roadmap",
        body: "Priorities for the next 90 days, an owner for each one and how we'll measure it.",
      },
      {
        title: "I lead, month after month",
        body: "Regular check-ins, direction for the team and adjustments as we learn.",
      },
    ],
    fit: {
      good: [
        "You have a team or vendors, but nobody directing marketing",
        "Growth has stalled and you're not sure why",
        "You're getting ready to scale, or to sell",
        "You want strategy and execution under one roof",
      ],
      notFit: ["You want a guaranteed revenue number"],
    },
    faqs: [
      {
        q: "How is a fractional CMO different from an agency?",
        a: "An agency does the work. A fractional CMO decides what work is worth doing, leads the people doing it and answers for the plan. With me you can have both: I lead, and my team can carry it out.",
      },
      {
        q: "How much of your time do I get?",
        a: "We set it together based on your goals and your stage, from regular strategy sessions to being part of your weekly leadership meetings.",
      },
      {
        q: "Do you replace my marketing team?",
        a: "No. I make your team more effective by giving them direction, priorities and the right tools, including AI.",
      },
      {
        q: "Can you guarantee results?",
        a: "I won't promise you specific numbers. I guarantee the strategy, the leadership and the standard of the work.",
      },
    ],
    related: ["marketing-strategy", "ai-employees", "content-video-social"],
    interest: interest.strategy,
  },
  {
    slug: "marketing-strategy",
    name: "Marketing Strategy",
    short: "A clear plan for who you serve and how you grow.",
    icon: "target",
    category: "strategy",
    href: page("marketing-strategy"),
    meta: {
      title: "Marketing Strategy for Business Owners | Andres Diaz",
      description:
        "A marketing plan built for your business: ideal customer, positioning, messaging, channels and a 90-day plan you can actually follow. From strategist Andres Diaz.",
    },
    hero: {
      eyebrow: "Marketing strategy",
      title: { before: "Stop guessing. Start with a ", ink: "plan", after: "." },
      lede: "A post here, an ad there, a website from three years ago. I help you trade random marketing for a clear plan: who you serve, what you say and where you show up.",
      cta: { kind: "call", label: "Book a call with me" },
    },
    glance: [
      "Your ideal customer, defined",
      "Messaging that sets you apart",
      "The right few channels",
      "A 90-day plan with priorities",
    ],
    pains: [
      {
        title: "Marketing without a plan",
        body: "You try what everyone else is trying, and none of it adds up to steady growth.",
      },
      {
        title: "The best kept secret in town",
        body: "Your customers love you. The people who still need you have never heard your name.",
      },
      {
        title: "Competing on price",
        body: "When people can't tell you apart, they pick the cheapest. Clear positioning changes that.",
      },
    ],
    included: {
      eyebrow: "What's included",
      title: "A plan you can act on Monday.",
      lede: "Written down, walked through with your team and built around the way your business really works.",
      items: [
        {
          title: "Ideal customer profile",
          body: "Who your best customers are, what they care about and who you should stop chasing.",
        },
        {
          title: "Positioning and messaging",
          body: "What makes you different, said in words your customers actually use.",
        },
        {
          title: "Customer journey map",
          body: "Every step from first hearing your name to sending you referrals, and where people drop off.",
        },
        {
          title: "Channel plan",
          body: "The few channels that fit your business and budget, instead of trying to be everywhere.",
        },
        {
          title: "Campaigns and launches",
          body: "Plans for new offers, seasons and services, with the message and the timing set.",
        },
        {
          title: "A 90-day plan",
          body: "Priorities, owners and simple measures, so the plan turns into action.",
        },
      ],
    },
    callout: "You don't need every channel. You need the right few, done with excellence.",
    steps: [
      { title: "We talk", body: "You tell me what's working, what isn't and where you want to be." },
      {
        title: "I dig in",
        body: "Your customers, competitors and numbers show where the real gaps are.",
      },
      {
        title: "I build the plan",
        body: "A clear call on what to fix first and what it takes. No hundred page deck.",
      },
      {
        title: "We put it to work",
        body: "Your team runs it, my team runs it, or we split it. Either way, you know what happens next.",
      },
    ],
    fit: {
      good: [
        "Your marketing feels scattered",
        "You're launching something new",
        "Referrals got you here, but they won't get you further",
        "You want a plan before you spend on ads or a new website",
      ],
    },
    proof: {
      eyebrow: "In their words",
      title: "A plan that fits your business.",
      body: "Owners from my classes at Branches in Miami-Dade, on working through strategy with me.",
      quotes: [
        { slug: "diva", line: "quote" },
        { slug: "david", line: "quote" },
      ],
    },
    faqs: [
      {
        q: "What do I actually get?",
        a: "A written strategy and a 90-day plan you can hand to your team, plus a walkthrough so everyone knows why each piece is there.",
      },
      {
        q: "Can you also carry out the plan?",
        a: "Yes. My team handles websites, content, ads and AI, or we work alongside the people you already have.",
      },
      {
        q: "How long does it take?",
        a: "It depends on the size of the business and how much research it needs. We agree on the timeline before we start.",
      },
      {
        q: "Where should I start if I'm not sure?",
        a: "Take the free 8-System Audit. It takes about three minutes and shows which part of your business is costing you the most.",
      },
    ],
    related: ["fractional-cmo", "websites-seo", "ads-lead-generation"],
    interest: interest.strategy,
  },

  /* ---------------------------------------------------------- AI implementation */
  {
    slug: "ai-employees",
    name: "AI Employees",
    short: "AI that answers, follows up and books for you.",
    icon: "bot",
    category: "ai",
    href: page("ai-employees"),
    meta: {
      title: "AI Employees for Business: Receptionist, Follow-up and More | Andres Diaz",
      description:
        "AI employees that answer missed calls, follow up with every lead, answer website chats and ask for reviews, built on your Master Brain so they sound like you.",
    },
    hero: {
      eyebrow: "AI employees",
      title: { before: "Stop losing calls to ", ink: "voicemail", after: "." },
      lede: "AI employees take the repetitive work off your team. They answer the calls you'd miss, follow up with every lead and book the appointment. Each one runs on your Master Brain, and a person checks its work.",
      cta: { kind: "call", label: "Book a call with me" },
    },
    glance: [
      "Calls answered when you can't",
      "Every lead followed up",
      "Reviews asked for, every time",
      "Hours back for you and your team",
    ],
    pains: [
      {
        title: "Missed calls, lost customers",
        body: "Your team is busy and the phone rings out. That caller won't leave a message. They'll call someone else.",
      },
      {
        title: "Leads that go cold",
        body: "Estimates go out and nobody follows up. The lead was interested. They just never heard back.",
      },
      {
        title: "Nights spent on admin",
        body: "Emails, quotes and scheduling eat the hours you should spend on the business, or at home.",
      },
    ],
    included: {
      eyebrow: "Your AI team",
      title: "Hire for the job, not the tool.",
      lede: "Each AI employee has one clear job, named by what it does for you.",
      items: [
        {
          title: "Receptionist",
          body: "Answers the calls you'd miss, handles common questions, qualifies the caller and books the appointment.",
        },
        {
          title: "Lead Follow-up",
          body: "Follows up with every new lead and every open estimate, in your voice and on schedule.",
        },
        {
          title: "Website Chat",
          body: "Answers questions and captures leads on your website, Instagram, Messenger and WhatsApp.",
        },
        {
          title: "Inbox Assistant",
          body: "Sorts and drafts email and flags what matters, so nothing important waits.",
        },
        {
          title: "Review Manager",
          body: "Asks every customer for a review and helps you answer reviews in your voice.",
        },
        {
          title: "Reactivation Agent",
          body: "Brings past customers back with timely, personal outreach.",
        },
      ],
      footnote:
        "For you and your team, too: a chief of staff, meeting notes with action items, a research analyst and a proposal writer.",
    },
    callout: "AI is an employee, and a good boss checks the work.",
    steps: [
      {
        title: "Master Brain first",
        body: "Before any AI goes live, I capture how your business sounds and runs, so your AI employee sounds like you.",
      },
      {
        title: "Find the biggest leak",
        body: "We look at the last few times it happened, time it and price it in hours and dollars. The biggest leak goes first.",
      },
      {
        title: "Build and test",
        body: "I build the AI employee, we test it on real situations, and a person reviews its work before it talks to your customers.",
      },
      {
        title: "Measure and improve",
        body: "We track hours saved, money saved and leads handled, then pick the next gap to close.",
      },
    ],
    fit: {
      good: [
        "Calls, messages or leads slip through the cracks",
        "Your team repeats the same tasks every day",
        "You tried a bot before and it didn't stick",
        "You want AI that sounds like your business",
      ],
      notFit: ["You want a cheap bot to set and forget"],
    },
    proof: {
      eyebrow: "I run on it too",
      title: "My own AI team runs my business.",
      body: "At the AI for Small Business Summit at Barry University, I walked the room through a workday with my own AI team. None of them are on payroll, and I build yours the same way.",
      list: [
        { title: "Chief of Staff", body: "A daily briefing, my calendar and email, reachable by voice note." },
        { title: "Research Analyst", body: "A morning brief on the AI news that matters to the business." },
        { title: "Project Manager", body: "Meeting notes and action items, turned into tasks." },
        { title: "Proposal Writer", body: "A voice note becomes a branded proposal draft in minutes." },
      ],
    },
    faqs: [
      {
        q: "Will it sound like a robot?",
        a: "Not when it's built on your Master Brain. Your AI employee uses your words, your services and your way of doing things.",
      },
      {
        q: "What happens when someone needs a real person?",
        a: "We set the handoff together. The AI takes the message, books the time or sends the call to the right person, based on rules you approve.",
      },
      {
        q: "I'm not a tech person. Can I still use this?",
        a: "Yes. My team and I build it, test it and keep it running, so you stay focused on the business.",
      },
      {
        q: "Which tools do you use?",
        a: "The right one for the job: voice agents for calls, chat tools for your website and DMs, and automation platforms that connect it all to the apps you already use.",
      },
    ],
    related: ["master-brain", "automations-custom-ai", "ads-lead-generation"],
    interest: interest.ai,
  },
  {
    slug: "master-brain",
    name: "Master Brain",
    short: "Teach AI how your business sounds and runs.",
    icon: "book",
    category: "ai",
    href: page("master-brain"),
    meta: {
      title: "Master Brain: Teach AI Your Business | Andres Diaz",
      description:
        "A Master Brain is one document that teaches AI your voice, values, services and customers, so every AI tool sounds like your business. Built with Andres Diaz.",
    },
    hero: {
      eyebrow: "Master Brain",
      title: { before: "Your AI should sound like ", ink: "you", after: "." },
      lede: "Most businesses that try AI end up sounding like everyone else. Your Master Brain is one document that teaches AI how your business sounds, sells and runs, so every tool you use works like it knows you.",
      cta: { kind: "call", label: "Book a call with me" },
    },
    glance: [
      "Your voice, in writing",
      "Your services and how you sell them",
      "Your ideal customer",
      "Ready for any AI tool",
    ],
    pains: [
      {
        title: "AI that sounds generic",
        body: "It works, and it quietly costs you the trust you spent years building.",
      },
      {
        title: "Starting from zero every time",
        body: "Every chat starts with explaining your business again, and the answers still miss the point.",
      },
      {
        title: "It all lives in your head",
        body: "How you talk to customers, what you'd never say, how the work gets done. None of it is written down.",
      },
    ],
    included: {
      eyebrow: "What's included",
      title: "Your business, written down.",
      lede: "The foundation of every AI system I build, and yours to keep.",
      items: [
        {
          title: "A guided intake",
          body: "About 90 questions across 15 areas of your business, so nothing important gets missed.",
        },
        {
          title: "An hour with me",
          body: "We talk through your answers together. This is where the real voice of the business comes out.",
        },
        {
          title: "Your Master Brain",
          body: "A clear document of about 20 sections: your voice, values, services, customers and how the business runs.",
        },
        {
          title: "Set up in your tools",
          body: "Loaded into the AI tools you use, so every chat, draft and AI employee starts from it.",
        },
        {
          title: "Useful beyond AI",
          body: "Use it to onboard new hires, brief vendors and keep everyone on message.",
        },
        {
          title: "Yours to keep",
          body: "It's your business on paper. Update it as you grow and every tool grows with it.",
        },
      ],
    },
    callout: "Identity first. Tools second.",
    steps: [
      { title: "You fill in the intake", body: "At your own pace. Short answers are fine." },
      { title: "We talk it through", body: "About an hour together to fill in the gaps and find your voice." },
      { title: "I write it", body: "I turn it into a clear, organized document you can read and approve." },
      {
        title: "We put it to work",
        body: "It goes into your AI tools and becomes the foundation for every AI employee I build for you.",
      },
    ],
    fit: {
      good: [
        "You use AI, but the results sound generic",
        "You're about to build AI employees",
        "You want your team to sound consistent",
        "You'd like to get what's in your head on paper",
      ],
    },
    proof: {
      eyebrow: "Where it comes from",
      title: "The foundation of everything I build.",
      body: "Every AI system I build starts with a Master Brain, including my own. I teach the method to business owners in English and Spanish, including a MasterClass for Broward International University.",
    },
    faqs: [
      {
        q: "Is it just a long prompt?",
        a: "No. It's a full picture of your business, written so both people and AI can use it. Prompts come and go. Your Master Brain stays.",
      },
      {
        q: "Which AI tools does it work with?",
        a: "The major ones, including ChatGPT, Claude and Gemini, plus the AI employees I build for you.",
      },
      {
        q: "Can I build it myself?",
        a: "Yes. My AI community has a course that walks you through it step by step. If you'd rather build it with me, that's this service.",
      },
      { q: "Who owns it?", a: "You do. It's your business, written down." },
    ],
    related: ["ai-employees", "ai-crash-course", "branding-design"],
    interest: interest.ai,
  },
  {
    slug: "automations-custom-ai",
    name: "Automations and Custom AI",
    short: "Connect your apps and build AI around how you work.",
    icon: "zap",
    category: "ai",
    href: page("automations-custom-ai"),
    meta: {
      title: "AI Automation and Custom AI Systems | Andres Diaz",
      description:
        "Automations that connect your apps, AI systems across marketing, sales and operations, and custom AI tools and dashboards built around how your business works.",
    },
    hero: {
      eyebrow: "Automations and custom AI",
      title: { before: "Let the busywork run ", ink: "itself", after: "." },
      lede: "When this happens, do that. I connect the apps you already use so leads get routed, reminders go out and your data stays in sync. When nothing off the shelf fits, I build AI around how your business works.",
      cta: { kind: "call", label: "Book a call with me" },
    },
    glance: [
      "Apps that talk to each other",
      "Follow-ups that go out on their own",
      "One system instead of ten tools",
      "Dashboards built for your business",
    ],
    pains: [
      {
        title: "Copy, paste, repeat",
        body: "The same information gets typed into three different apps, by hand, every day.",
      },
      {
        title: "Too many tools",
        body: "You pay for software nobody fully uses, and none of it talks to each other.",
      },
      {
        title: "It all depends on one person",
        body: "One person knows how it all works. When they're out, things slip.",
      },
    ],
    included: {
      eyebrow: "What I build",
      title: "Systems, not one-off tricks.",
      lede: "From a single automation to a full AI system across the business.",
      items: [
        {
          title: "Marketing and sales automations",
          body: "Lead routing, follow-up sequences, appointment reminders and review requests that run on their own.",
        },
        {
          title: "Operations automations",
          body: "Team notifications, invoice reminders, data sync and handoffs between the apps you already use.",
        },
        {
          title: "Full AI systems",
          body: "Voice, chat, automations, content and your CRM working as one system across marketing, sales and operations.",
        },
        {
          title: "Custom AI tools",
          body: "Built from scratch when nothing fits, like the white-label AI content studio I built for a client.",
        },
        {
          title: "Dashboards",
          body: "One place to see what's happening in your business, built around the numbers you care about.",
        },
        {
          title: "Tech stack review",
          body: "What to keep, what to cut and when a new tool is worth paying for.",
        },
      ],
    },
    callout: "Fix the bottleneck first. Then automate it.",
    steps: [
      {
        title: "Map how the work flows",
        body: "We walk through a process step by step and find where time and money leak.",
      },
      {
        title: "Make it work by hand",
        body: "A process should run cleanly by hand before it runs on its own. We tighten it up first.",
      },
      { title: "Build and connect", body: "I build it, connect your apps and test it on real work." },
      {
        title: "Hand off and improve",
        body: "You get a simple walkthrough, and we keep improving it as the business changes.",
      },
    ],
    fit: {
      good: [
        "Your team retypes the same data every day",
        "You pay for tools that don't talk to each other",
        "You've outgrown spreadsheets and sticky notes",
        "You need something built for how you work",
      ],
    },
    proof: {
      eyebrow: "Built here first",
      title: "I run my business on what I build.",
      body: "My own business runs on a custom dashboard I built: tasks, meeting notes, a daily AI news brief, a proposal writer and a content studio, plus a voice assistant that keeps my day on track. Clients get the same care.",
    },
    faqs: [
      {
        q: "Which tools do you work with?",
        a: "The ones you already use where possible. I connect apps with platforms like Make and Zapier, and build custom tools when it makes sense.",
      },
      {
        q: "Do I need to switch software?",
        a: "Usually not. The goal is to make your current tools work together, and only add something new when it clearly pays for itself.",
      },
      {
        q: "What if something breaks?",
        a: "We agree on support up front, and every build comes with a walkthrough so your team knows how it works.",
      },
    ],
    related: ["ai-employees", "master-brain", "fractional-cmo"],
    interest: interest.ai,
  },

  /* --------------------------------------------------------------- Marketing */
  {
    slug: "websites-seo",
    name: "Websites, SEO and AI Search",
    short: "Get found on Google and in AI answers.",
    icon: "globe",
    category: "marketing",
    href: page("websites-seo"),
    meta: {
      title: "Websites, SEO and AI Search (GEO) | Andres Diaz",
      description:
        "Strategy-led websites and landing pages built to turn visitors into customers, plus SEO and AI search optimization so you show up on Google and in AI answers.",
    },
    hero: {
      eyebrow: "Websites, SEO and AI search",
      title: { before: "Be found. Then be ", ink: "chosen", after: "." },
      lede: "Your website is often where people decide whether to trust you. I build sites that make that decision easy, and I make sure people can find you on Google and in AI answers.",
      cta: { kind: "call", label: "Book a call with me" },
    },
    glance: ["A site built to convert", "Found in local search", "Seen in AI answers", "Fast on every phone"],
    pains: [
      {
        title: "A website from three years ago",
        body: "It looks dated, loads slowly and doesn't explain what you do in the first few seconds.",
      },
      {
        title: "Invisible on Google",
        body: "People search for exactly what you offer and find your competitors instead.",
      },
      {
        title: "Missing from AI answers",
        body: "People now ask ChatGPT and Google's AI for recommendations. If AI doesn't know you, it can't recommend you.",
      },
    ],
    included: {
      eyebrow: "What's included",
      title: "Built to be found and chosen.",
      lede: "Strategy first, then words, then design, on a modern stack that's fast and easy to update.",
      items: [
        {
          title: "Websites",
          body: "Custom, strategy-led sites built around what your customers need to know before they reach out.",
        },
        {
          title: "Landing pages",
          body: "Focused pages for campaigns, offers and events, built to turn clicks into calls.",
        },
        {
          title: "SEO",
          body: "On-page, technical and local SEO, keyword research and links, so the right people find you.",
        },
        {
          title: "AI search (GEO)",
          body: "Content and structure that help AI tools understand your business and recommend it.",
        },
        {
          title: "Copy that sounds like you",
          body: "Written from your Master Brain, so the site sounds like your business, not a template.",
        },
        {
          title: "Lead capture",
          body: "Forms, booking and chat connected to your follow-up, so every inquiry gets an answer.",
        },
      ],
    },
    callout: "You built a great business. Make it easy to find.",
    steps: [
      { title: "Plan before pixels", body: "Who the site is for, what they need to see and what you want them to do." },
      { title: "Write and design", body: "Copy first, then design, so the words and the look work together." },
      { title: "Build and launch", body: "A fast, modern site that's easy to update, checked on phones and computers." },
      { title: "Grow visibility", body: "SEO and AI search work keeps you showing up, month after month." },
    ],
    fit: {
      good: [
        "Your site is out of date or hard to update",
        "You don't show up in local search",
        "You're launching a new business or offer",
        "You want to show up in AI answers",
      ],
    },
    proof: {
      eyebrow: "Built the same way",
      title: "You're looking at an example.",
      body: "This site runs on the same modern stack I use for clients: fast on every phone, easy to update and marked up so search engines and AI tools can read it.",
    },
    faqs: [
      {
        q: "Can you work with my current website?",
        a: "Sometimes the right move is to improve what you have, and sometimes it's to rebuild. I'll tell you honestly which one makes sense.",
      },
      {
        q: "What is AI search, or GEO?",
        a: "Generative Engine Optimization. It's the work that helps AI tools like ChatGPT and Google's AI answers understand your business and recommend it.",
      },
      {
        q: "Will I be able to update the site myself?",
        a: "Yes. We set it up so simple changes don't need a developer, and my team is there for the bigger ones.",
      },
      {
        q: "How long does a website take?",
        a: "It depends on the size and scope. We agree on a timeline before we start.",
      },
    ],
    related: ["branding-design", "content-video-social", "ads-lead-generation"],
    interest: interest.web,
  },
  {
    slug: "content-video-social",
    name: "Content, Video and Social",
    short: "Show up consistently, without doing it all yourself.",
    icon: "camera",
    category: "marketing",
    href: page("content-video-social"),
    meta: {
      title: "Content, Video and Social Media for Business Owners | Andres Diaz",
      description:
        "Content strategy, video, photo, AI-powered content and social media management, plus personal brand building for owners. Made by a team that sounds like you.",
    },
    hero: {
      eyebrow: "Content, video and social",
      title: { before: "Show up without burning ", ink: "out", after: "." },
      lede: "People buy from businesses they know and trust, and content is how they get to know you. My team plans it, makes it and posts it, so you show up consistently without it taking over your week.",
      cta: { kind: "call", label: "Book a call with me" },
    },
    glance: [
      "A content plan and calendar",
      "Video, photo and graphics",
      "Posting and engagement handled",
      "A personal brand people trust",
    ],
    pains: [
      {
        title: "Posting only when there's time",
        body: "Which means almost never. Then a month goes by and your feed looks abandoned.",
      },
      {
        title: "Content that doesn't sound like you",
        body: "Generic captions and stock photos make you look like everyone else.",
      },
      {
        title: "Views, but no customers",
        body: "Content that gets likes but never turns into calls or sales.",
      },
    ],
    included: {
      eyebrow: "What's included",
      title: "Content that turns into business.",
      lede: "Planned around your goals, made by my team and approved by you before it goes out.",
      items: [
        { title: "Content strategy", body: "What to post, where and why, tied to your plan and the customers you want." },
        {
          title: "Video and photo",
          body: "Short videos, editing, photography and motion graphics, including AI-enhanced editing.",
        },
        {
          title: "AI-powered content",
          body: "AI images, video, avatars and voice, made with care and labeled when it matters.",
        },
        {
          title: "Social media management",
          body: "Create, schedule, post, engage and report, so your accounts stay active.",
        },
        {
          title: "Personal brand",
          body: "For owners and leaders who want to be known as a trusted voice in their space.",
        },
        { title: "Copywriting", body: "Captions, emails, scripts and pages written in your voice." },
      ],
    },
    callout: "Get more people to know you, trust you, and do business with you.",
    steps: [
      { title: "Find your voice", body: "We start with your Master Brain and the customers you want to reach." },
      { title: "Plan the calendar", body: "Themes, formats and a posting rhythm you can keep." },
      {
        title: "Create and post",
        body: "My team films, edits, designs and writes. You approve before anything goes out.",
      },
      { title: "Learn and adjust", body: "Each month we look at what's working and do more of it." },
    ],
    fit: {
      good: [
        "Your social accounts are quiet or inconsistent",
        "You want to be the face of your brand",
        "You have stories to tell but no time to tell them",
        "You want content that turns into business",
      ],
    },
    faqs: [
      {
        q: "Do I have to be on camera?",
        a: "Not always, but it helps. People connect with people. We make it as easy as possible and mix in other formats.",
      },
      {
        q: "Will you use AI to make my content?",
        a: "Where it helps. AI speeds up editing, images and ideas, and a person reviews everything. Nothing is posted without your approval.",
      },
      {
        q: "Which platforms do you cover?",
        a: "Wherever your customers are. Instagram, Facebook, LinkedIn, TikTok and YouTube are the most common.",
      },
    ],
    related: ["branding-design", "ads-lead-generation", "websites-seo"],
    interest: interest.marketing,
  },
  {
    slug: "ads-lead-generation",
    name: "Ads and Lead Generation",
    short: "Ads, funnels and follow-up that turn clicks into customers.",
    icon: "megaphone",
    category: "marketing",
    href: page("ads-lead-generation"),
    meta: {
      title: "Paid Ads, Funnels and Lead Generation | Andres Diaz",
      description:
        "Google, Meta, LinkedIn and TikTok ads, funnels, and email and text marketing, connected to fast follow-up so more of your leads become customers.",
    },
    hero: {
      eyebrow: "Ads and lead generation",
      title: { before: "Turn clicks into ", ink: "customers", after: "." },
      lede: "Ads can bring people to your door. What happens next decides whether they buy. I build campaigns, funnels and follow-up as one system, so you're not paying for leads that go cold.",
      cta: { kind: "call", label: "Book a call with me" },
    },
    glance: [
      "Ads on the right platforms",
      "Funnels that capture leads",
      "Fast, automatic follow-up",
      "Email and text that bring people back",
    ],
    pains: [
      {
        title: "Ads with nothing to show",
        body: "Money goes out every month, and you can't tell what it brought in.",
      },
      {
        title: "Leads that never hear back",
        body: "More leads on top of slow follow-up is pouring water into a leaky bucket.",
      },
      {
        title: "One-and-done customers",
        body: "People buy once and you never reach them again.",
      },
    ],
    included: {
      eyebrow: "What's included",
      title: "One system, from ad to sale.",
      lede: "Every piece connected, so you can see what's working and put more behind it.",
      items: [
        {
          title: "Paid ads",
          body: "Google, Meta, LinkedIn and TikTok campaigns, written and targeted for the customers you want.",
        },
        {
          title: "Funnels and landing pages",
          body: "A clear path from ad to sign-up to booked call, with nothing in the way.",
        },
        {
          title: "Lead follow-up",
          body: "Every lead gets a fast, personal reply, often from an AI employee, so interest doesn't cool off.",
        },
        {
          title: "Email and text marketing",
          body: "Nurture, reactivation and campaign messages that sound like your business.",
        },
        {
          title: "CRM pipelines",
          body: "Every lead tracked from first click to sale, so you know what's working.",
        },
        {
          title: "Chat and DM flows",
          body: "Automated conversations on Instagram, Messenger and your website that qualify and book.",
        },
      ],
    },
    callout: "Fix response before you buy more leads.",
    steps: [
      {
        title: "Fix response first",
        body: "Before we buy more leads, we make sure the ones you get hear back fast.",
      },
      {
        title: "Build the path",
        body: "Offer, landing page, follow-up and tracking, set up before the first dollar is spent.",
      },
      { title: "Launch and test", body: "Start focused, test messages and audiences, and keep what works." },
      {
        title: "Report and grow",
        body: "Clear reporting on leads, cost and sales, then more budget only where it pays off.",
      },
    ],
    fit: {
      good: [
        "You're ready to invest in ads",
        "You've run ads before and couldn't tell if they worked",
        "Leads come in but don't turn into sales",
        "You have past customers you never contact",
      ],
      notFit: ["You want guaranteed leads"],
    },
    faqs: [
      {
        q: "How much should I spend on ads?",
        a: "It depends on your goals, your market and what a customer is worth to you. We set a budget together and start focused.",
      },
      {
        q: "Do you guarantee leads?",
        a: "No. I guarantee a well-built system and honest reporting, and we adjust based on what the numbers show.",
      },
      {
        q: "Which platforms should I be on?",
        a: "The ones your customers use. For most local businesses that starts with Google and Meta, and we pick based on your market.",
      },
    ],
    related: ["ai-employees", "websites-seo", "marketing-strategy"],
    interest: interest.marketing,
  },
  {
    slug: "branding-design",
    name: "Branding and Design",
    short: "A brand that looks as good as the work you do.",
    icon: "palette",
    category: "marketing",
    href: page("branding-design"),
    meta: {
      title: "Branding and Design for Growing Businesses | Andres Diaz",
      description:
        "Brand strategy, logo, colors, typography and guidelines, plus decks, collateral, social graphics and print. A brand that looks as good as the work you do.",
    },
    hero: {
      eyebrow: "Branding and design",
      title: { before: "Look as good as ", ink: "you are", after: "." },
      lede: "If your brand looks homemade, people assume the work is too. I help you build a brand that matches the quality of what you deliver and stays consistent everywhere it shows up.",
      cta: { kind: "call", label: "Book a call with me" },
    },
    glance: ["A brand strategy", "Logo, colors and type", "Brand guidelines", "Every piece you need"],
    pains: [
      {
        title: "A logo from the early days",
        body: "It got you started. It doesn't match the business you've built since.",
      },
      {
        title: "Every piece looks different",
        body: "Your website, cards, posts and signs look like they came from different companies.",
      },
      {
        title: "Hard to say what makes you different",
        body: "When the brand isn't clear, the message isn't either.",
      },
    ],
    included: {
      eyebrow: "What's included",
      title: "A brand you're proud to hand out.",
      lede: "Strategy before design, so the look means something.",
      items: [
        {
          title: "Brand strategy",
          body: "Who you are, who you serve and how you want to be known, decided before any design starts.",
        },
        {
          title: "Visual identity",
          body: "Logo, color palette and typography that fit your business and your customers.",
        },
        { title: "Brand guidelines", body: "Simple rules so your team and vendors keep everything consistent." },
        {
          title: "Messaging and voice",
          body: "Taglines, key messages and the words you use, captured in your Master Brain.",
        },
        { title: "Decks and sales materials", body: "Presentations, one-pagers, proposals and brochures." },
        { title: "Social and print", body: "Social graphics, templates, signs and print pieces that all match." },
      ],
    },
    callout: "People decide how they feel about you before you say a word.",
    steps: [
      { title: "Discover", body: "Your story, your customers and your competition." },
      { title: "Define", body: "The strategy and the feeling the brand should give." },
      { title: "Design", body: "Identity options, refined together until it feels right." },
      { title: "Roll it out", body: "Guidelines, templates and the first pieces, ready to use." },
    ],
    fit: {
      good: [
        "You've outgrown your logo",
        "Your materials look inconsistent",
        "You're launching or repositioning",
        "You're preparing the business to sell",
      ],
    },
    faqs: [
      {
        q: "Do I need a full rebrand?",
        a: "Not always. Sometimes a refresh and clear guidelines are enough. I'll tell you honestly what your business needs.",
      },
      { q: "Will I own the files?", a: "Yes. You get your logo and brand files to use anywhere." },
      {
        q: "Can you design just one piece, like a deck or a flyer?",
        a: "Yes. Single projects are welcome, and they're a good way to start working together.",
      },
    ],
    related: ["websites-seo", "content-video-social", "marketing-strategy"],
    interest: interest.web,
  },

  /* ------------------------------------------------------------- AI education */
  {
    slug: "ai-crash-course",
    name: "AI at the Table",
    short: "A hands-on AI crash course, in a small group or one on one.",
    icon: "users",
    category: "education",
    href: page("ai-crash-course"),
    meta: {
      title: "AI at the Table: A Hands-On AI Crash Course | Andres Diaz",
      description:
        "A hands-on AI crash course for business owners and teams, in a small group, one on one or at your business. Clear the fear, set up your tools and leave with your own Master Brain.",
    },
    hero: {
      eyebrow: "Hands-on AI crash course",
      title: { before: "AI at the ", ink: "Table", after: "." },
      lede: "A hands-on crash course for owners who want to use AI, not just hear about it. Bring your laptop. We sit down together, set up your tools and build real work for your business.",
      cta: { kind: "contact", label: "Request a seat" },
    },
    image: {
      src: "/services/hands-on.jpg",
      alt: "Andres Diaz working with a business owner at her laptop during an AI class",
      caption: "Hands-on AI with business owners at Branches, Miami-Dade",
    },
    glance: [
      "Your AI tool, set up right",
      "Your own Master Brain",
      "Three real wins, done",
      "A 30-day plan",
    ],
    pains: [
      {
        title: "Everyone says use AI",
        body: "Nobody has sat down with you and shown you what it does for a business like yours.",
      },
      {
        title: "Too many tools",
        body: "ChatGPT, Claude, Gemini and a new app every week. You don't know where to start.",
      },
      {
        title: "A little afraid of it",
        body: "What's safe to put in? Will it replace people? Is it even worth the time?",
      },
    ],
    included: {
      eyebrow: "What we cover",
      title: "You leave with it built.",
      lede: "Not a lecture. We work on your business, on your laptop, and you walk out with real work done.",
      items: [
        { title: "Clear the fear", body: "What AI is good at, what it isn't and what never goes into it." },
        { title: "What to focus on", body: "The few tools and uses that matter for your business, and what to ignore." },
        { title: "One tool, set up right", body: "Your AI account set up properly, with your projects and settings in place." },
        { title: "Build your Master Brain", body: "Your business on paper, so AI starts sounding like you." },
        { title: "Three real wins", body: "An email, a post and a follow-up, done on your own business before you leave." },
        {
          title: "Organize and keep going",
          body: "Folders, notes, a 15-minute daily AI routine and a 30-day plan.",
        },
      ],
    },
    callout: "Bring your laptop. Leave with it built.",
    formats: {
      eyebrow: "Pick your seat",
      title: "Three ways to sit down.",
      items: [
        {
          title: "Small group",
          body: "4 to 6 owners around one table for about three hours, in South Florida. You learn from each other, too.",
        },
        {
          title: "One on one",
          body: "Just you, at your pace, on your business. In person or online.",
        },
        {
          title: "Your team",
          body: "At your business, for you and your staff, built around the work your team does every day.",
        },
      ],
    },
    steps: [
      { title: "Request a seat", body: "Tell me a little about you and which format fits." },
      { title: "A quick call", body: "We confirm the date and what you want to walk away with." },
      { title: "Bring your laptop", body: "We sit down and build, step by step." },
      {
        title: "Keep going",
        body: "You leave with a 30-day plan, and my AI community is there when you want more.",
      },
    ],
    fit: {
      good: [
        "You're new to AI or stuck at the basics",
        "You learn best by doing",
        "You want your team using AI the same way",
        "You'd rather have a guide than another video",
      ],
    },
    proof: {
      eyebrow: "From the classroom",
      title: "Owners who were afraid of tech, using AI.",
      body: "I teach AI to small business owners at Branches in Miami-Dade. Here's what they say.",
      quotes: [
        { slug: "steve", line: "quote" },
        { slug: "donna", line: "quote" },
        { slug: "audrey", line: "quote" },
      ],
    },
    faqs: [
      {
        q: "Do I need to know anything about AI?",
        a: "No. We start from where you are. It's built for beginners and for people who've only scratched the surface.",
      },
      {
        q: "What do I need to bring?",
        a: "Your laptop, your phone and a real task from your business you'd like help with.",
      },
      {
        q: "Which AI tool will we use?",
        a: "The one that fits you best. Most owners start with ChatGPT, Claude or Gemini.",
      },
      { q: "Can we do it in Spanish?", a: "Yes. Sessions are available in English or Spanish." },
      {
        q: "How is this different from your AI community?",
        a: "The community is self-paced, with courses and live calls. This is a sit-down session where we build together, face to face.",
      },
    ],
    related: ["master-brain", "community", "speaking"],
    interest: interest.crashCourse,
  },
  {
    slug: "speaking",
    name: "Speaking and Workshops",
    short: "Talks and workshops that make AI simple, in English or Spanish.",
    icon: "monitor",
    category: "education",
    href: page("speaking"),
    meta: {
      title: "AI Speaker for Business Events: Keynotes and Workshops | Andres Diaz",
      description:
        "Keynotes, workshops, webinars and MasterClasses on AI and marketing for business owners, in English or Spanish. Plain language and real demos of AI at work.",
    },
    hero: {
      eyebrow: "Speaking and workshops",
      title: { before: "Make AI simple for your ", ink: "audience", after: "." },
      lede: "Keynotes, workshops and MasterClasses for business groups, events and teams, in English or Spanish. Always plain language, built around real demos of AI at work.",
      cta: { kind: "contact", label: "Invite me to speak" },
    },
    image: {
      src: "/services/speaking.jpg",
      alt: "Andres Diaz teaching a class on selling with AI",
      caption: "Teaching AI for sales at Branches, Miami-Dade",
    },
    glance: ["Plain language", "Live demos", "English or Spanish", "Takeaways people use"],
    pains: [
      {
        title: "AI talks that go over heads",
        body: "Too technical or too much hype, and the room leaves with nothing they can use.",
      },
      {
        title: "An audience that's nervous about AI",
        body: "Many owners feel behind. They need someone who meets them where they are.",
      },
      {
        title: "A bilingual room",
        body: "Your members speak English and Spanish, and most speakers only reach half of them.",
      },
    ],
    included: {
      eyebrow: "Talks I give",
      title: "Practical, plain and live.",
      lede: "Every talk is tailored to the room. These are the ones I'm asked for most.",
      items: [
        {
          title: "Building Your First AI Employee",
          body: "A workday with my own AI team, and how any business can hire its first AI employee.",
        },
        {
          title: "Identity First, Tools Second",
          body: "Why AI sounds generic and how a Master Brain fixes it. Given as a MasterClass in Spanish.",
        },
        {
          title: "Sell It Like You Mean It",
          body: "Practicing sales conversations and handling objections with AI, live in the room.",
        },
        {
          title: "Marketing Is an Investment",
          body: "Why marketing and sales are the engines of a business, not overhead, and how AI adds fuel.",
        },
      ],
    },
    callout: "AI is a force multiplier, not a replacement for human connection.",
    formats: {
      eyebrow: "Formats",
      title: "Fit for the room.",
      items: [
        { title: "Keynotes and breakouts", body: "For conferences, summits, expos and member events." },
        { title: "Workshops and classes", body: "Hands-on sessions where people use AI on their own business." },
        { title: "Webinars and MasterClasses", body: "Online sessions for members, clients or students." },
      ],
    },
    steps: [
      { title: "Tell me about your event", body: "Audience, date, format and what you want people to leave with." },
      { title: "We shape the talk", body: "I tailor the topic, examples and language to your audience." },
      { title: "I show up and deliver", body: "Live demos, plain language and takeaways people use the next day." },
      {
        title: "Keep the momentum",
        body: "A follow-up page with the slides and tools can stay with your audience after the event.",
      },
    ],
    fit: {
      good: [
        "Business associations and chambers",
        "Conferences, summits and expos",
        "Universities and entrepreneur programs",
        "Companies training their teams on AI",
      ],
    },
    proof: {
      eyebrow: "Where I've spoken",
      title: "From summit stages to classrooms.",
      body: "A few of the rooms I've taught in.",
      list: [
        {
          title: "AI for Small Business Summit and Expo",
          body: "Barry University, September 2026. \"Building Your First AI Employee.\"",
        },
        {
          title: "Broward International University",
          body: "December 2026. A MasterClass in Spanish: \"Identidad primero, herramientas después.\"",
        },
        {
          title: "Branches micro business program",
          body: "Miami-Dade. Ongoing AI classes for small business owners.",
        },
        { title: "BNI and local business groups", body: "Presentations and workshops across South Florida." },
      ],
      quotes: [{ slug: "steve", line: "pull" }],
    },
    faqs: [
      { q: "Do you speak in Spanish?", a: "Yes. I'm fully bilingual and give talks and classes in English or Spanish." },
      {
        q: "Can you tailor the talk to our industry?",
        a: "Yes. I use examples from your audience's world, so the ideas land.",
      },
      {
        q: "Where are you based?",
        a: "South Florida. Ask me about events outside the area, and online sessions work anywhere.",
      },
      {
        q: "What do you need from us?",
        a: "A screen, a microphone and a good internet connection for live demos. I'll send the details once we confirm.",
      },
    ],
    related: ["ai-crash-course", "community", "master-brain"],
    interest: interest.speaking,
  },
];

/** The Skool community has its own page at /education, so it's a link, not a service page. */
export const communityLink: ServiceLink = {
  slug: "community",
  name: "The AI Community",
  short: "Courses, live calls and owners learning AI together.",
  icon: "heart",
  category: "education",
  href: "/education",
};

/** Every service in menu order, grouped by category. */
export const serviceLinks: ServiceLink[] = [...servicePages, communityLink].map(
  ({ slug, name, short, icon, category, href }) => ({ slug, name, short, icon, category, href }),
);

export function servicesIn(category: CategoryKey) {
  return serviceLinks.filter((s) => s.category === category);
}

export function findServiceLink(slug: string) {
  return serviceLinks.find((s) => s.slug === slug);
}

export function findServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}

export function categoryOf(key: CategoryKey) {
  return categories.find((c) => c.key === key)!;
}

/** The /services overview. */
export const overview = {
  meta: {
    title: "Services | Strategy, Marketing and AI | Andres Diaz",
    description:
      "Everything Andres Diaz and The Creative Strategist do: marketing strategy and fractional CMO leadership, AI employees and automations, websites, content and ads, and hands-on AI training.",
  },
  hero: {
    eyebrow: "Services",
    title: { before: "Less busywork. ", ink: "More business", after: "." },
    lede: "I'm a strategist first. I build the plan, my team runs the marketing, and AI takes the busywork off your plate. Start with one service or bring them all together.",
  },
  unsure: {
    eyebrow: "Not sure where to start?",
    title: "Find your biggest gap first.",
    lede: "The free 8-System Audit takes about three minutes and shows what's costing you the most. Or skip it and talk to me directly.",
  },
};
