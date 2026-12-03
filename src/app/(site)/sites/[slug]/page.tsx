import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { BrowserFrame } from "@/components/shop/browser-frame";
import { BuyActions } from "@/components/shop/buy-actions";
import { SiteFeatures } from "@/components/shop/site-features";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Period } from "@/components/ui/period";
import { PillTags } from "@/components/ui/tags";
import { getSettings, getSite, getSites } from "@/content/api";
import { rise } from "@/lib/motion";

export async function generateStaticParams() {
  return (await getSites()).map((site) => ({ slug: site.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sites/[slug]">): Promise<Metadata> {
  const site = await getSite((await params).slug);
  if (!site) return {};
  return {
    title: `${site.title} - ${site.tagline}`,
    description: site.description,
    alternates: { canonical: `/sites/${site.slug}` },
  };
}

/** Template detail (after Contra): pitch, price, buy, then the live frame (after v0). */
export default async function SitePage({ params }: PageProps<"/sites/[slug]">) {
  const { slug } = await params;
  const [site, settings] = await Promise.all([getSite(slug), getSettings()]);
  if (!site) notFound();

  return (
    <Container className="pt-32 pb-28 sm:pt-36">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Sites for sale", href: "/sites" }, { label: site.title }]} />

      <div className="rise mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end" style={rise(80)}>
        <div>
          <h1 className="text-hero font-semibold text-foreground">
            <Period>{site.title}</Period>
          </h1>
          <p className="mt-3 font-serif text-display-sm text-muted-foreground italic">{site.tagline}</p>
        </div>
        <div className="space-y-6">
          <p className="text-lead text-muted-foreground text-pretty">{site.description}</p>
          <PillTags tags={site.stack} />
          <BuyActions site={site} email={settings.email} />
        </div>
      </div>

      <div className="rise mt-14" style={rise(160)}>
        <BrowserFrame site={site} />
      </div>

      <SiteFeatures features={site.features} included={settings.shopIncluded} />
    </Container>
  );
}
