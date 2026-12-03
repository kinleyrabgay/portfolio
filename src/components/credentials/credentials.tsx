import { Eyebrow } from "@/components/ui/eyebrow";
import type { Credential, Education } from "@/content/types";

import { CredentialRow } from "./credential-row";

/** Certifications and education, side by side, as ruled rows. */
export function Credentials({
  credentials,
  education,
}: {
  credentials: Credential[];
  education: Education[];
}) {
  return (
    <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
      <CredentialGroup title="Certifications" empty={credentials.length === 0}>
        {credentials.map((c) => (
          <CredentialRow
            key={c.title}
            title={c.title}
            subtitle={c.issuer}
            meta={c.date}
            href={c.href}
          />
        ))}
      </CredentialGroup>

      <CredentialGroup title="Education" empty={education.length === 0}>
        {education.map((e) => (
          <CredentialRow
            key={e.title}
            title={e.title}
            subtitle={[e.institution, e.campus].filter(Boolean).join(" - ")}
            meta={e.dates}
          />
        ))}
      </CredentialGroup>
    </div>
  );
}

function CredentialGroup({
  title,
  empty,
  children,
}: {
  title: string;
  empty: boolean;
  children: React.ReactNode;
}) {
  if (empty) return null;
  return (
    <div className="reveal">
      <Eyebrow as="h3" className="mb-4">
        {title}
      </Eyebrow>
      <ul className="border-t border-hairline">{children}</ul>
    </div>
  );
}
