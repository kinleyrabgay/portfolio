import "server-only";

import type { Metadata } from "next";

import { getSections } from "@/content/api";
import type { SectionKey } from "@/content/data/sections";

/** Page title and description from the same Section copy as the header. */
export async function pageMeta(key: SectionKey, canonical: string): Promise<Metadata> {
  const copy = (await getSections())[key];
  return { title: copy.title, description: copy.description, alternates: { canonical } };
}
