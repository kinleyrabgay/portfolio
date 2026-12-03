import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Credentials } from "@/components/credentials/credentials";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { getCredentials, getEducation, getJobs } from "@/content/api";

export const metadata: Metadata = {
  title: "Experience",
  description: "Where I've worked and what I did there.",
};

export default async function ExperiencePage() {
  const [jobs, education, credentials] = await Promise.all([
    getJobs(),
    getEducation(),
    getCredentials(),
  ]);

  return (
    <Container>
      <PageHeader
        eyebrow={`${jobs.length} roles`}
        title="Experience"
        description="Where I've worked, what I owned, and what I shipped there."
      />

      <ExperienceTimeline jobs={jobs} />

      <Section
        className="pb-28"
        label="Credentials"
        title="Education & certifications"
      >
        <Credentials credentials={credentials} education={education} />
      </Section>
    </Container>
  );
}
