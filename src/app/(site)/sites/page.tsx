import type { Metadata } from "next";

import { pageMeta } from "@/lib/page-meta";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { SiteGrid } from "@/components/shop/site-grid";
import { getSections, getSites } from "@/content/api";
import { rootDomain } from "@/lib/domain";

export async function generateMetadata(): Promise<Metadata> {
  const [meta, sites] = await Promise.all([pageMeta("pageSites", "/sites"), getSites()]);
  // Nothing listed yet: keep the empty page out of search results.
  return sites.length > 0 ? meta : { ...meta, robots: { index: false } };
}

export default async function SitesPage() {
  const [sites, copy] = await Promise.all([getSites(), getSections()]);
  const available = sites.filter((site) => site.status === "available").length;

  return (
    <Container>
      <PageHeader
        eyebrow={available > 0 ? `${available} available` : "Coming soon"}
        title={copy.pageSites.title}
        description={copy.pageSites.description?.replaceAll("{domain}", rootDomain)}
      />
      <div className="pb-28">
        {sites.length > 0 ? (
          <SiteGrid sites={sites} />
        ) : (
          <p className="max-w-xl text-body text-muted-foreground">
            The first sites are being finished. Want one built for you in the meantime? Get in touch below.
          </p>
        )}
      </div>
    </Container>
  );
}
