import { defineArrayMember, defineField, defineType } from "sanity";

/** A website built to sell. Its slug is also its subdomain. */
export const siteForSale = defineType({
  name: "siteForSale",
  title: "Site for sale",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      description: "Also the subdomain: <slug>.kinleyrabgay.com. Lowercase letters, numbers, hyphens.",
      options: { source: "title", maxLength: 40 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "tagline", type: "string", validation: (r) => r.required().max(80) }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "category", type: "string" }),
    defineField({ name: "price", type: "number", validation: (r) => r.required().min(0) }),
    defineField({ name: "currency", type: "string", initialValue: "USD" }),
    defineField({
      name: "status",
      type: "string",
      initialValue: "available",
      options: { list: ["available", "sold"], layout: "radio" },
    }),
    defineField({ name: "features", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "stack", type: "array", of: [defineArrayMember({ type: "string" })], options: { layout: "tags" } }),
    defineField({ name: "cover", type: "image", options: { hotspot: true } }),
    defineField({ name: "demoUrl", title: "Demo URL", type: "url", description: "Where the live demo is deployed." }),
    defineField({ name: "purchaseUrl", title: "Checkout URL", type: "url", description: "Gumroad, Lemon Squeezy or Stripe Payment Link. Empty = email enquiry." }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
  ],
  preview: { select: { title: "title", subtitle: "tagline", media: "cover" } },
});
