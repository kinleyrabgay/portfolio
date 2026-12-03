import { siCoursera, siFreecodecamp, siGoogle, siHackerrank, siMeta, siUdemy, type SimpleIcon } from "simple-icons";

const marks: { match: RegExp; icon: SimpleIcon }[] = [
  { match: /meta|facebook/i, icon: siMeta },
  { match: /google/i, icon: siGoogle },
  { match: /coursera/i, icon: siCoursera },
  { match: /udemy/i, icon: siUdemy },
  { match: /freecodecamp/i, icon: siFreecodecamp },
  { match: /hackerrank/i, icon: siHackerrank },
];

/**
 * The issuer's logo on a soft tint of its brand colour (after metic.'s
 * award badges); issuers without a known mark get their initials.
 */
export function IssuerMark({ issuer, title }: { issuer: string; title: string }) {
  const icon = marks.find((m) => m.match.test(`${title} ${issuer}`))?.icon;
  const initials = issuer.split(/\s+/).map((w) => w[0]).join("").slice(0, 3).toUpperCase();

  return (
    <span
      aria-hidden
      className="grid size-12 shrink-0 place-items-center rounded-full"
      style={{ backgroundColor: icon ? `#${icon.hex}1a` : "var(--color-panel)" }}
    >
      {icon ? (
        <svg viewBox="0 0 24 24" className="size-6" style={{ fill: `#${icon.hex}` }}>
          <path d={icon.path} />
        </svg>
      ) : (
        <span className="font-mono text-label text-foreground">{initials}</span>
      )}
    </span>
  );
}
