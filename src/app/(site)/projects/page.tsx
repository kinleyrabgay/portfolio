import type { Metadata } from "next";

import { pageMeta } from "@/lib/page-meta";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { WorkList } from "@/components/projects/work-list";
import { getProjects, getSections } from "@/content/api";

export function generateMetadata(): Promise<Metadata> {
  return pageMeta("pageProjects", "/projects");
}

export default async function ProjectsPage() {
  const [projects, copy] = await Promise.all([getProjects(), getSections()]);

  return (
    <Container>
      <PageHeader
        eyebrow={`${projects.length} projects`}
        title={copy.pageProjects.title}
        description={copy.pageProjects.description}
      />

      <div className="pb-28">
        <WorkList projects={projects} showcase={1} moreLabel={copy.moreWork.title} />
      </div>
    </Container>
  );
}
