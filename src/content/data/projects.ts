import type { Project } from "@/content/types";

import { drinlen } from "./drinlen";
import { yarphel } from "./yarphel";

export const projects: Project[] = [
  yarphel,
  drinlen,
  {
    slug: "atlas",
    title: "Atlas",
    summary:
      "A self-hosted analytics dashboard with a query builder, saved views, and streaming result tables. Built to stay fast on millions of rows.",
    year: "2025",
    tags: ["Next.js", "PostgreSQL", "Drizzle", "Recharts"],
    href: "#",
    repo: "#",
    featured: false,
    role: "Design, frontend & backend",
    client: "Internal product",
    services: ["UI/UX design", "Full-stack development", "Performance"],
    metrics: [
      { value: "<200ms", label: "First rows on screen" },
      { value: "10M+", label: "Rows per query" },
      { value: "98", label: "Lighthouse performance" },
    ],
    challenge:
      "Teams were exporting CSVs to answer simple questions because the existing dashboards froze on anything over a few hundred thousand rows.",
    solution:
      "A query builder that streams results through a keyset cursor into a virtualised table, so the first rows paint before the query finishes. Saved views make the common questions one click away.",
    result:
      "Analysts answer questions in the product instead of spreadsheets, and the slowest saved view went from timing out to rendering in under a second.",
  },
  {
    slug: "vault",
    title: "Vault",
    summary:
      "An end-to-end encrypted note vault. Keys never leave the browser; the server only ever sees ciphertext.",
    year: "2025",
    tags: ["React", "WebCrypto", "Hono"],
    href: "#",
    repo: "#",
  },
  {
    slug: "ledger",
    title: "Ledger",
    summary:
      "Double-entry bookkeeping API with an immutable audit trail and CSV import pipeline.",
    year: "2024",
    tags: ["TypeScript", "Postgres", "Zod"],
    repo: "#",
  },
  {
    slug: "orbit",
    title: "Orbit",
    summary:
      "Design system and documentation site generated straight from component source, with live prop playgrounds.",
    year: "2024",
    tags: ["Next.js", "MDX", "Tailwind"],
    href: "#",
  },
  {
    slug: "relay",
    title: "Relay",
    summary:
      "Webhook fanout service with retries, dead-letter queues, and per-endpoint rate limiting.",
    year: "2023",
    tags: ["Node.js", "Redis", "Docker"],
    repo: "#",
  },
  {
    slug: "canvas",
    title: "Canvas",
    summary:
      "Collaborative whiteboard with CRDT-backed sync and offline-first editing.",
    year: "2023",
    tags: ["React", "Yjs", "WebSockets"],
    href: "#",
  },
];
