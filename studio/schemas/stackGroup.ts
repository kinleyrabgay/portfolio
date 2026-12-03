import { defineArrayMember, defineField, defineType } from "sanity";

export const stackGroup = defineType({
  name: "stackGroup",
  title: "Stack Group",
  type: "document",

  fields: [
    defineField({
      name: "title",
      type: "string",
      description: 'e.g. "Frontend", "Backend & Database"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "items",
      title: "Technologies",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "order",
      type: "number",
      description: "Lower numbers sort first. The first two show on the home page.",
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
  preview: { select: { title: "title" } },
});
