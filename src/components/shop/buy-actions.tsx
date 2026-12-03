import { ButtonLink } from "@/components/ui/button-link";
import type { SiteForSale } from "@/content/types";
import { buyHref, formatPrice, siteUrl } from "@/lib/domain";

/** Price, Buy (checkout link or email) and the live-preview link. */
export function BuyActions({ site, email }: { site: SiteForSale; email: string }) {
  const sold = site.status === "sold";

  return (
    <div data-bp="BuyActions" className="flex flex-wrap items-center gap-3">
      <span className="mr-2 text-display-sm font-semibold text-foreground tabular-nums">
        {formatPrice(site.price, site.currency)}
      </span>
      {sold ? (
        <span className="inline-flex h-12 items-center rounded-full border border-hairline px-5 text-caption text-muted-foreground">
          Sold - ask for something similar
        </span>
      ) : (
        <ButtonLink href={buyHref(site, email)} className="bg-signal text-white">
          Buy this site
        </ButtonLink>
      )}
      <ButtonLink href={siteUrl(site.slug)} variant="secondary">
        Live preview
      </ButtonLink>
    </div>
  );
}
