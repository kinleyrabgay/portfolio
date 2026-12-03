import "server-only";

import { sanityFetch } from "@/sanity/lib/fetch";

export function nonEmpty<T>(value: T[] | null | undefined): T[] | null {
  return value && value.length > 0 ? value : null;
}

/**
 * Fetch a Sanity list; fall back to placeholders while the type is empty.
 * One document of a type in the Studio switches that whole list over.
 */
export async function listOr<T>(
  query: string,
  tag: string,
  fallback: T[],
): Promise<T[]> {
  const data = await sanityFetch<T[]>({ query, tags: [tag] });
  return nonEmpty(data) ?? fallback;
}
