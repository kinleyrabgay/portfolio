import "server-only";

import { sitesQuery } from "@/sanity/lib/queries";
import { sites } from "@/content/data/sites";
import type { SiteForSale } from "@/content/types";

import { listOr } from "./utils";

export const getSites = () => listOr<SiteForSale>(sitesQuery, "siteForSale", sites);

export async function getSite(slug: string): Promise<SiteForSale | null> {
  return (await getSites()).find((site) => site.slug === slug) ?? null;
}
