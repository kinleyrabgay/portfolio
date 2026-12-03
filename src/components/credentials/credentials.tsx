import { SubHeader } from "@/components/layout/sub-header";
import type { Credential, Education } from "@/content/types";

import { IssuerMark } from "./issuer-mark";

const tile = "reveal rounded-3xl border border-hairline bg-background/60 p-6";

/**
 * Credentials (after Windsurf's certification tiles and metic.'s award
 * badges): one tile per certificate with the issuer's mark, then education
 * as a single wider card. A "Verify" link appears when a URL is set.
 */
export function Credentials({ credentials, education }: { credentials: Credential[]; education: Education[] }) {
  return (
    <div className="space-y-16">
      {credentials.length > 0 ? (
        <div>
          <SubHeader label="Certifications" count={credentials.length} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {credentials.map((c) => (
              <li key={c.title} className={`${tile} flex flex-col gap-6`}>
                <IssuerMark issuer={c.issuer} title={c.title} />
                <div className="flex-1">
                  <p className="text-heading font-medium text-foreground text-pretty">{c.title}</p>
                  <p className="mt-1 text-caption text-muted-foreground">
                    {c.issuer} <span className="font-mono tabular-nums">/ {c.date}</span>
                  </p>
                </div>
                {c.href && c.href !== "#" ? (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-caption font-medium text-foreground underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-signal hover:decoration-signal">
                    Verify credential
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {education.length > 0 ? (
        <div>
          <SubHeader label="Education" />
          <ul className="space-y-3">
            {education.map((e) => (
              <li key={e.title} className={`${tile} grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:p-8`}>
                <div>
                  <p className="text-title font-medium text-foreground text-pretty">{e.title}</p>
                  <p className="mt-2 text-body text-muted-foreground">
                    {[e.institution, e.campus].filter(Boolean).join(", ")}
                  </p>
                </div>
                <p className="font-mono text-label text-muted-foreground uppercase tabular-nums">{e.dates}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
