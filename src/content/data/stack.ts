import type { StackGroup } from "@/content/types";

export const stackGroups: StackGroup[] = [
  {
    title: "Frontend",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Motion",
      "Radix UI",
    ],
  },
  {
    title: "Backend & Database",
    items: [
      "Node.js",
      "PostgreSQL",
      "Drizzle ORM",
      "Prisma",
      "Redis",
      "tRPC",
      "REST & GraphQL",
    ],
  },
  {
    title: "Infrastructure",
    items: ["Vercel", "Docker", "GitHub Actions", "Cloudflare", "AWS S3"],
  },
  {
    title: "Design & Quality",
    items: [
      "Figma",
      "Design systems",
      "Accessibility",
      "Playwright",
      "Vitest",
      "Core Web Vitals",
    ],
  },
];
