import type { SiteForSale } from "@/content/types";

/** Placeholder listings. Add real ones in the Studio under "Sites for sale". */
export const sites: SiteForSale[] = [
  {
    slug: "lumen",
    title: "Lumen",
    tagline: "A launch site for SaaS products",
    description:
      "Landing page, pricing, changelog and docs index for a software product. Built to convert and to load in under a second.",
    category: "SaaS",
    price: 149,
    currency: "USD",
    status: "available",
    features: ["Pricing with monthly/yearly toggle", "Changelog from CMS", "Docs index", "Dark mode"],
    stack: ["Next.js", "Tailwind", "Sanity"],
  },
  {
    slug: "harbor",
    title: "Harbor",
    tagline: "Restaurant and café website",
    description:
      "Menu, opening hours, reservations and a gallery, editable by the owner from a simple CMS.",
    category: "Hospitality",
    price: 99,
    currency: "USD",
    status: "available",
    features: ["Editable menu", "Reservation form", "Opening hours", "Gallery"],
    stack: ["Next.js", "Tailwind", "Sanity"],
  },
  {
    slug: "folio",
    title: "Folio",
    tagline: "Portfolio for designers and developers",
    description:
      "Case studies, writing and a contact page with motion details that make a first impression.",
    category: "Portfolio",
    price: 79,
    currency: "USD",
    status: "available",
    features: ["Case study pages", "Blog", "Cursor previews", "SEO ready"],
    stack: ["Next.js", "Motion", "Tailwind"],
  },
];
