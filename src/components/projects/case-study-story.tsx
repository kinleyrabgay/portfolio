import type { Project } from "@/content/types";

/** Results numbers, then starting point / solution / result. */
export function CaseStudyStory({ project }: { project: Project }) {
  const chapters = [
    ["The starting point", project.challenge],
    ["The solution", project.solution ?? project.summary],
    ["The result", project.result],
  ].filter(([, body]) => Boolean(body)) as [string, string][];

  return (
    <div data-bp="CaseStudyStory" className="space-y-14">
      {project.metrics && project.metrics.length > 0 ? (
        <dl className="grid gap-6 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="reveal flex flex-col-reverse border-t border-hairline pt-4">
              <dt className="mt-2 text-caption text-muted-foreground">{metric.label}</dt>
              <dd className="text-display font-semibold whitespace-nowrap text-foreground tabular-nums">{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {chapters.map(([title, body]) => (
        <section key={title} className="reveal space-y-4">
          <h2 className="text-title font-semibold text-foreground">{title}</h2>
          <p className="max-w-2xl text-lead text-foreground/85 text-pretty">{body}</p>
        </section>
      ))}
    </div>
  );
}
