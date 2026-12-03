import Link from "next/link";

import type { Project } from "@/content/types";

import { ProjectStage } from "./project-stage";

/**
 * One project, told the same way every time (after basement.studio): the
 * stage, then columns on the site grid - number and year in the label rail,
 * title and summary, services and the case-study link.
 */
export function ProjectShowcase({ project, index }: { project: Project; index: number }) {
  const href = `/projects/${project.slug}`;

  return (
    <article data-bp="ProjectShowcase" className="reveal group relative">
      <Link href={href} aria-label={`${project.title} case study`} className="block">
        <ProjectStage project={project} />
      </Link>

      <div className="mt-8 grid gap-6 md:grid-cols-[9rem_minmax(0,1fr)_14rem] md:gap-10">
        <div className="flex gap-3 font-mono text-label uppercase md:flex-col md:gap-1.5 md:pt-2">
          <span className="text-signal tabular-nums">{String(index + 1).padStart(2, "0")}</span>
          <span className="text-muted-foreground tabular-nums">{project.year}</span>
        </div>

        <div>
          <h3 className="text-display-sm font-semibold text-foreground">
            <Link href={href} className="transition-colors hover:text-signal">
              {project.title}
            </Link>
          </h3>
          <p className="mt-3 max-w-xl text-body text-muted-foreground text-pretty">{project.summary}</p>
        </div>

        <div className="space-y-4 md:pt-2">
          <ul className="space-y-1 font-mono text-label text-muted-foreground uppercase">
            {(project.services ?? project.tags).slice(0, 4).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link
            href={href}
            className="inline-block text-caption font-medium text-foreground underline decoration-hairline-strong underline-offset-[6px] transition-colors hover:text-signal hover:decoration-signal"
          >
            View case study
          </Link>
        </div>
      </div>
    </article>
  );
}
