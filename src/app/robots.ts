import type { MetadataRoute } from "next";

import { getSettings } from "@/content/api";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSettings();

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: new URL("/sitemap.xml", settings.siteUrl).toString(),
  };
}
