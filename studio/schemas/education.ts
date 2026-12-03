import { defineField, defineType } from "sanity";

export const education = defineType({
  name: "education",
  title: "Education",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Qualification",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "institution",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "campus", type: "string" }),
    defineField({
      name: "dates",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
  ],
  orderings: [
    {
      title: "Manual order",
      name: "manual",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: { select: { title: "title", subtitle: "institution" } },
});
