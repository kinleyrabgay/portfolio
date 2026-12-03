import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { SiteGrid } from "@/components/shop/site-grid";
import { getSites } from "@/content/api";
import { rootDomain } from "@/lib/domain";

export const metadata: Metadata = {
  title: "Sites for sale",
  description: "Production-ready websites I designed and built, ready to make yours.",
  alternates: { canonical: "/sites" },
};

export default async function SitesPage() {
  const sites = await getSites();
  const available = sites.filter((site) => site.status === "available").length;

  return (
    <Container>
      <PageHeader
        eyebrow={`${available} available`}
        title="Sites for sale"
        description={`Websites I designed and built end to end. Each one runs live at its own address on ${rootDomain} - try it, then make it yours.`}
      />
      <div className="pb-28">
        <SiteGrid sites={sites} />
      </div>
    </Container>
  );
}
