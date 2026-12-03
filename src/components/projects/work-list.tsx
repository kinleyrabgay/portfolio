import { SubHeader } from "@/components/layout/sub-header";
import type { Project } from "@/content/types";

import { ProjectCard } from "./project-card";
import { ProjectShowcase } from "./project-showcase";

/**
 * The lead projects as full-width showcases, then the rest as a two-column
 * grid so a long list stays scannable. `limit` caps the grid (home page).
 */
export function WorkList({
  projects,
  showcase = 4,
  limit,
  moreLabel = "More work",
}: {
  projects: Project[];
  moreLabel?: string;
  showcase?: number;
  limit?: number;
}) {
  const ordered = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  if (ordered.length === 0) return null;

  const lead = ordered.slice(0, showcase);
  const rest = ordered.slice(showcase, limit === undefined ? undefined : showcase + limit);

  return (
    <div data-bp="WorkList" className="space-y-24 sm:space-y-32">
      {lead.map((project, i) => (
        <ProjectShowcase key={project.slug} project={project} index={i} />
      ))}

      {rest.length > 0 ? (
        <section aria-label="More work">
          <SubHeader label={moreLabel} count={rest.length} as="h2" className="mb-8" />
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
