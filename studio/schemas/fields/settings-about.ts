import { defineArrayMember, defineField } from "sanity";

/** About section, hero role cycler and the proof numbers. */
export const aboutFields = [
  defineField({ name: "aboutStatement", title: "About - statement", type: "string", group: "about", description: "The big About title." }),
  defineField({ name: "aboutAccent", title: "About - italic part", type: "string", group: "about", description: "Part of the statement set in serif italic." }),
  defineField({
    name: "aboutStory",
    title: "About - story",
    type: "array",
    group: "about",
    description: "Paragraphs. The first reads as the lead.",
    of: [defineArrayMember({ type: "text", rows: 4 })],
  }),
  defineField({ name: "heroLead", title: "Hero - line before the role", type: "string", group: "hero", description: 'e.g. "Designed and engineered by a".' }),
  defineField({
    name: "shopIncluded",
    title: "Sites for sale - included when you buy",
    type: "array",
    group: "contact",
    of: [defineArrayMember({ type: "string" })],
  }),
  defineField({
    name: "heroRoles",
    title: "Hero - cycling roles",
    type: "array",
    group: "hero",
    of: [defineArrayMember({ type: "string" })],
  }),
  defineField({
    name: "proof",
    title: "About - numbers",
    type: "array",
    group: "about",
    description: "Leave empty to compute years and companies from your jobs.",
    of: [
      defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "value", type: "number", validation: (r) => r.required() }),
          defineField({ name: "plus", title: "Show +", type: "boolean", initialValue: false }),
          defineField({ name: "unit", type: "string", validation: (r) => r.required() }),
          defineField({ name: "note", type: "string" }),
        ],
        preview: { select: { title: "unit", subtitle: "note", value: "value" }, prepare: ({ title, subtitle, value }) => ({ title: `${value} ${title}`, subtitle }) },
      }),
    ],
  }),
];
