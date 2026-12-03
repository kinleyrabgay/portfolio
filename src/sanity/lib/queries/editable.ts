import { defineQuery } from "next-sanity";

export const sectionsQuery = defineQuery(`
  *[_type == "sectionCopy" && defined(key)]{ key, label, title, accent, description, actionLabel }
`);

export const disciplinesQuery = defineQuery(`
  *[_type == "discipline"] | order(order asc){ title, summary, deliverables, tools }
`);

export const skillsQuery = defineQuery(`
  *[_type == "skill"] | order(order asc){ name, icon }
`);
