import { PostList } from "@/components/blog/post-list";
import { Credentials } from "@/components/credentials/credentials";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { Section } from "@/components/layout/section";
import { WorkList } from "@/components/projects/work-list";
import { SiteGrid } from "@/components/shop/site-grid";
import type { Credential, Education, Job, Post, Project, SiteForSale } from "@/content/types";

/** Thin home-page wrappers: each pairs a Section header with its component. */

export function WorkSection({ index, projects }: { index: string; projects: Project[] }) {
  return (
    <Section id="work" index={index} label="Work" title="Selected work" accent="work"
      description="Products and systems I've designed, built and shipped - from schema to the pixels people touch."
      action={{ label: "All projects", href: "/projects" }}>
      <WorkList projects={projects} showcase={3} limit={4} />
    </Section>
  );
}

export function SitesSection({ index, sites }: { index: string; sites: SiteForSale[] }) {
  return (
    <Section id="sites" index={index} label="Sites for sale" title="Ready-made, made by me" accent="made by me"
      description="Websites I designed and built to sell. Each runs live on its own subdomain - try it, then make it yours."
      action={{ label: "Browse all sites", href: "/sites" }}>
      <SiteGrid sites={sites.slice(0, 3)} />
    </Section>
  );
}

export function ExperienceSection({ index, jobs }: { index: string; jobs: Job[] }) {
  return (
    <Section id="experience" index={index} label="Skills & experience" title="The road so far" accent="so far"
      action={{ label: "Full history", href: "/experience" }}>
      <ExperienceTimeline jobs={jobs} />
    </Section>
  );
}

export function WritingSection({ index, posts }: { index: string; posts: Post[] }) {
  return (
    <Section id="writing" index={index} label="Writing" title="Notes from the build" accent="the build"
      action={{ label: "All posts", href: "/blog" }}>
      <PostList posts={posts.slice(0, 3)} />
    </Section>
  );
}

export function CredentialsSection({ index, credentials, education }: {
  index: string;
  credentials: Credential[];
  education: Education[];
}) {
  return (
    <Section aligned index={index} label="Credentials" title={credentials.length > 0 ? "Education & certifications" : "Education"}>
      <Credentials credentials={credentials} education={education} />
    </Section>
  );
}
