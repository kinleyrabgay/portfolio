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

      <ol className="mt-6 space-y-7 border-l border-hairline-strong pl-6">
        {group.roles.map((role) => {
          const years = yearRange(role);
          return (
            <li key={role.title + role.dates} className="relative">
              {/* 8px dot centred on the 1px line: -(24px padding + 4px) + 0.5px */}
              <span aria-hidden className="absolute top-[0.55rem] -left-[27.5px] size-2 rounded-full bg-foreground/70" />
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
            </li>
          );
        })}
      </ol>
    </li>
  );
}
