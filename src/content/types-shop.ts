/** A website built to sell; `slug` doubles as its subdomain. */
export type SiteForSale = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  price: number;
  currency: string;
  status: "available" | "sold";
  features: string[];
  stack: string[];
  coverUrl?: string | null;
  /** Where the live demo is deployed; framed at slug.<root domain>. */
  demoUrl?: string | null;
  /** Checkout link (Gumroad, Lemon Squeezy, Stripe Payment Link...). */
  purchaseUrl?: string | null;
};
