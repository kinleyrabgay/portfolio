import type { Copy } from "@/content/types";

/** Fallback headings; Sanity "Section copy" documents override each key. */
export const sections = {
  about: { label: "About", title: "I design it, then I build it", accent: "build it" },
  work: { label: "Work", title: "Selected work", accent: "work", actionLabel: "All projects",
    description: "Products and systems I've designed, built and shipped - from schema to the pixels people touch." },
  moreWork: { title: "More work" },
  sites: { label: "Sites for sale", title: "Ready-made, made by me", accent: "made by me", actionLabel: "Browse all sites",
    description: "Websites I designed and built to sell. Each runs live on its own subdomain - try it, then make it yours." },
  services: { label: "Services", title: "Everything, end to end", accent: "end to end",
    description: "One person from the first sketch to the release - so nothing gets lost between design, code and production." },
  experience: { label: "Skills & experience", title: "The road so far", accent: "so far", actionLabel: "Full history" },
  tools: { title: "Tools I work with" },
  writing: { label: "Writing", title: "Notes from the build", accent: "the build", actionLabel: "All posts" },
  credentials: { label: "Credentials", title: "Education & certifications" },
  outside: { label: "Outside the editor", title: "Off the clock", accent: "the clock" },
  contact: { label: "Contact", title: "Let's talk" },
  pageProjects: { title: "Work",
    description: "Web apps and sites I've designed, built and optimised - spanning product UI, backend systems and performance work." },
  pageSites: { title: "Sites for sale",
    description: "Websites I designed and built end to end. Each one runs live at its own address on {domain} - try it, then make it yours." },
  pageBlog: { title: "Writing",
    description: "Notes on building for the web - performance, type-safe data layers, and the design systems that hold it together." },
  pageExperience: { title: "Experience", description: "Where I've worked, what I owned, and what I shipped there." },
  pageResume: { title: "Resume", description: "Experience, projects and education on two pages. Read it here or download the PDF." },
  pageStack: { title: "Stack", description: "The tools and technologies I work with day to day, grouped by where they sit in a build." },
} satisfies Record<string, Copy>;

export type SectionKey = keyof typeof sections;
