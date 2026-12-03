import type { Social } from "@/content/types";

/** Identity and copy. Sanity "Site Settings" overrides any of these. */
export const site = {
  name: "Kinley Rabgay",
  role: "Software Developer",
  roleSuffix: "- full-stack engineer & UI/UX designer",
  location: "Thimphu, Bhutan",
  /** IANA zone for the live clock in the hero and footer. */
  timeZone: "Asia/Thimphu",
  email: "hello@kinleyrabgay.com",
  /** Booking page for the contact button (Cal.com 30 min event). */
  schedulingUrl: "https://cal.com/kinley-rabgay-rgrmo4/30min",
  /** Fallback only; the real PDF is uploaded in Sanity Site Settings. */
  resumeHref: "",
  url: "https://kinleyrabgay.com",
  description:
    "Kinley Rabgay - software developer, full-stack engineer and UI/UX designer. I design and build products end to end: interface, frontend, backend and infrastructure.",
  intro:
    "I design and build software end to end - from the first Figma frame to the database schema, the API, and the interface people actually touch. One person across the whole stack means nothing gets lost between design and code.",
  availability:
    "Open to freelance, contract and full-time roles - product builds, design systems, and full-stack work from idea to production.",
} as const;

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/kinleyrabgay", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kinley-rabgay-9352ab26b/", icon: "linkedin" },
  { label: "Email", href: `mailto:${site.email}`, icon: "mail" },
];

/** Shown in the hero's "Focus" fact. Keep to three or four. */
export const heroStack = ["UI/UX", "Frontend", "Backend", "DevOps"];
export { disciplines } from "./disciplines";

export const interests = ["Photography", "Hiking", "Chess", "Coffee"];

export const interestsBlurb =
  "Away from the editor I spend time outdoors and behind a camera - it resets the part of my brain that solves layout problems.";

/** About section: a one-line statement and the story beside the portrait. */
export const about = {
  statement: "I design it, then I build it",
  accent: "build it",
  story: [
    "Most products lose something between the design file and the codebase. A spacing rule gets rounded off, an edge case nobody drew ships broken, an API shape forces a compromise in the interface.",
    "I work on both sides of that line. I research and design the interface, build it in React and Next.js, and write the backend and database it runs on - so every decision stays connected from the first sketch to production.",
  ],
};

/** Cycled under the hero name. */
export const roles = [
  "software developer",
  "full-stack engineer",
  "UI/UX designer",
  "product engineer",
];


export const heroLead = "Designed and engineered by a";

/** What every site for sale comes with. */
export const shopIncluded = [
  "Full source code, yours to keep",
  "Deployed to your domain",
  "CMS set up so you can edit content",
  "30 days of fixes after launch",
];
