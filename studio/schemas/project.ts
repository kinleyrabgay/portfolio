import { defineArrayMember, defineField, defineType } from "sanity";

import { caseStudyFields } from "./fields/project-case-study";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "card", title: "Card", default: true },
    { name: "case", title: "Case study" },
  ],

  fields: [
    defineField({
      name: "title",
      group: "card",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      group: "card",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      group: "card",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: "year",
      group: "card",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tags",
      group: "card",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({ name: "href", title: "Live URL", type: "url", group: "card" }),
    defineField({ name: "repo", title: "Repository URL", type: "url", group: "card" }),
    ...caseStudyFields,
    defineField({
      name: "cover",
      group: "card",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "featured",
      group: "card",
      type: "boolean",
      description: "Show this one in the Featured Build slot on the home page.",
      initialValue: false,
    }),
    defineField({
      name: "order",
      group: "card",
      type: "number",
      description: "Lower numbers sort first.",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Manual order",
      name: "manual",
      by: [
        { field: "order", direction: "asc" },
        { field: "year", direction: "desc" },
      ],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "year", media: "cover" },
  },
});
