import { defineField, defineType } from "sanity";

/** Headings and blurbs for every section and page, edited in one place. */
export const sectionCopy = defineType({
  name: "sectionCopy",
  title: "Section copy",
  type: "document",
  fields: [
    defineField({
      name: "key",
      type: "string",
      readOnly: true,
      description: "Where this copy appears (set by the site, do not change).",
      validation: (r) => r.required(),
    }),
    defineField({ name: "label", type: "string", description: "Small mono label beside the title." }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "accent", type: "string", description: "Part of the title set in serif italic. Must appear in the title." }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "actionLabel", title: "Link text", type: "string", description: 'e.g. "All projects".' }),
  ],
  preview: { select: { title: "title", subtitle: "key" } },
});
