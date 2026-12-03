import { groupByCompany } from "@/components/experience/group-jobs";
import { totalYears } from "@/components/experience/years";
import { Section } from "@/components/layout/section";
import type { Settings } from "@/content/api";
import type { Job } from "@/content/types";

import { ProfileCard } from "./profile-card";
import { ProofRows, type Proof } from "./proof-rows";

/**
 * About (after metic. + Kalstore: identity panel beside the story;
 * Instrument: numbers that carry their reason). The first paragraph reads
 * as a lead, the rest as body, and every number comes from real data.
 */
export function AboutSection({ settings, jobs, label }: { settings: Settings; jobs: Job[]; label?: string }) {
  const { about } = settings;
  const [lead, ...rest] = about.story;
  const companies = groupByCompany(jobs);
  const current = jobs[0];
  const firstYear = jobs.at(-1)?.dates.match(/\d{4}/)?.[0];

  // Numbers from Sanity when set; otherwise computed from the jobs.
  const proof: Proof[] = settings.proof.length > 0 ? settings.proof : [
    { value: totalYears(jobs), plus: true, unit: "years", note: `Shipping software since my first internship in ${firstYear}.` },
    { value: companies.length, unit: "companies", note: "From internships to founding my own." },
  ];

  return (
    <Section aligned id="about" index="01" label={label} title={about.statement} accent={about.accent}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:order-2">
            <p className="reveal text-title font-medium text-foreground text-pretty">{lead}</p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="reveal mt-5 text-body text-foreground/75 text-pretty">
                {paragraph}
              </p>
            ))}
            <div className="mt-12">
              <ProofRows items={proof} />
            </div>
          </div>
          <div className="lg:order-1 lg:self-start">
            <ProfileCard settings={settings} now={current ? `${current.title}, ${current.company}` : settings.availability} />
          </div>
        </div>
    </Section>
  );
}
