import { defineType } from "sanity";

import { contactFields } from "./fields/settings-contact";
import { heroFields } from "./fields/settings-hero";
import { identityFields } from "./fields/settings-identity";
import { seoFields } from "./fields/settings-seo";

/** Singleton holding identity, hero copy, contact details and SEO. */
export const settings = defineType({
  name: "settings",
  title: "Site Settings",
  type: "document",
  groups: [
    { name: "identity", title: "Identity", default: true },
    { name: "hero", title: "Hero" },
    { name: "contact", title: "Contact" },
    { name: "seo", title: "SEO" },
  ],
  fields: [...identityFields, ...heroFields, ...contactFields, ...seoFields],
  preview: { select: { title: "name", subtitle: "role" } },
});
