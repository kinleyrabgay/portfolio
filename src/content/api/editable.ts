import "server-only";

import * as icons from "simple-icons";

import { disciplines } from "@/content/data/disciplines";
import { sections, type SectionKey } from "@/content/data/sections";
import { skills, type Skill } from "@/content/data/skills";
import type { Copy, Discipline } from "@/content/types";
import { disciplinesQuery, sectionsQuery, skillsQuery } from "@/sanity/lib/queries";
import { sanityFetch } from "@/sanity/lib/fetch";

import { listOr, nonEmpty } from "./utils";

export type Sections = Record<SectionKey, Copy>;

/** Every heading, with Sanity "Section copy" documents over the fallbacks. */
export async function getSections(): Promise<Sections> {
  const docs = (await sanityFetch<(Copy & { key: string })[]>({ query: sectionsQuery, tags: ["sectionCopy"] })) ?? [];
  const merged: Sections = { ...sections };
  for (const { key, ...copy } of docs) {
    if (key in merged && copy.title) {
      const clean = Object.fromEntries(Object.entries(copy).filter(([, v]) => v)) as Copy;
      merged[key as SectionKey] = { ...merged[key as SectionKey], ...clean };
    }
  }
  return merged;
}

export const getDisciplines = () => listOr<Discipline>(disciplinesQuery, "discipline", disciplines);

const bySlug = new Map(
  Object.values(icons)
    .filter((v): v is icons.SimpleIcon => typeof v === "object" && v !== null && "slug" in v)
    .map((icon) => [icon.slug, icon]),
);

/** Tools grid. Sanity stores a simpleicons.org slug; unknown slugs are skipped. */
export async function getSkills(): Promise<Skill[]> {
  const docs = await sanityFetch<{ name: string; icon: string }[]>({ query: skillsQuery, tags: ["skill"] });
  const resolved = (docs ?? []).flatMap(({ name, icon }) => {
    const found = bySlug.get(icon?.trim().toLowerCase());
    return found ? [{ name, icon: found }] : [];
  });
  return nonEmpty(resolved) ?? skills;
}
