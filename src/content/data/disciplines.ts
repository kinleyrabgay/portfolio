import type { Discipline } from "@/content/types";

/** Services, one row each. Deliverables are grounded in shipped work. */
export const disciplines: Discipline[] = [
  {
    title: "UI/UX design",
    summary:
      "Research, flows and interface design in Figma, then a design system so it stays consistent once it is code.",
    deliverables: [
      "Product strategy & flows",
      "User research",
      "Wireframes & prototypes",
      "Interface design",
      "Design systems",
      "Accessibility",
    ],
    tools: ["Figma", "Prototyping", "Design tokens"],
  },
  {
    title: "Frontend & mobile",
    summary:
      "Fast, accessible interfaces on the web and on the phone, built to the pixel and measured against Core Web Vitals.",
    deliverables: [
      "Web apps in React & Next.js",
      "Marketing & content sites",
      "Mobile apps in Flutter",
      "Motion & interaction",
      "Performance & SEO",
      "CMS integration",
    ],
    tools: ["Next.js", "TypeScript", "Flutter", "Tailwind"],
  },
  {
    title: "Backend",
    summary:
      "Typed APIs, Postgres schemas and the background work that keeps a product honest under load.",
    deliverables: [
      "API design",
      "Database & schema design",
      "Auth, roles & permissions",
      "Offline sync",
      "Payments & integrations",
      "Testing",
    ],
    tools: ["Go", "Node.js", "PostgreSQL", "REST"],
  },
  {
    title: "Ship & run",
    summary:
      "CI, deploys, monitoring and releases - the unglamorous half that makes software reliable.",
    deliverables: [
      "CI/CD pipelines",
      "Hosting & deploys",
      "Error tracking",
      "Product analytics",
      "App store releases",
      "Maintenance",
    ],
    tools: ["Vercel", "Docker", "GitHub Actions", "Sentry"],
  },
];
