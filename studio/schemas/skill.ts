import { defineField, defineType } from "sanity";

/** A tile in the "Tools I work with" logo grid. */
export const skill = defineType({
  name: "skill",
  title: "Tool",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "icon",
      title: "Icon slug",
      type: "string",
      description: "Slug from simpleicons.org, e.g. typescript, nextdotjs, postgresql. The logo and brand colour come from it.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
  ],
  orderings: [{ title: "Manual", name: "manual", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "icon" } },
});
