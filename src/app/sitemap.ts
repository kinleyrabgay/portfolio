import type { MetadataRoute } from "next";

import { getPosts, getProjects, getSettings, getSites } from "@/content/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, posts, projects, sites] = await Promise.all([
    getSettings(),
    getPosts(),
    getProjects(),
    getSites(),
  ]);
  const url = (path: string) => new URL(path, settings.siteUrl).toString();

  const paths = ["/", "/projects", "/sites", "/experience", "/stack", "/resume", "/blog"];
  const pages = paths.filter((p) => sites.length > 0 || p !== "/sites").map(
    (path) => ({
      url: url(path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
    }),
  );

  const articles = posts.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: new Date(post.publishedAt),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const details = [
    ...projects.map((p) => url(`/projects/${p.slug}`)),
    ...sites.map((s) => url(`/sites/${s.slug}`)),
  ].map((u) => ({ url: u, changeFrequency: "monthly" as const, priority: 0.7 }));

  return [...pages, ...details, ...articles];
}
