import Image from "next/image";

import type { Project } from "@/content/types";

/**
 * Cover for a project. A Sanity screenshot when there is one; otherwise a
 * typographic tile - dot grid, the name set large, facts in the corners -
 * after Figma's case-study cards. Honest about having no screenshot.
 */
export function ProjectCover({ project }: { project: Project }) {
  if (project.coverUrl) {
    return (
      <Image
        src={project.coverUrl}
        alt=""
        fill
        sizes="(min-width: 768px) 60vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-[radial-gradient(var(--grid-line)_1.2px,transparent_1.2px)] [background-size:18px_18px] p-6 sm:p-8">
      <div className="flex items-start justify-between font-mono text-label text-muted-foreground uppercase">
        <span>{project.year}</span>
        <span>{project.slug}</span>
      </div>

      <p className="text-[clamp(3rem,9vw,7rem)] leading-[0.85] font-semibold tracking-[-0.06em] text-foreground transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.1,1)] group-hover:-translate-y-1">
        {project.title}
        <span className="text-signal">.</span>
      </p>

      <p className="font-mono text-label text-muted-foreground uppercase">
        {project.tags.slice(0, 3).join(" / ")}
      </p>
    </div>
  );
}
