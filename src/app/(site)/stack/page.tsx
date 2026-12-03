import type { Metadata } from "next";

import { pageMeta } from "@/lib/page-meta";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { StackGrid } from "@/components/stack/stack-grid";
import { getSections, getStackGroups } from "@/content/api";

export function generateMetadata(): Promise<Metadata> {
  return pageMeta("pageStack", "/stack");
}

export default async function StackPage() {
  const [stackGroups, copy] = await Promise.all([getStackGroups(), getSections()]);
  const total = stackGroups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <Container>
      <PageHeader
        eyebrow={`${total} tools`}
        title={copy.pageStack.title}
        description={copy.pageStack.description}
      />

      <div className="pb-28">
        <StackGrid groups={stackGroups} />
      </div>
    </Container>
  );
}
