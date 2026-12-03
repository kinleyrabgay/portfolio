import type { StripItem } from "@/components/home/hero/project-strip";
import type { Project, SiteForSale } from "@/content/types";
import { formatPrice } from "@/lib/domain";

/** Hero ticker items: case studies first, then sites for sale with price. */
export function stripItems(projects: Project[], sites: SiteForSale[]): StripItem[] {
  return [
    ...projects.map((p) => ({
      key: `p-${p.slug}`,
      title: p.title,
      meta: `${p.tags[0] ?? "Project"} / ${p.year}`,
      href: `/projects/${p.slug}`,
      imageUrl: p.coverUrl,
    })),
    ...sites
      .filter((s) => s.status === "available")
      .map((s) => ({
        key: `s-${s.slug}`,
        title: s.title,
        meta: `For sale / ${formatPrice(s.price, s.currency)}`,
        href: `/sites/${s.slug}`,
        imageUrl: s.coverUrl,
      })),
  ];
}
