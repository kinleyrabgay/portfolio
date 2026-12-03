import { Eyebrow } from "@/components/ui/eyebrow";
import { PillTags } from "@/components/ui/tags";
import type { Project } from "@/content/types";

/** Left sidebar of a case study: who, when, what, with what. */
export function CaseStudyMeta({ project }: { project: Project }) {
  const rows: [string, React.ReactNode][] = [
    ["Client", project.client],
    ["Year", project.year],
    ["Role", project.role],
    ["Services", project.services?.join(", ")],
  ];

  return (
    <aside data-bp="CaseStudyMeta" className="space-y-0 lg:sticky lg:top-28 lg:self-start">
      {rows
        .filter(([, value]) => Boolean(value))
        .map(([label, value]) => (
          <div key={label} className="border-t border-hairline py-4">
            <Eyebrow>{label}</Eyebrow>
            <p className="mt-1.5 text-body text-foreground">{value}</p>
          </div>
        ))}
      <div className="border-t border-hairline py-4">
        <Eyebrow>Technology</Eyebrow>
        <PillTags tags={project.tags} className="mt-2.5" />
      </div>
      <div className="flex flex-wrap gap-4 border-t border-hairline pt-4 text-caption font-medium">
        {project.href ? (
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-signal">
            Visit live site
          </a>
        ) : null}
        {project.repo ? (
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
            Source code
          </a>
        ) : null}
      </div>
    </aside>
  );
}
