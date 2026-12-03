import { ExternalLink } from "lucide-react";

import type { SiteForSale } from "@/content/types";
import { siteHost, siteUrl } from "@/lib/domain";

import { SiteThumb } from "./site-thumb";

/**
 * v0-style framed preview: URL bar showing the site's own subdomain, the live
 * demo in an iframe below. Falls back to the thumbnail until a demo exists.
 */
export function BrowserFrame({ site }: { site: SiteForSale }) {
  return (
    <figure data-bp="BrowserFrame" className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_30px_80px_-30px_rgb(0_0_0/0.35)]">
      <figcaption className="flex items-center gap-3 border-b border-hairline px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-hairline-strong" />
          <span className="size-2.5 rounded-full bg-hairline-strong" />
          <span className="size-2.5 rounded-full bg-hairline-strong" />
        </span>
        <span className="mx-auto truncate rounded-md bg-background px-3 py-1 font-mono text-label text-muted-foreground">
          {siteHost(site.slug)}
        </span>
        <a href={siteUrl(site.slug)} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
          <ExternalLink className="size-4" aria-hidden />
          <span className="sr-only">Open {site.title} full screen</span>
        </a>
      </figcaption>

      <div className="relative aspect-[16/10] bg-background">
        {site.demoUrl ? (
          <iframe
            src={site.demoUrl}
            title={`${site.title} live demo`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            className="absolute inset-0 size-full"
          />
        ) : (
          <SiteThumb site={site} sizes="(min-width: 1152px) 1088px, 100vw" />
        )}
      </div>
    </figure>
  );
}
