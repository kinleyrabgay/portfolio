import "server-only";

import { settingsQuery } from "@/sanity/lib/queries";
import { sanityFetch } from "@/sanity/lib/fetch";
import * as fallback from "@/content/data/profile";
import type { Social } from "@/content/types";

import { nonEmpty } from "./utils";

export type Settings = {
  name: string;
  role: string;
  roleSuffix: string;
  location: string;
  intro: string;
  heroStack: string[];
  availability: string;
  email: string;
  schedulingUrl: string;
  interests: string[];
  interestsBlurb: string;
  /** Optional photos for interests; name matches an entry in `interests`. */
  interestPhotos: { name: string; imageUrl: string }[];
  siteUrl: string;
  description: string;
  avatarUrl: string | null;
  ogImageUrl: string | null;
  resumeUrl: string;
  socials: Social[];
  about: { statement: string; accent: string; story: string[] };
  roles: string[];
  heroLead: string;
  shopIncluded: string[];
  /** Empty means: compute from jobs. */
  proof: { value: number; plus?: boolean; unit: string; note: string }[];
};

type RawSettings = Partial<Omit<Settings, "socials" | "about" | "roles" | "proof" | "heroLead" | "shopIncluded">> & {
  socials?: Social[] | null;
  aboutStatement?: string;
  aboutAccent?: string;
  aboutStory?: string[];
  heroRoles?: string[];
  heroLead?: string;
  shopIncluded?: string[];
  proof?: Settings["proof"];
};

/** Site Settings singleton, field by field over the placeholder profile. */
export async function getSettings(): Promise<Settings> {
  const data = await sanityFetch<RawSettings>({
    query: settingsQuery,
    tags: ["settings"],
  });
  const site = fallback.site;

  return {
    name: data?.name || site.name,
    role: data?.role || site.role,
    roleSuffix: data?.roleSuffix || site.roleSuffix,
    location: data?.location || site.location,
    intro: data?.intro || site.intro,
    heroStack: nonEmpty(data?.heroStack) ?? fallback.heroStack,
    availability: data?.availability || site.availability,
    email: data?.email || site.email,
    schedulingUrl: data?.schedulingUrl || site.schedulingUrl,
    interests: nonEmpty(data?.interests) ?? fallback.interests,
    interestsBlurb: data?.interestsBlurb || fallback.interestsBlurb,
    interestPhotos: (data?.interestPhotos ?? []).filter((p) => p?.name && p?.imageUrl),
    siteUrl: data?.siteUrl || site.url,
    description: data?.description || site.description,
    avatarUrl: data?.avatarUrl ?? null,
    ogImageUrl: data?.ogImageUrl ?? null,
    resumeUrl: data?.resumeUrl || site.resumeHref,
    socials: nonEmpty(data?.socials) ?? fallback.socials,
    about: {
      statement: data?.aboutStatement || fallback.about.statement,
      accent: data?.aboutAccent || fallback.about.accent,
      story: nonEmpty(data?.aboutStory) ?? fallback.about.story,
    },
    roles: nonEmpty(data?.heroRoles) ?? fallback.roles,
    heroLead: data?.heroLead || fallback.heroLead,
    shopIncluded: nonEmpty(data?.shopIncluded) ?? fallback.shopIncluded,
    proof: nonEmpty(data?.proof) ?? [],
  };
}
