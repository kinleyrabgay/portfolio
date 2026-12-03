import type { SiteForSale } from "@/content/types";

import { SiteCard } from "./site-card";

export function SiteGrid({ sites }: { sites: SiteForSale[] }) {
  if (sites.length === 0) {
    return <p className="text-body text-muted-foreground">New sites are on the way - check back soon.</p>;
  }
  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {sites.map((site) => (
        <SiteCard key={site.slug} site={site} />
      ))}
    </div>
  );
}
