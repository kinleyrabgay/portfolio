import Image from "next/image";

import type { SiteForSale } from "@/content/types";
import { siteHost } from "@/lib/domain";

/**
 * Listing thumbnail: the real screenshot when set, otherwise a typographic
 * tile with the site's own subdomain - honest about being a placeholder.
 */
export function SiteThumb({ site, sizes }: { site: SiteForSale; sizes: string }) {
  if (site.coverUrl) {
    return (
      <Image
        src={site.coverUrl}
        alt={`${site.title} preview`}
        fill
        sizes={sizes}
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-[radial-gradient(var(--grid-line)_1.2px,transparent_1.2px)] [background-size:16px_16px] p-5">
      <span className="font-mono text-label text-muted-foreground lowercase">{siteHost(site.slug)}</span>
      <span className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.85] font-semibold tracking-[-0.06em] text-foreground transition-transform duration-700 group-hover:-translate-y-1">
        {site.title}
        <span className="text-signal">.</span>
      </span>
      <span className="font-mono text-label text-muted-foreground uppercase">{site.category}</span>
    </div>
  );
}
