import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { WorkList } from "@/components/projects/work-list";
import { getProjects } from "@/content/api";

export const metadata: Metadata = {
  title: "Projects",
  description: "Web apps and sites I've designed, built and optimised.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <Container>
      <PageHeader
        eyebrow={`${projects.length} projects`}
        title="Work"
        description="Web apps and sites I've designed, built and optimised - spanning product UI, backend systems and performance work."
      />

      <div className="pb-28">
        <WorkList projects={projects} showcase={1} />
      </div>
    </Container>
  );
}
