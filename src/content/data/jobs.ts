import type { Job } from "@/content/types";

/**
 * Career history from Kinley's previous portfolio. Newest first; roles at the
 * same company sit next to each other so the timeline can group them.
 */
export const jobs: Job[] = [
  {
    title: "Founder & CEO",
    company: "Yarphel Inc",
    location: "Thimphu, Bhutan",
    dates: "2026 - Present",
    description: [
      "Founded Yarphel, GST billing and stock for businesses in Bhutan, and built it end to end on my own: product, design, Flutter apps, Go API and website.",
      "Took it from the first commit to a store-ready release in seven weeks.",
    ],
  },
  {
    title: "Senior Software Engineer",
    company: "Dewave",
    location: "Remote",
    dates: "Feb 2026 - Aug 2026",
    description: [
      "Built IndiTravelGuide, a travel app for web and mobile, as the full-stack engineer: interface, API and data.",
    ],
  },
  {
    title: "CTO",
    company: "Clapscape",
    location: "",
    dates: "2025 - Present",
    description: [
      "Architected a full-stack Next.js SaaS platform for tourism, with a PostgreSQL backend built on Prisma and tRPC.",
      "Set up Dockerized deployments for scalable, production-ready releases.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Jaggle AI",
    location: "",
    dates: "2024 - Present",
    description: [
      "Built a Next.js and Go project management platform with integrated payments, delivering scalable, production-ready features.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "SELISE Digital Platform",
    location: "Bhutan",
    dates: "Apr 2023 - Present",
    description: ["Frontend development with AngularJS, Next.js, Flutter, GraphQL, REST and React Native."],
  },
  {
    title: "Frontend Internship",
    company: "SELISE Digital Platform",
    location: "Bhutan",
    dates: "2023",
    description: ["Learned Angular, GraphQL and Angular Material on production projects."],
  },
  {
    title: "NLP Internship",
    company: "TIJ TechPark",
    location: "Bhutan",
    dates: "Jul 2022 - Aug 2022",
    description: ["A month-long internship working on natural language processing projects."],
  },
];
