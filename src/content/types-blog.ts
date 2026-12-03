/** Blog content types. */

/** Loose Portable Text shape - enough for rendering and placeholders. */
export type PortableBlock = {
  _type: string;
  _key: string;
  [key: string]: unknown;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  tags: string[];
  coverUrl?: string | null;
  coverAlt?: string | null;
  readingMinutes?: number | null;
};

export type PostWithBody = Post & { body: PortableBlock[] };
