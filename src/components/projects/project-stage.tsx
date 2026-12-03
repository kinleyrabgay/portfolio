import { BrowserWindow, Phone } from "@/components/ui/devices";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

import { ProjectCover } from "./project-cover";

/**
 * The project's stage (after Analogue / Sketch): its brand colour as a
 * backdrop, the real desktop screen centred in a browser window and the real
 * mobile screen in a phone overlapping its lower right edge. Falls back to
 * the type cover.
 */
export function ProjectStage({ project, className }: { project: Project; className?: string }) {
  const color = project.brandColor ?? "var(--panel)";

  return (
    <div
      data-bp="ProjectStage"
      className={cn("reveal-clip relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[16/9]", className)}
      style={{
        backgroundColor: color,
        backgroundImage: "radial-gradient(120% 90% at 20% 0%, rgb(255 255 255 / 0.18), transparent 60%)",
      }}
    >
      {project.coverUrl ? (
        <>
          <BrowserWindow
            src={project.coverUrl}
            alt={`${project.title} on desktop`}
            sizes="(min-width: 1152px) 800px, 80vw"
            className="absolute top-1/2 left-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.1,1)] group-hover:-translate-y-[calc(50%+6px)] sm:w-[70%]"
          />
          {project.mobileUrl ? (
            <Phone
              src={project.mobileUrl}
              alt={`${project.title} on mobile`}
              sizes="(min-width: 1152px) 240px, 25vw"
              className="absolute right-[5%] bottom-[-12%] w-[22%] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.1,1)] group-hover:-translate-y-3 sm:right-[8%] sm:w-[17%]"
            />
          ) : null}
        </>
      ) : (
        <ProjectCover project={project} />
      )}
    </div>
  );
}
