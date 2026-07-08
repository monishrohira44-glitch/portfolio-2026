export type ProjectMedia = {
  /** 2-3 screenshots, ordered; first is the lead frame */
  images: string[];
  /** optional loop video — takes focus once loaded */
  video?: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  credits: string;
  role: string;
  year: string;
  status: string;
  metric: string;
  summary: string;
  /** editorial: the problem space, in the founder's own words */
  problem?: string;
  /** editorial: the product vision, in the founder's own words */
  vision?: string;
  highlights: string[];
  stack: string[];
  link?: string;
  kind: "side" | "venture";
  palette: { from: string; to: string; ink: string };
  /** real assets; gradient poster is the fallback when absent */
  media?: ProjectMedia;
};

export const projects: Project[] = [
  {
    slug: "googlemapp",
    index: "01",
    title: "GoogleMapp",
    category: "Food Discovery // AI Pipeline",
    credits: "Apify // Claude Code // Replit",
    role: "Product & Build",
    year: "2025",
    status: "Live build",
    metric: "~60% less discovery effort",
    summary:
      "An AI-powered user research pipeline for restaurant discovery. Persona-driven reviews replace unstructured 4.2-star averages. Discovery matched to dietary, budget and spice preferences.",
    highlights: [
      "Cut product discovery effort by ~60%, shrinking typical discovery sprints from 2 weeks to under 5 days.",
      "Large-scale review scraping via Apify, refined and prioritised by Claude into high-impact user problems.",
      "Insight from user interviews: people don't need more reviews, they need reviews from someone like them.",
    ],
    stack: ["Apify", "Claude Code", "Replit", "Expo"],
    link: "https://googlemapp.replit.app/",
    kind: "side",
    palette: { from: "#1c3a2a", to: "#79b791", ink: "#eef3ea" },
    media: {
      images: [
        "/projects/googlemapp/01-discovery.png",
        "/projects/googlemapp/02-map.png",
        "/projects/googlemapp/03-persona.png",
      ],
    },
  },
  {
    slug: "romo",
    index: "02",
    title: "ROMO",
    category: "Job Search // RAG Agent",
    credits: "Claude Code // Vercel",
    role: "Product & Build",
    year: "2025",
    status: "Shipped",
    metric: "Agentic teammate",
    summary:
      "An AI job-search teammate built on RAG. ROMO learns which resume version was used for each application and its outcome, then plays the role of an HR reviewer, comparing your resume against the job's ATS score.",
    highlights: [
      "RAG-based memory of resume versions and application results. The agent gets sharper with every application.",
      "Simulates an HR screen: ATS-style match scoring of resume vs. job description before you hit apply.",
      "Built end-to-end with Claude Code and deployed on Vercel.",
    ],
    stack: ["Claude Code", "RAG", "Vercel"],
    kind: "side",
    palette: { from: "#2b2440", to: "#8f7bd8", ink: "#efeaff" },
    media: {
      images: [
        "/projects/romo/01-digest.png",
        "/projects/romo/02-resume.png",
        "/projects/romo/03-health.png",
      ],
    },
  },
  {
    slug: "ladder-ai",
    index: "03",
    title: "Ladder AI",
    category: "AI Fluency // Onboarding",
    credits: "Claude Code // Replit",
    role: "Product & Build",
    year: "2025",
    status: "Functional MVP",
    metric: "MVP in under 3 weeks",
    summary:
      "An AI-fluency onboarding app for non-technical users. A 5-stage learning journey across Basic, Medium and Pro that turns AI curiosity into working skill, one topic at a time.",
    highlights: [
      "Reached a functional MVP in under 3 weeks using Claude Code + Replit.",
      "Designed a 5-stage learning journey with every topic targeting non-technical users.",
      "Onboarding built around progression mechanics, not documentation dumps.",
    ],
    stack: ["Claude Code", "Replit", "Expo"],
    link: "https://ladderai.replit.app/",
    kind: "side",
    palette: { from: "#4a3208", to: "#e8b53a", ink: "#fdf6e3" },
    media: {
      images: [
        "/projects/ladder-ai/01-learn.png",
        "/projects/ladder-ai/02-summaries.png",
        "/projects/ladder-ai/03-profile.png",
      ],
    },
  },
  {
    slug: "google-pay",
    index: "04",
    title: "Google Pay",
    category: "Fintech // Feature Concept",
    credits: "Claude // Google AI Studio // Stitch",
    role: "Product & Prototype",
    year: "2025",
    status: "Prototype",
    metric: "Savings & investment nudges",
    summary:
      "A feature enhancement concept for Google Pay: tag expenditure into categories, understand spend against a set budget, and surface savings and investment nudges built for Indian consumers.",
    highlights: [
      "Expense tagging that turns raw UPI history into budget-aware categories.",
      "Nudge engine concept that converts surplus detection into savings and investment prompts.",
      "Prototyped with Claude + Google AI Studio, screens designed in Stitch.",
    ],
    stack: ["Claude", "Google AI Studio", "Stitch"],
    link: "https://ai.studio/apps/cda34f4e-c61b-4764-9101-7944989f7dda",
    kind: "side",
    palette: { from: "#0d2b45", to: "#4a90d9", ink: "#e8f1fb" },
    media: {
      images: [
        "/projects/google-pay/01-menu.png",
        "/projects/google-pay/02-budget.png",
        "/projects/google-pay/03-insights.png",
      ],
    },
  },
  {
    slug: "badminton-3d",
    index: "05",
    title: "Badminton 3D",
    category: "SportsTech // Simulator",
    credits: "Claude Code // V0 // Replit",
    role: "Product & Build",
    year: "2025",
    status: "Live build",
    metric: "3D learning simulator",
    summary:
      "A 3D badminton simulator that helps beginners and intermediate players learn from simulated professional movement, paired with curated educational videos.",
    highlights: [
      "RAG-based agentic workflow simulating professional badminton player movement.",
      "Court, trajectory and footwork rendered in-browser, no install required.",
      "Learning layer pairs the simulator with professional educational videos.",
    ],
    stack: ["Claude Code", "V0", "Replit", "3D"],
    link: "https://badminton-3d-simulator.replit.app/",
    kind: "side",
    palette: { from: "#3a1010", to: "#d84a4a", ink: "#fdeaea" },
    media: {
      images: [
        "/projects/badminton-3d/01-court.png",
        "/projects/badminton-3d/02-cross-drive.png",
        "/projects/badminton-3d/03-flat-drive.png",
      ],
    },
  },
  {
    slug: "zodiac",
    index: "06",
    title: "Zodiac",
    category: "HealthTech // Group Therapy",
    credits: "Founder // Product Lead",
    role: "Founder & Product Lead",
    year: "2024",
    status: "Venture",
    metric: "+25% session adoption",
    summary:
      "A B2C group-therapy platform built on positive behavioural reinforcement. Thirty-plus user interviews with therapists and patients, synthesised into an ICE-scored backlog.",
    problem:
      "Mental healthcare today is largely reactive, expensive, and stigmatized, while social platforms prioritize engagement over genuine human connection. Zodiac reimagines emotional wellbeing as a community experience by matching individuals based on complementary strengths and challenges, facilitating professionally moderated group conversations, and helping lasting support networks emerge organically. By making connection the primary value proposition, Zodiac lowers the barrier to emotional support and enables preventive mental wellness at scale.",
    vision:
      "Create a social platform where emotional wellbeing is a natural outcome of meaningful human connection, not the reason users join. Instead of asking people to join a mental health app, Zodiac invites them into carefully curated social groups where individuals with complementary strengths and challenges support one another under professional guidance. Mental health becomes a byproduct of belonging.",
    highlights: [
      "30+ interviews drove 3 clinical feedback cycles and a 25% improvement in session adoption rate.",
      "Dual-sided tiered subscriptions: 3 pricing tiers for therapists, 2 for patients.",
      "Cohort-based churn modelling targeting <8% monthly churn at steady state; each feedback cycle cut therapist onboarding friction by ~15%.",
    ],
    stack: ["User Research", "ICE", "Cohort Analysis", "Pricing"],
    kind: "venture",
    palette: { from: "#12303b", to: "#54a8a0", ink: "#e8f6f3" },
  },
  {
    slug: "60-degree-celsius",
    index: "07",
    title: "60° Celsius",
    category: "F&B SaaS // Marketplace",
    credits: "Founder // Product Lead",
    role: "Founder & Product Lead",
    year: "2023",
    status: "Venture",
    metric: "Uncontested quadrant found",
    summary:
      "A dual-sided F&B discovery platform. Market research across 10+ platforms and a 2×2 competitive map of 7 players uncovered an uncontested 'social + informed discovery' quadrant.",
    problem:
      "Existing food discovery platforms optimize for visibility, not relevance. Restaurants spend heavily on influencer marketing without measurable ROI, while consumers rely on generic ratings that ignore individual taste and cultural preferences. 60 Degree Celsius bridges this gap by enabling restaurants to own their marketing through first-party customer intelligence and helping diners discover the right dishes through personalized, culturally contextual recommendations, reducing marketing waste and eliminating trial-and-error in food discovery.",
    vision:
      "Create a two-sided discovery platform where restaurants become their own marketing engine while customers discover food through people with similar tastes, cultural backgrounds, and eating preferences.",
    highlights: [
      "Identified Google (62%), Facebook (52%) and YouTube (46%) as the top-3 F&B discovery channels from primary survey data. This shaped the GTM channel strategy.",
      "Dual-sided subscription model: 3 merchant tiers, 2 consumer tiers, monetisation aligned to engagement milestones.",
      "North-star metric: weekly active discovery sessions, with OKRs targeting 20% MoM growth for new listings.",
    ],
    stack: ["2×2 Mapping", "GTM", "OKR", "Pricing"],
    kind: "venture",
    palette: { from: "#402508", to: "#e07b2a", ink: "#fdf1e4" },
  },
  {
    slug: "indikate",
    index: "08",
    title: "Indikate",
    category: "EV Mobility // Marketplace",
    credits: "Founder // Product Lead",
    role: "Founder & Product Lead",
    year: "2021 / 2022",
    status: "Venture",
    metric: "+18% driver adoption",
    summary:
      "A B2B2C EV ride-hailing segment built around driver ownership economics, carbon-neutral travel and depreciation-based resale.",
    problem:
      "Existing ride-hailing ecosystems optimize for platform profitability, not driver wealth creation. Drivers bear the burden of vehicle ownership while facing volatile earnings and uncertain resale value. Indikate reimagines EV ownership by introducing a kilometre-based asset lifecycle where drivers can continuously access newer vehicles, avoid unpredictable depreciation, and exit ownership through transparent auction-backed resale pricing.",
    vision:
      "Indikate aimed to create a driver-first EV ownership ecosystem where a driver's biggest asset, the vehicle, worked in their favor instead of against them.",
    highlights: [
      "50+ driver and fleet-owner interviews synthesised into TAM/SAM/SOM analysis and an investor-ready pitch deck.",
      "Private travel collectives feature improved driver adoption by ~18% on 3-month cohort tracking.",
      "Post-mortem covering driver acquisition economics, gaps vs. Blu-Smart and Ola Electric, and 5 actionable pivots.",
    ],
    stack: ["Stakeholder Research", "TAM/SAM/SOM", "Pitch", "Cohorts"],
    kind: "venture",
    palette: { from: "#101828", to: "#5f7adb", ink: "#e9edfb" },
  },
];

export const journal = [
  {
    index: "01",
    tag: "Live build",
    date: "Apr 2025",
    title: "Google Maps as a discovery platform / persona-driven reviews",
    body: "Started with a PRD, frameworks, the 'right' PM approach. Then paused and just built it. The unlock from a user interview: people don't need more reviews, they need reviews from someone like them.",
  },
  {
    index: "02",
    tag: "n8n workflow",
    date: "Apr 2025",
    title: "LinkedIn + Wellfound jobs scraper, refined by Claude",
    body: "An automation that scrapes roles across LinkedIn and Wellfound, then uses Claude to score and prioritise fit, the seed of what became ROMO.",
  },
  {
    index: "03",
    tag: "Discovery",
    date: "Mar 2025",
    title: "Local café AI fluency coach / for owner-operators",
    body: "Discovery sprint on whether small F&B owners would adopt an AI coach for daily ops. The research fed directly into Ladder AI's 5-stage journey.",
  },
  {
    index: "04",
    tag: "Learning in public",
    date: "Mar 2025",
    title: "Claude Code, the WAT framework & my first MCP",
    body: "The rule I gave Claude: all product thinking comes from me. Claude just executes. Documented in public: real builds, real lessons, real screw-ups.",
  },
];

export const experience = [
  {
    period: "Jan 2025 / Now",
    role: "AI Product Manager",
    org: "Independent // Career Development",
    notes: [
      "LLM & agentic AI research translated into 5 shipped builds.",
      "AI-powered research pipeline cut discovery effort ~60%.",
    ],
  },
  {
    period: "Jan 2024 / Dec 2024",
    role: "Founder & Product Lead",
    org: "Zodiac // HealthTech SaaS",
    notes: [
      "30+ interviews, ICE-scored backlog, +25% session adoption.",
      "Dual-sided pricing, <8% target monthly churn via cohort modelling.",
    ],
  },
  {
    period: "Jan 2023 / Dec 2023",
    role: "Founder & Product Lead",
    org: "60° Celsius // F&B SaaS",
    notes: [
      "2×2 map of 7 players; found the social + informed discovery gap.",
      "North-star metric and OKRs targeting 20% MoM listing growth.",
    ],
  },
  {
    period: "Jan 2021 / Dec 2022",
    role: "Founder & Product Lead",
    org: "Indikate // EV Mobility SaaS",
    notes: [
      "50+ stakeholder interviews into an investor-ready pitch.",
      "+18% driver adoption from private travel collectives.",
    ],
  },
  {
    period: "Dec 2018 / Mar 2020",
    role: "Quality Control Engineer",
    org: "Equipment Fabricators",
    notes: [
      "10+ cross-functional members across 5 installations; +20% on-time delivery, −30% rework, 100% client sign-off.",
    ],
  },
  {
    period: "Mar 2018 / May 2018",
    role: "Business Development Associate",
    org: "Novaders LLP // InOut B2B SaaS",
    notes: [
      "4 buyer personas informed feature-tier packaging.",
      "GPS + geofencing logic reduced manual check-in errors ~35%.",
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

/** AI Projects tab: exactly the 5 shipped side builds */
export const aiProjects: Project[] = projects.filter((p) => p.kind === "side");

/** Experience tab: founder ventures in display order */
export const EXPERIENCE_SLUGS = [
  "indikate",
  "60-degree-celsius",
  "zodiac",
] as const;

export type ExperienceSlug = (typeof EXPERIENCE_SLUGS)[number];

export const experienceProjects: Project[] = EXPERIENCE_SLUGS.map((slug) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    throw new Error(`Missing experience project: ${slug}`);
  }
  return project;
});
