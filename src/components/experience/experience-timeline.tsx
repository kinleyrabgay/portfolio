import type { Job } from "@/content/types";

import { CompanyBlock } from "./company-block";
import { groupByCompany } from "./group-jobs";
import { SkillsGrid } from "./skills-grid";
import { totalYears } from "./years";

/**
 * Skills & experience: a sticky logo grid of tools beside the career
 * timeline, roles grouped under each company.
 */
export function ExperienceTimeline({ jobs }: { jobs: Job[] }) {
  if (jobs.length === 0) return null;
  const groups = groupByCompany(jobs);

  return (
    <div data-bp="ExperienceTimeline" className="grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
      <SkillsGrid />
      <div>
        <p className="mb-5 font-mono text-label text-muted-foreground uppercase">
          {totalYears(jobs)}+ years / {groups.length} companies / {jobs.length} roles
        </p>
        <ol className="border-b border-hairline">
          {groups.map((group) => (
            <CompanyBlock key={group.company + group.range} group={group} />
          ))}
        </ol>
      </div>
    </div>
  );
}
