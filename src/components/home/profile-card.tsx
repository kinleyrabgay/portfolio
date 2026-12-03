import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import type { Settings } from "@/content/api";

/**
 * Identity panel (after Kalstore's solid founder panel and metic.'s
 * portrait-beside-bio): photo or monogram, name, what I am doing now, and
 * the few facts a visitor looks for - all in one place.
 */
export function ProfileCard({ settings, now }: { settings: Settings; now: string }) {
  const links = settings.socials.filter((s) => !s.href.startsWith("mailto:"));
  const initials = settings.name.split(" ").map((part) => part[0]).join("");

  return (
    <aside data-bp="ProfileCard" className="ink reveal flex flex-col gap-8 rounded-3xl p-7 sm:p-8 lg:sticky lg:top-28">
      <div className="flex items-center gap-4">
        {settings.avatarUrl ? (
          <Image src={settings.avatarUrl} alt={settings.name} width={64} height={64} className="size-16 rounded-full object-cover" />
        ) : (
          <span aria-hidden className="grid size-16 place-items-center rounded-full bg-foreground/10 font-serif text-title text-foreground italic">
            {initials}
          </span>
        )}
        <div>
          <p className="text-title font-medium text-foreground">{settings.name}</p>
          <p className="text-caption text-muted-foreground">{settings.role}</p>
        </div>
      </div>

      <dl className="divide-y divide-hairline border-y border-hairline">
        <Row label="Now">{now}</Row>
        <Row label="Based in">{settings.location}</Row>
        <Row label="Focus">{settings.heroStack.join(", ")}</Row>
        <Row label="Elsewhere">
          <span className="flex flex-wrap gap-x-4">
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-signal hover:decoration-signal">
                {link.label}
              </a>
            ))}
          </span>
        </Row>
      </dl>

      <div className="flex flex-wrap gap-3">
        <ButtonLink href={`mailto:${settings.email}`} variant="secondary" size="md">
          Email me
        </ButtonLink>
        <ButtonLink href={settings.resumeUrl} variant="secondary" size="md">
          Résumé
        </ButtonLink>
      </div>
    </aside>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 py-3.5">
      <dt className="font-mono text-label text-muted-foreground uppercase">{label}</dt>
      <dd className="text-caption text-foreground">{children}</dd>
    </div>
  );
}
