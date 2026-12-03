import Image from "next/image";
import Link from "next/link";

import { MonoTags } from "@/components/ui/tags";
import type { Project } from "@/content/types";

/**
 * Compact project for the grid (after Linear's customer grid and
 * basement.studio's work index): the screenshot framed on the project's
 * own colour, then name, year, one-line summary and stack.
 */
export function ProjectCard({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`;

  return (
    <article data-bp="ProjectCard" className="reveal group">
      <Link
        href={href}
        aria-label={`${project.title} case study`}
        className="relative block aspect-[16/11] overflow-hidden rounded-3xl bg-panel"
        style={project.brandColor ? { backgroundColor: project.brandColor } : undefined}
      >
        {project.coverUrl ? (
          <div className="absolute inset-x-[7%] top-[9%] bottom-0 overflow-hidden rounded-t-xl shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
            <Image
              src={project.coverUrl}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        ) : null}
      </Link>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="text-title font-medium text-foreground">
          <Link href={href} className="transition-colors hover:text-signal">
            {project.title}
          </Link>
        </h3>
        <span className="font-mono text-label text-muted-foreground tabular-nums">{project.year}</span>
      </div>
      <p className="mt-2 line-clamp-2 text-body text-muted-foreground text-pretty">{project.summary}</p>
      <MonoTags tags={project.tags.slice(0, 3)} className="mt-3" />
    </article>
  );
}
