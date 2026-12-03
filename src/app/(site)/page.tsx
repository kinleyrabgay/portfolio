import { Band } from "@/components/layout/band";
import { AboutSection } from "@/components/home/about-section";
import { ContactSection } from "@/components/home/contact-section";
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

/** Dark hero peak, light middle, dark contact peak. */
export default async function Home() {
  const [settings, about, extras, disciplines, stack, projects, sites, jobs, posts, credentials, education] =
    await Promise.all([
      api.getSettings(), api.getAbout(), api.getProfileExtras(), api.getDisciplines(),
      api.getStackGroups(), api.getProjects(), api.getSites(), api.getJobs(),
      api.getPosts(), api.getCredentials(), api.getEducation(),
    ]);

  return (
    <>
      <JsonLd data={personJsonLd(settings, stack)} />
      <Hero settings={settings} roles={extras.roles} items={stripItems(projects, sites)} />

      <Band><AboutSection settings={settings} about={about} jobs={jobs} /></Band>
      <Band tone="tinted"><WorkSection index="02" projects={projects} /></Band>
      <Band><SitesSection index="03" sites={sites} /></Band>
      <Band tone="tinted"><ServicesSection index="04" disciplines={disciplines} /></Band>
      <Band bleed className="py-16 sm:py-20"><StackBands groups={stack} /></Band>
      <Band tone="tinted"><ExperienceSection index="05" jobs={jobs} /></Band>
      <Band><WritingSection index="06" posts={posts} /></Band>
      <Band tone="tinted">
        <CredentialsSection index="07" credentials={credentials} education={education} />
      </Band>
      <Band>
        <InterestsSection
          index="08"
          blurb={settings.interestsBlurb}
          interests={settings.interests}
          photos={settings.interestPhotos}
          location={settings.location}
        />
      </Band>

      <ContactSection index="09" settings={settings} />
    </>
  );
}
