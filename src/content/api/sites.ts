import "server-only";

import { sitesQuery } from "@/sanity/lib/queries";
import { sites } from "@/content/data/sites";
import type { SiteForSale } from "@/content/types";

import { listOr } from "./utils";

/** Only sites with a live demo are listed; placeholders never show. */
export const getSites = async () =>
  (await listOr<SiteForSale>(sitesQuery, "siteForSale", sites)).filter((site) => Boolean(site.demoUrl));

export async function getSite(slug: string): Promise<SiteForSale | null> {
  return (await getSites()).find((site) => site.slug === slug) ?? null;
}
