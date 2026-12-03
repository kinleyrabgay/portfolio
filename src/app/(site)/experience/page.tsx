import type { Metadata } from "next";

import { pageMeta } from "@/lib/page-meta";
import { Container } from "@/components/layout/container";
import { Credentials } from "@/components/credentials/credentials";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { getCredentials, getEducation, getJobs, getSections, getSkills } from "@/content/api";
import { heading } from "@/lib/heading";

export function generateMetadata(): Promise<Metadata> {
  return pageMeta("pageExperience", "/experience");
}

export default async function ExperiencePage() {
  const [jobs, education, credentials, skills, copy] = await Promise.all([
    getJobs(), getEducation(), getCredentials(), getSkills(), getSections(),
  ]);

  return (
    <Container>
      <PageHeader
        eyebrow={`${jobs.length} roles`}
        title={copy.pageExperience.title}
        description={copy.pageExperience.description}
      />

      <ExperienceTimeline jobs={jobs} skills={skills} toolsLabel={copy.tools.title} />

      <Section className="pb-28" {...heading({ ...copy.credentials, title: credentials.length > 0 ? copy.credentials.title : "Education" })}>
        <Credentials credentials={credentials} education={education} />
      </Section>
    </Container>
  );
}
