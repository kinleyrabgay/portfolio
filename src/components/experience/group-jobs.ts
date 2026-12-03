import type { Job } from "@/content/types";

import { formatMonths, isCurrent, monthsWorked } from "./years";

export type CompanyGroup = {
  company: string;
  location: string;
  roles: Job[];
  range: string;
  /** e.g. "3 yrs 8 mos", when any role has month-precise dates. */
  duration: string;
};

/** Consecutive roles at the same company become one group, newest first. */
export function groupByCompany(jobs: Job[]): CompanyGroup[] {
  const groups: CompanyGroup[] = [];
  for (const job of jobs) {
    const last = groups.at(-1);
    if (last && last.company === job.company) last.roles.push(job);
    else groups.push({ company: job.company, location: job.location, roles: [job], range: "", duration: "" });
  }
  for (const group of groups) {
    group.range = rangeOf(group.roles);
    const months = group.roles.map(monthsWorked).filter((m): m is number => m !== null);
    group.duration = months.length ? formatMonths(Math.max(...months)) : "";
  }
  return groups;
}

function rangeOf(roles: Job[]) {
  const years = roles.flatMap((role) => (role.dates.match(/\d{4}/g) ?? []).map(Number));
  if (years.length === 0) return "";
  const start = Math.min(...years);
  const end = roles.some(isCurrent) ? "Now" : String(Math.max(...years));
  return String(start) === end ? end : `${start} - ${end}`;
}
