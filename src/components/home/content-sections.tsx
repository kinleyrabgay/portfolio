import { PostList } from "@/components/blog/post-list";
import { Credentials } from "@/components/credentials/credentials";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { Section } from "@/components/layout/section";
import { WorkList } from "@/components/projects/work-list";
import { SiteGrid } from "@/components/shop/site-grid";
import type { Sections } from "@/content/api";
import type { Skill } from "@/content/data/skills";
import type { Credential, Education, Job, Post, Project, SiteForSale } from "@/content/types";
import { heading } from "@/lib/heading";

/** Thin home-page wrappers: each pairs editable heading copy with its component. */
type Base = { index: string; copy: Sections };

export function WorkSection({ index, copy, projects }: Base & { projects: Project[] }) {
  return (
    <Section id="work" index={index} {...heading(copy.work, "/projects")}>
      <WorkList projects={projects} showcase={3} limit={4} moreLabel={copy.moreWork.title} />
    </Section>
  );
}

export function SitesSection({ index, copy, sites }: Base & { sites: SiteForSale[] }) {
  return (
    <Section id="sites" index={index} {...heading(copy.sites, "/sites")}>
      <SiteGrid sites={sites.slice(0, 3)} />
    </Section>
  );
}

export function ExperienceSection({ index, copy, jobs, skills }: Base & { jobs: Job[]; skills: Skill[] }) {
  return (
    <Section id="experience" index={index} {...heading(copy.experience, "/experience")}>
      <ExperienceTimeline jobs={jobs} skills={skills} toolsLabel={copy.tools.title} />
    </Section>
  );
}

export function WritingSection({ index, copy, posts }: Base & { posts: Post[] }) {
  return (
    <Section id="writing" index={index} {...heading(copy.writing, "/blog")}>
      <PostList posts={posts.slice(0, 3)} />
    </Section>
  );
}

export function CredentialsSection({ index, copy, credentials, education }: Base & {
  credentials: Credential[];
  education: Education[];
}) {
  const title = credentials.length > 0 ? copy.credentials.title : "Education";
  return (
    <Section aligned index={index} {...heading({ ...copy.credentials, title })}>
      <Credentials credentials={credentials} education={education} />
    </Section>
  );
}
