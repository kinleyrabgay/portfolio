import type { CompanyGroup } from "./group-jobs";
import { yearRange } from "./years";

/**
 * A company with its roles nested on a hairline (after the old site's
 * grouping). Years and duration live on the company line; a role repeats
 * its years only when they differ from the company's.
 */
export function CompanyBlock({ group }: { group: CompanyGroup }) {
  return (
    <li className="reveal border-t border-hairline py-9">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-title font-medium text-foreground">{group.company}</h3>
        <span className="font-mono text-label text-muted-foreground uppercase tabular-nums">
          {group.range}
          {group.duration ? <span className="text-foreground"> / {group.duration}</span> : null}
        </span>
      </div>
      {group.location ? <p className="mt-1 text-caption text-muted-foreground">{group.location}</p> : null}

      <ol className="mt-6">
        {group.roles.map((role, i) => {
          const years = yearRange(role);
          const last = i === group.roles.length - 1;
          return (
            <li key={role.title + role.dates} className="grid grid-cols-[0.5rem_minmax(0,1fr)] gap-x-5">
              {/* Dot and line share one centred column; the dot box is one
                  title line tall, so it always sits on the title's middle. */}
              <div aria-hidden className="flex flex-col items-center">
                <span className="flex h-[1lh] items-center text-heading">
                  <span className="size-2 rounded-full bg-foreground/70" />
                </span>
                <span className="w-px flex-1 bg-hairline-strong" />
              </div>
              <div className={last ? "" : "pb-8"}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="text-heading font-medium text-foreground">{role.title}</h4>
                  {years !== group.range ? (
                    <span className="font-mono text-label text-muted-foreground uppercase tabular-nums">{years}</span>
                  ) : null}
                </div>
                {role.description.map((line) => (
                  <p key={line} className="mt-2 max-w-xl text-body text-foreground/75 text-pretty">
                    {line}
                  </p>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </li>
  );
}
