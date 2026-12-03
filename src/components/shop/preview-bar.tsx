import type { SiteForSale } from "@/content/types";
import { buyHref, formatPrice, rootDomain } from "@/lib/domain";

/** Floating bar over a full-screen demo: what it is, price, buy, way back. */
export function PreviewBar({ site, email, owner }: { site: SiteForSale; email: string; owner: string }) {
  const sold = site.status === "sold";

  return (
    <div className="ink fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-full border border-hairline py-2 pr-2 pl-5 shadow-2xl sm:inset-x-6 sm:bottom-6">
      <div className="min-w-0 leading-tight">
        <p className="truncate text-caption font-semibold text-foreground">
          {site.title}
          <span className="text-signal">.</span>{" "}
          <span className="font-normal text-muted-foreground">{site.tagline}</span>
        </p>
        <a href={`https://${rootDomain}/sites/${site.slug}`} className="font-mono text-label text-muted-foreground uppercase hover:text-foreground">
          Built by {owner} - details
        </a>
      </div>
      <a
        href={sold ? `https://${rootDomain}/sites` : buyHref(site, email)}
        className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-signal px-4 text-caption font-medium text-white transition-opacity hover:opacity-90"
      >
        {sold ? "Sold - see others" : `Buy ${formatPrice(site.price, site.currency)}`}
      </a>
    </div>
  );
}
