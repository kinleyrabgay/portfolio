import { defineQuery } from "next-sanity";

const postFields = /* groq */ `
  "slug": slug.current,
  title,
  excerpt,
  publishedAt,
  tags,
  "coverUrl": cover.asset->url,
  "coverAlt": cover.alt,
  "readingMinutes": round(length(pt::text(body)) / 5 / 220)
`;

export const postsQuery = defineQuery(`
  *[_type == "post" && defined(slug.current) && publishedAt <= now()]
    | order(publishedAt desc){ ${postFields} }
`);

export const postQuery = defineQuery(`
  *[_type == "post" && slug.current == $slug][0]{
    ${postFields},
    body[]{
      ...,
      _type == "image" => { ..., "url": asset->url, "dimensions": asset->metadata.dimensions }
    }
  }
`);

