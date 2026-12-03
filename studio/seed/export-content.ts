/**
 * Writes studio/seed/content.ndjson from the site's fallback data, so the
 * Studio starts with exactly what the site shows. Run from the repo root:
 *   RESUME_PDF=/path/to/resume.pdf npx tsx studio/seed/export-content.ts
 * Settings is replaced on import, so pass RESUME_PDF to keep the resume.
 */
import { writeFileSync } from "node:fs";

import { disciplines } from "../../src/content/data/disciplines";
import * as profile from "../../src/content/data/profile";
import { sections } from "../../src/content/data/sections";
import { sites } from "../../src/content/data/sites";
import { skills } from "../../src/content/data/skills";
import { stackGroups } from "../../src/content/data/stack";

const key = (i: number) => `k${i}`;
const keyed = <T extends object>(list: T[]) => list.map((item, i) => ({ _key: key(i), ...item }));
const { site } = profile;

const docs: object[] = [
  {
    _id: "settings", _type: "settings",
    name: site.name, role: site.role, roleSuffix: site.roleSuffix, location: site.location,
    intro: site.intro, availability: site.availability, email: site.email,
    schedulingUrl: site.schedulingUrl, siteUrl: site.url, description: site.description,
    heroStack: profile.heroStack, heroLead: profile.heroLead, heroRoles: profile.roles,
    interests: profile.interests, interestsBlurb: profile.interestsBlurb,
    socials: keyed(profile.socials.map(({ label, href, icon }) => ({ label, href, icon }))),
    aboutStatement: profile.about.statement, aboutAccent: profile.about.accent, aboutStory: profile.about.story,
    shopIncluded: profile.shopIncluded,
    ...(process.env.RESUME_PDF ? { resume: { _type: "file", _sanityAsset: `file@file://${process.env.RESUME_PDF}` } } : {}),
    proof: keyed([
      { value: 4, plus: true, unit: "years", note: "Shipping software since my first internship in 2022." },
      { value: 6, plus: false, unit: "companies", note: "From internships to founding my own." },
      { value: 7, plus: false, unit: "weeks", note: "Yarphel, first commit to a store-ready release." },
    ]),
  },
  ...Object.entries(sections).map(([k, copy]) => ({ _id: `section-${k}`, _type: "sectionCopy", key: k, ...copy })),
  ...disciplines.map((d, i) => ({ _id: `discipline-${i}`, _type: "discipline", order: i, ...d })),
  ...skills.map((s, i) => ({ _id: `skill-${i}`, _type: "skill", name: s.name, icon: s.icon.slug, order: i })),
  ...stackGroups.map((g, i) => ({ _id: `stack-${i}`, _type: "stackGroup", title: g.title, items: g.items, order: i })),
  ...sites.map((s, i) => {
    const { slug, coverUrl, ...rest } = s as typeof s & { coverUrl?: string };
    void coverUrl;
    return { _id: `site-${slug}`, _type: "siteForSale", slug: { _type: "slug", current: slug }, order: i, ...rest };
  }),
  ...[
    { title: "Meta Front-End Developer", issuer: "Meta (Coursera)", date: "2024" },
    { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "2023" },
    { title: "Google Analytics Certification", issuer: "Google", date: "2023" },
  ].map((c, i) => ({ _id: `credential-${i}`, _type: "credential", order: i, ...c })),
];

writeFileSync(new URL("./content.ndjson", import.meta.url), docs.map((d) => JSON.stringify(d, (_k, v) => (v === null ? undefined : v))).join("\n") + "\n");
console.log(`wrote ${docs.length} documents`);
