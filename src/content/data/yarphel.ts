import type { Project } from "@/content/types";

/** Real project - screenshots in public/projects/yarphel. Story: /blog/building-yarphel. */
export const yarphel: Project = {
  slug: "yarphel",
  title: "Yarphel",
  summary:
    "GST billing and stock for businesses in Bhutan. A phone becomes a GST-ready counter, and every bill updates stock - shop app, shopper app, website and API, built end to end.",
  year: "2026",
  tags: ["Flutter", "Go", "Next.js", "PostgreSQL"],
  href: "https://www.yarphel.com/",
  featured: true,
  coverUrl: "/projects/yarphel/cover.png",
  mobileUrl: "/projects/yarphel/mobile.png",
  brandColor: "#0c1848",
  gallery: ["/projects/yarphel/full.png", "/projects/yarphel/mobile.png"],
  role: "Product, design, mobile, backend & web",
  client: "Own product",
  services: ["Product strategy", "UI/UX design", "Flutter apps", "Go API", "Website"],
  metrics: [
    { value: "7 wks", label: "First commit to store-ready release" },
    { value: "210", label: "Commits" },
    { value: "4", label: "Apps in one monorepo" },
  ],
  challenge:
    "Bhutan introduced a 5% GST on 1 January 2026. Shops needed correct GST invoices at the counter, and inventory-only apps were no longer enough: stock is only right when the sale updates it.",
  solution:
    "A Flutter shop app where billing comes first and every bill writes into stock, with sales that keep working offline and sync when the signal returns. Behind it, a Go API on Postgres with rotating, hashed refresh tokens and one error shape written for people. Otto, the in-app helper, answers questions about the business and turns a photo of a supplier bill into stock.",
  result:
    "A store-ready Android release seven weeks after the first commit, a shared design system across two Flutter apps, and a website at yarphel.com with open sign-up.",
};
