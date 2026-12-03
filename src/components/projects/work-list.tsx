import type { Project } from "@/content/types";

import { ProjectShowcase } from "./project-showcase";

/** Every project as a full-width showcase, featured one first. */
export function WorkList({ projects }: { projects: Project[] }) {
  const ordered = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  if (ordered.length === 0) return null;

  return (
    <div data-bp="WorkList" className="space-y-24 sm:space-y-32">
      {ordered.map((project, i) => (
        <ProjectShowcase key={project.slug} project={project} index={i} />
      ))}
    </div>
  );
}
