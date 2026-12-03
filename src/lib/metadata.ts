import type { Metadata } from "next";

import type { Settings } from "@/content/api";

/** Site-wide metadata built from Site Settings. */
export function siteMetadata(settings: Settings): Metadata {
  const title = `${settings.name} - ${settings.role}`;
  const images = settings.ogImageUrl ? [settings.ogImageUrl] : undefined;

  return {
    metadataBase: new URL(settings.siteUrl),
    title: { default: title, template: `%s · ${settings.name}` },
    description: settings.description,
    applicationName: settings.name,
    authors: [{ name: settings.name, url: settings.siteUrl }],
    creator: settings.name,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url: settings.siteUrl,
      siteName: settings.name,
      title,
      description: settings.description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: settings.description,
      images,
    },
  };
}
