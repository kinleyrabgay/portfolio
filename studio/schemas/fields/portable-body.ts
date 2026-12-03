import { defineArrayMember, defineField } from "sanity";

/** Rich text for posts: headings, quotes, links, images and code. */
export const portableBody = defineField({
  name: "body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "H2", value: "h2" },
        { title: "H3", value: "h3" },
        { title: "Quote", value: "blockquote" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
          { title: "Code", value: "code" },
        ],
        annotations: [
          defineArrayMember({
            name: "link",
            type: "object",
            title: "Link",
            fields: [
              defineField({
                name: "href",
                type: "url",
                validation: (rule) =>
                  rule.uri({ scheme: ["http", "https", "mailto"] }),
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", type: "string", title: "Alt text" }),
        defineField({ name: "caption", type: "string" }),
      ],
    }),
    defineArrayMember({
      name: "codeBlock",
      title: "Code block",
      type: "object",
      fields: [
        defineField({ name: "filename", type: "string" }),
        defineField({ name: "language", type: "string" }),
        defineField({
          name: "code",
          type: "text",
          rows: 10,
          validation: (rule) => rule.required(),
        }),
      ],
      preview: {
        select: { title: "filename", subtitle: "language" },
        prepare: ({ title, subtitle }) => ({
          title: title || "Code block",
          subtitle,
        }),
      },
    }),
  ],
});
