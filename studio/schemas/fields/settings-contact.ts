import { defineArrayMember, defineField } from "sanity";

export const contactFields = [
  defineField({
    name: "availability",
    title: "Availability blurb",
    type: "text",
    rows: 3,
    group: "contact",
  }),
  defineField({
    name: "email",
    title: "Email",
    type: "string",
    group: "contact",
    validation: (rule) => rule.required().email(),
  }),
  defineField({
    name: "schedulingUrl",
    title: "Scheduling link",
    type: "url",
    group: "contact",
  }),
  defineField({
    name: "socials",
    title: "Social links",
    type: "array",
    group: "contact",
    of: [
      defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "label", type: "string", validation: (r) => r.required() }),
          defineField({ name: "href", type: "url", validation: (r) => r.required() }),
          defineField({
            name: "icon",
            type: "string",
            options: {
              list: [
                { title: "GitHub", value: "github" },
                { title: "LinkedIn", value: "linkedin" },
                { title: "Email", value: "mail" },
                { title: "X", value: "x" },
              ],
              layout: "radio",
            },
            validation: (r) => r.required(),
          }),
        ],
        preview: { select: { title: "label", subtitle: "href" } },
      }),
    ],
  }),
];
