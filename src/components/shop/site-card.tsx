import Link from "next/link";

import type { SiteForSale } from "@/content/types";
import { formatPrice } from "@/lib/domain";

import { SiteThumb } from "./site-thumb";

/** Framer/Webflow template card: thumbnail, name with price, category. */
export function SiteCard({ site }: { site: SiteForSale }) {
  const sold = site.status === "sold";

  return (
    <article data-bp="SiteCard" className="reveal group relative">
      <div className="reveal-clip relative aspect-[4/3] overflow-hidden rounded-2xl border border-hairline bg-panel">
        <SiteThumb site={site} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
        {sold ? (
          <span className="absolute top-3 right-3 rounded-full bg-ink px-2.5 py-1 font-mono text-label text-background uppercase">
            Sold
          </span>
        ) : null}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-heading font-semibold text-foreground">
          <Link
            href={`/sites/${site.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {site.title}
          </Link>
        </h3>
        <span className={sold ? "text-caption text-muted-foreground line-through" : "text-caption font-medium text-foreground"}>
          {formatPrice(site.price, site.currency)}
        </span>
      </div>
      <p className="mt-1 text-caption text-muted-foreground">
        {site.tagline}
        <span className="text-hairline-strong"> / </span>
        {site.category}
      </p>
    </article>
  );
}
