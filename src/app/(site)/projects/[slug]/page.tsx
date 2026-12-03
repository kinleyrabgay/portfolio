import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { CaseStudyMeta } from "@/components/projects/case-study-meta";
import { CaseStudyStory } from "@/components/projects/case-study-story";
import { ProjectStage } from "@/components/projects/project-stage";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Period } from "@/components/ui/period";
import { getProject, getProjects } from "@/content/api";
import { rise } from "@/lib/motion";

export async function generateStaticParams() {
  return (await getProjects()).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { images: project.coverUrl ? [project.coverUrl] : undefined },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <Container className="pt-32 pb-24 sm:pt-36">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Work", href: "/projects" }, { label: project.title }]} />

      <div className="rise mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-16" style={rise(80)}>
        <h1 className="text-hero font-semibold text-foreground text-balance">
          <Period>{project.title}</Period>
        </h1>
        <p className="text-body text-muted-foreground text-pretty lg:pb-3">{project.summary}</p>
      </div>

      <ProjectStage project={project} className="mt-12" />

      <div className="mt-16 grid gap-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-20">
        <CaseStudyMeta project={project} />
        <CaseStudyStory project={project} />
      </div>

      {project.gallery && project.gallery.length > 0 ? (
        <div className="mt-16 space-y-6">
          {project.gallery.map((src) => (
            <div key={src} className="reveal relative max-h-[44rem] overflow-hidden rounded-2xl border border-hairline bg-panel">
              <Image src={src} alt={`${project.title}, full page`} width={1440} height={900} sizes="(min-width: 1152px) 1088px, 100vw" className="h-auto w-full" />
              {/* Long pages fade out instead of running for metres. */}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
            </div>
          ))}
        </div>
      ) : null}

      {next && next.slug !== project.slug ? (
        <Link href={`/projects/${next.slug}`} className="group mt-24 block border-t border-hairline pt-6">
          <span className="font-mono text-label text-muted-foreground uppercase">Next project</span>
          <span className="mt-3 block text-hero font-semibold text-foreground transition-colors group-hover:text-signal">
            {next.title}
          </span>
        </Link>
      ) : null}
    </Container>
  );
}
