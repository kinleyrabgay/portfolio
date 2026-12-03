import Image from "next/image";
import Link from "next/link";

import type { Settings } from "@/content/api";

const link =
  "text-foreground underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-signal hover:decoration-signal";

/**
 * The facts beside the About story (after metic.'s portrait-beside-bio and
 * Pentagram's colophon): a real portrait when one is uploaded in Sanity,
 * then the few facts a visitor looks for, set as quiet text - no card,
 * no placeholder avatar.
 */
export function ProfileCard({ settings, now }: { settings: Settings; now: string }) {
  const links = settings.socials.filter((s) => !s.href.startsWith("mailto:"));

  return (
    <aside data-bp="ProfileCard" className="reveal lg:sticky lg:top-28">
      {settings.avatarUrl ? (
        <div className="relative mb-8 aspect-[4/5] overflow-hidden rounded-2xl bg-panel">
          <Image src={settings.avatarUrl} alt={settings.name} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
        </div>
      ) : null}

      <dl className="border-t border-hairline">
        <Row label="Now">{now}</Row>
        <Row label="Based in">{settings.location}</Row>
        <Row label="Focus">{settings.heroStack.join(", ")}</Row>
        <Row label="Elsewhere">
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            {links.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className={link}>
                {item.label}
              </a>
            ))}
          </span>
        </Row>
        <Row label="Contact">
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            <a href={`mailto:${settings.email}`} className={link}>
              Email
            </a>
            <Link href="/resume" className={link}>
              Resume
            </Link>
          </span>
        </Row>
      </dl>
    </aside>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-hairline py-4">
      <dt className="pt-0.5 font-mono text-label text-muted-foreground uppercase">{label}</dt>
      <dd className="text-body text-foreground">{children}</dd>
    </div>
  );
}
