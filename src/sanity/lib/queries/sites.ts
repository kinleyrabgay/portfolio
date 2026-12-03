import { defineQuery } from "next-sanity";

export const sitesQuery = defineQuery(`
  *[_type == "siteForSale" && defined(slug.current)] | order(order asc){
    "slug": slug.current,
    title, tagline, description, category, price, currency, status,
    features, stack, demoUrl, purchaseUrl,
    "coverUrl": cover.asset->url
  }
`);
