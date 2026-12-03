import { Band } from "@/components/layout/band";
import { AboutSection } from "@/components/home/about-section";
import {
  CredentialsSection,
  ExperienceSection,
  SitesSection,
  WorkSection,
  WritingSection,
} from "@/components/home/content-sections";
import { Hero } from "@/components/home/hero/hero";
import { InterestsSection } from "@/components/home/interests-section";
import { ServicesSection } from "@/components/home/services-section";
import { StackBands } from "@/components/stack/stack-bands";
import { JsonLd } from "@/components/ui/json-ld";
import * as api from "@/content/api";
import { personJsonLd } from "@/lib/seo";
import { stripItems } from "@/lib/strip";

/** Dark hero peak, light middle; every word on the page comes from Sanity. */
export default async function Home() {
  const [settings, copy, disciplines, skills, stack, projects, sites, jobs, posts, credentials, education] =
    await Promise.all([
      api.getSettings(), api.getSections(), api.getDisciplines(), api.getSkills(),
      api.getStackGroups(), api.getProjects(), api.getSites(), api.getJobs(),
      api.getPosts(), api.getCredentials(), api.getEducation(),
    ]);

  return (
    <>
      <JsonLd data={personJsonLd(settings, stack)} />
      <Hero settings={settings} roles={settings.roles} items={stripItems(projects, sites)} />

      <Band><AboutSection settings={settings} jobs={jobs} label={copy.about.label} /></Band>
      <Band tone="tinted"><WorkSection index="02" copy={copy} projects={projects} /></Band>
      <Band><SitesSection index="03" copy={copy} sites={sites} /></Band>
      <Band tone="tinted"><ServicesSection index="04" copy={copy.services} disciplines={disciplines} /></Band>
      <Band bleed className="py-16 sm:py-20"><StackBands groups={stack} /></Band>
      <Band tone="tinted"><ExperienceSection index="05" copy={copy} jobs={jobs} skills={skills} /></Band>
      <Band><WritingSection index="06" copy={copy} posts={posts} /></Band>
      <Band tone="tinted">
        <CredentialsSection index="07" copy={copy} credentials={credentials} education={education} />
      </Band>
      <Band>
        <InterestsSection
          index="08"
          copy={copy.outside}
          blurb={settings.interestsBlurb}
          interests={settings.interests}
          photos={settings.interestPhotos}
          location={settings.location}
        />
      </Band>
    </>
  );
}
