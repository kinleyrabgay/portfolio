import "server-only";

import { postQuery, postsQuery } from "@/sanity/lib/queries";
import { sanityFetch } from "@/sanity/lib/fetch";
import { posts as placeholders } from "@/content/data/posts";
import type { Post, PostWithBody } from "@/content/types";

import { nonEmpty } from "./utils";

/** Lightweight list shape - bodies stripped so list pages stay small. */
function toSummary(post: PostWithBody): Post {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
    tags: post.tags,
    readingMinutes: post.readingMinutes,
    coverUrl: post.coverUrl,
    coverAlt: post.coverAlt,
  };
}

async function fetchLivePosts() {
  return nonEmpty(
    await sanityFetch<Post[]>({ query: postsQuery, tags: ["post"] }),
  );
}

export async function getPosts(): Promise<Post[]> {
  return (await fetchLivePosts()) ?? placeholders.map(toSummary);
}

export async function getPost(slug: string): Promise<PostWithBody | null> {
  const data = await sanityFetch<PostWithBody>({
    query: postQuery,
    params: { slug },
    tags: ["post"],
  });
  if (data) return { ...data, body: data.body ?? [] };

  // Placeholders only while the dataset has no posts at all, so a deleted
  // Sanity post 404s instead of resurrecting a placeholder.
  if (await fetchLivePosts()) return null;
  return placeholders.find((post) => post.slug === slug) ?? null;
}
