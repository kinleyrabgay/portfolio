/** The domain the portfolio lives on; every site for sale gets a subdomain. */
export const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "kinleyrabgay.com";

export function siteHost(slug: string) {
  return `${slug}.${rootDomain}`;
}

export function siteUrl(slug: string) {
  return `https://${siteHost(slug)}`;
}

export function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

/** Checkout link if set, otherwise an email to me about this site. */
export function buyHref(site: { title: string; purchaseUrl?: string | null }, email: string) {
  if (site.purchaseUrl) return site.purchaseUrl;
  const subject = encodeURIComponent(`Buying ${site.title}`);
  return `mailto:${email}?subject=${subject}`;
}
