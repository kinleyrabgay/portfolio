import { defineArrayMember, defineField } from "sanity";

/** Case-study fields for /projects/[slug]. All optional. */
export const caseStudyFields = [
  defineField({
    name: "brandColor",
    title: "Brand colour",
    type: "string",
    group: "card",
    description: 'Hex colour for the showcase stage, e.g. "#0c1848".',
    validation: (rule) => rule.regex(/^#[0-9a-fA-F]{6}$/, { name: "hex colour" }),
  }),
  defineField({
    name: "mobileShot",
    title: "Mobile screenshot",
    type: "image",
    group: "card",
    description: "Tall phone screenshot shown in the phone frame.",
  }),
  defineField({ name: "role", type: "string", group: "case", description: 'e.g. "Design, frontend & backend"' }),
  defineField({ name: "client", type: "string", group: "case" }),
  defineField({
    name: "services",
    type: "array",
    group: "case",
    of: [defineArrayMember({ type: "string" })],
    options: { layout: "tags" },
  }),
  defineField({
    name: "metrics",
    title: "Results",
    type: "array",
    group: "case",
    description: 'Big numbers, e.g. value "98", label "Lighthouse performance".',
    validation: (rule) => rule.max(4),
    of: [
      defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "value", type: "string", validation: (r) => r.required() }),
          defineField({ name: "label", type: "string", validation: (r) => r.required() }),
        ],
        preview: { select: { title: "value", subtitle: "label" } },
      }),
    ],
  }),
  defineField({ name: "challenge", title: "The starting point", type: "text", rows: 4, group: "case" }),
  defineField({ name: "solution", title: "The solution", type: "text", rows: 6, group: "case" }),
  defineField({ name: "result", title: "The result", type: "text", rows: 4, group: "case" }),
  defineField({
    name: "gallery",
    type: "array",
    group: "case",
    of: [defineArrayMember({ type: "image", options: { hotspot: true } })],
  }),
];
