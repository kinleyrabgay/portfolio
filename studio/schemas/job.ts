import { defineArrayMember, defineField, defineType } from "sanity";

export const job = defineType({
  name: "job",
  title: "Experience",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Job title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "company",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "location", type: "string" }),
    defineField({
      name: "dates",
      title: "Date range",
      type: "string",
      description: 'Free text, e.g. "Jan 2024 - Present"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Highlights",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 2 })],
      description: "One bullet per line item.",
    }),
    defineField({
      name: "order",
      type: "number",
      description: "Lower numbers sort first - put the current role at 0.",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Manual order",
      name: "manual",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "company" },
  },
});
