import type { Settings } from "@/content/api";
import type { Post, StackGroup } from "@/content/types";

/** schema.org Person for the home page. */
export function personJsonLd(settings: Settings, stack: StackGroup[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.name,
    jobTitle: settings.role,
    url: settings.siteUrl,
    email: `mailto:${settings.email}`,
    image: settings.avatarUrl ?? undefined,
    address: { "@type": "PostalAddress", addressLocality: settings.location },
    sameAs: settings.socials
      .map((social) => social.href)
      .filter((href) => href.startsWith("http")),
    knowsAbout: stack.flatMap((group) => group.items).slice(0, 12),
  };
}

/** schema.org BlogPosting for an article page. */
export function postJsonLd(post: Post, settings: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    url: new URL(`/blog/${post.slug}`, settings.siteUrl).toString(),
    image: post.coverUrl ?? undefined,
    author: { "@type": "Person", name: settings.name, url: settings.siteUrl },
  };
}
