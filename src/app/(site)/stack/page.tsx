import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { StackGrid } from "@/components/stack/stack-grid";
import { getStackGroups } from "@/content/api";

export const metadata: Metadata = {
  title: "Tech Stack",
  description: "Comprehensive list of tools and technologies I use.",
};

export default async function StackPage() {
  const stackGroups = await getStackGroups();
  const total = stackGroups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <Container>
      <PageHeader
        eyebrow={`${total} tools`}
        title="Stack"
        description="The tools and technologies I work with day to day, grouped by where they sit in a build."
      />

      <div className="pb-28">
        <StackGrid groups={stackGroups} />
      </div>
    </Container>
  );
}
