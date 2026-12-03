import { defineField } from "sanity";

export const seoFields = [
  defineField({
    name: "siteUrl",
    title: "Canonical site URL",
    type: "url",
    group: "seo",
  }),
  defineField({
    name: "description",
    title: "Meta description",
    type: "text",
    rows: 3,
    group: "seo",
    validation: (rule) => rule.max(180),
  }),
  defineField({
    name: "ogImage",
    title: "Social share image",
    type: "image",
    group: "seo",
  }),
];
