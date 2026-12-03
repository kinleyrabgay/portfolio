/** Shared content types. Sanity results and placeholders both satisfy these. */

export type Social = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail" | "x";
};

/** Editable heading copy for a section or page (Sanity "Section copy"). */
export type Copy = {
  label?: string;
  title: string;
  accent?: string;
  description?: string;
  actionLabel?: string;
};

export type StackGroup = {
  title: string;
  items: string[];
};

export type Discipline = {
  title: string;
  summary: string;
  /** What a client actually gets - shown as a ruled list. */
  deliverables: string[];
  tools: string[];
};

export type Job = {
  title: string;
  company: string;
  location: string;
  dates: string;
  description: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  tags: string[];
  href?: string;
  repo?: string;
  featured?: boolean;
  coverUrl?: string | null;
  /** Phone screenshot shown in the showcase's phone frame. */
  mobileUrl?: string | null;
  /** Stage colour behind the device mockups, e.g. "#0c1848". */
  brandColor?: string | null;
} & Partial<CaseStudy>;

/** Long-form fields shown on /projects/[slug] (after metic.'s case study). */
export type CaseStudy = {
  role: string;
  client: string;
  services: string[];
  metrics: { value: string; label: string }[];
  challenge: string;
  solution: string;
  result: string;
  gallery: string[];
};

export type Credential = {
  title: string;
  issuer: string;
  date: string;
  href?: string;
};

export type Education = {
  title: string;
  institution: string;
  campus: string;
  dates: string;
};

export * from "./types-blog";
export * from "./types-shop";
