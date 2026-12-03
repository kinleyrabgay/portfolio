import "server-only";

import {
  credentialsQuery,
  educationQuery,
  jobsQuery,
  projectsQuery,
  stackGroupsQuery,
} from "@/sanity/lib/queries";
import { credentials, education } from "@/content/data/credentials";
import { jobs } from "@/content/data/jobs";
import { about, disciplines, roles } from "@/content/data/profile";
import { projects } from "@/content/data/projects";
import { stackGroups } from "@/content/data/stack";
import type {
  Credential,
  Discipline,
  Education,
  Job,
  Project,
  StackGroup,
} from "@/content/types";

import { listOr } from "./utils";

export const getProjects = () =>
  listOr<Project>(projectsQuery, "project", projects);

export async function getProject(slug: string): Promise<Project | null> {
  return (await getProjects()).find((project) => project.slug === slug) ?? null;
}

export const getJobs = () => listOr<Job>(jobsQuery, "job", jobs);

export const getStackGroups = () =>
  listOr<StackGroup>(stackGroupsQuery, "stackGroup", stackGroups);

export const getCredentials = () =>
  listOr<Credential>(credentialsQuery, "credential", credentials);

export const getEducation = () =>
  listOr<Education>(educationQuery, "education", education);

/** Not in Sanity yet - edit `content/data/profile.ts`. */
export async function getDisciplines(): Promise<Discipline[]> {
  return disciplines;
}

/** Not in Sanity yet - edit `content/data/profile.ts`. */
export async function getAbout(): Promise<typeof about> {
  return about;
}

/** Hero roles. Not in Sanity yet - edit `content/data/profile.ts`. */
export async function getProfileExtras() {
  return { roles };
}
