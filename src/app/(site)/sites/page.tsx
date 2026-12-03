import type { Metadata } from "next";

import { pageMeta } from "@/lib/page-meta";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { SiteGrid } from "@/components/shop/site-grid";
import { getSections, getSites } from "@/content/api";
import { rootDomain } from "@/lib/domain";

export function generateMetadata(): Promise<Metadata> {
  return pageMeta("pageSites", "/sites");
}

export default async function SitesPage() {
  const [sites, copy] = await Promise.all([getSites(), getSections()]);
  const available = sites.filter((site) => site.status === "available").length;

  return (
    <Container>
      <PageHeader
        eyebrow={`${available} available`}
        title={copy.pageSites.title}
        description={copy.pageSites.description?.replaceAll("{domain}", rootDomain)}
      />
      <div className="pb-28">
        <SiteGrid sites={sites} />
      </div>
    </Container>
  );
}
