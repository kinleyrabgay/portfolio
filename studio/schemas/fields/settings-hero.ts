import { defineArrayMember, defineField } from "sanity";

export const heroFields = [
  defineField({
    name: "intro",
    title: "Intro paragraph",
    type: "text",
    rows: 4,
    group: "hero",
    validation: (rule) => rule.required().max(400),
  }),
  defineField({
    name: "heroStack",
    title: "Hero stack chips",
    type: "array",
    of: [defineArrayMember({ type: "string" })],
    group: "hero",
    description: "Three technologies shown as chips under the intro.",
    validation: (rule) => rule.max(4),
    options: { layout: "tags" },
  }),
  defineField({
    name: "resume",
    title: "Résumé (PDF)",
    type: "file",
    group: "hero",
    options: { accept: ".pdf" },
  }),
];
