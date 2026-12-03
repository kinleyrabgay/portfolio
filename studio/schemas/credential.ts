import { defineField, defineType } from "sanity";

export const credential = defineType({
  name: "credential",
  title: "Certification",
  type: "document",

  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "issuer",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      type: "string",
      description: 'Free text, e.g. "2024"',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "href", title: "Credential URL", type: "url" }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
  ],
  orderings: [
    {
      title: "Manual order",
      name: "manual",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: { select: { title: "title", subtitle: "issuer", media: "image" } },
});
