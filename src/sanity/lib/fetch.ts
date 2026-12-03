import "server-only";

import type { QueryParams } from "next-sanity";

import { client } from "@/sanity/lib/client";

/**
 * Single fetch helper for every server-side read.
 * Results are tagged so a webhook can revalidate them precisely.
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags,
}: {
  query: string;
  params?: QueryParams;
  tags: string[];
}): Promise<T | null> {
  try {
    return await client.fetch<T>(query, params, {
      next: { tags, revalidate: process.env.NODE_ENV === "production" ? 60 : 0 },
    });
  } catch (error) {
    // A missing dataset or a network blip should degrade to defaults rather
    // than take the whole page down.
    console.error("[sanity] query failed", error);
    return null;
  }
}
