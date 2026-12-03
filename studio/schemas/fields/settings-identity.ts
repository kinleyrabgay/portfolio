import { defineArrayMember, defineField } from "sanity";

export const identityFields = [
  defineField({
    name: "name",
    title: "Full name",
    type: "string",
    group: "identity",
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "role",
    title: "Role",
    type: "string",
    group: "identity",
    description: 'e.g. "Full-Stack Web Developer"',
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "roleSuffix",
    title: "Role suffix",
    type: "string",
    group: "identity",
    description: 'Muted second half of the headline, e.g. "- Next.js & TypeScript"',
  }),
  defineField({
    name: "avatar",
    title: "Avatar",
    type: "image",
    group: "identity",
    options: { hotspot: true },
  }),
  defineField({
    name: "location",
    title: "Location",
    type: "string",
    group: "identity",
  }),
  defineField({
    name: "interestsBlurb",
    title: "Outside the editor - blurb",
    type: "text",
    rows: 3,
    group: "identity",
  }),
  defineField({
    name: "interests",
    title: "Outside the editor - tags",
    type: "array",
    of: [defineArrayMember({ type: "string" })],
    options: { layout: "tags" },
    group: "identity",
  }),
  defineField({
    name: "interestPhotos",
    title: "Outside the editor - photos",
    type: "array",
    group: "identity",
    description: "Optional photo per interest. The name must match one of the tags above.",
    of: [
      defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "name", type: "string", validation: (r) => r.required() }),
          defineField({ name: "image", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
        ],
        preview: { select: { title: "name", media: "image" } },
      }),
    ],
  }),
];
