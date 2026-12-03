import type { Job } from "@/content/types";

export function isCurrent(job: Job) {
  return /present|now|current/i.test(job.dates);
}

/** "Jan 2024 - Present" -> "2024 - Now"; "Jun 2022 - Dec 2023" -> "2022 - 2023". */
export function yearRange(job: Job) {
  const years = job.dates.match(/\d{4}/g) ?? [];
  const start = years[0] ?? "";
  const end = isCurrent(job) ? "Now" : (years[1] ?? start);
  return start === end ? start : `${start} - ${end}`;
}

/** Whole years from the earliest start year to now. */
export function totalYears(jobs: Job[]) {
  const starts = jobs.map((job) => Number(job.dates.match(/\d{4}/)?.[0])).filter(Boolean);
  if (starts.length === 0) return 0;
  return Math.max(1, new Date().getFullYear() - Math.min(...starts));
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function monthIndex(part: string): number | null {
  const m = part.trim().match(/^([a-z]{3})[a-z]*\.?\s+(\d{4})$/i);
  if (!m) return null;
  const month = MONTHS.indexOf(m[1].toLowerCase());
  return month < 0 ? null : Number(m[2]) * 12 + month;
}

/** Months worked, only when the start has a month ("Apr 2023 - Present"). */
export function monthsWorked(job: Job): number | null {
  const [startPart, endPart = startPart] = job.dates.split(/\s+-\s+/);
  const start = monthIndex(startPart);
  if (start === null) return null;
  const now = new Date();
  const end = isCurrent(job) ? now.getFullYear() * 12 + now.getMonth() : monthIndex(endPart);
  return end === null ? null : Math.max(1, end - start);
}

/** 44 -> "3 yrs 8 mos", 2 -> "2 mos", 1 -> "1 mo". */
export function formatMonths(total: number) {
  const years = Math.floor(total / 12);
  const months = total % 12;
  const y = years ? `${years} ${years === 1 ? "yr" : "yrs"}` : "";
  const m = months ? `${months} ${months === 1 ? "mo" : "mos"}` : "";
  return [y, m].filter(Boolean).join(" ");
}
