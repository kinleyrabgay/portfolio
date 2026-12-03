import Link from "next/link";

import { Period } from "@/components/ui/period";

export type SectionHeaderProps = {
  title: string;
  /** Part of the title to set in serif italic, e.g. "build it". */
  accent?: string;
  index?: string;
  label?: string;
  description?: string;
  action?: { label: string; href: string };
};

/**
 * Editorial two-column header (after metic. and Aino): a narrow left rail
 * holds the section number and name; the title, description and a plain
 * underlined link sit on the right. No rules, no arrows.
 */
export function SectionHeader({ title, accent, index, label, description, action }: SectionHeaderProps) {
  return (
    <header data-bp="SectionHeader" className="reveal mb-12 grid gap-6 sm:mb-16 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-10">
      <div className="flex items-baseline gap-3 font-mono text-label uppercase md:flex-col md:gap-1.5 md:pt-3">
        {index ? <span className="text-signal tabular-nums">{index}</span> : null}
        <span className="text-muted-foreground">{label ?? title}</span>
      </div>

      <div>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="text-display font-medium text-foreground text-balance">
            <Period>
              <Accented title={title} accent={accent} />
            </Period>
          </h2>
          {action && !description ? <ActionLink {...action} /> : null}
        </div>
        {description ? (
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
            <p className="max-w-lg text-body text-muted-foreground text-pretty">{description}</p>
            {action ? <ActionLink {...action} /> : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}

function ActionLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="pb-2 text-caption font-medium text-foreground underline decoration-hairline-strong underline-offset-[6px] transition-colors hover:text-signal hover:decoration-signal"
    >
      {label}
    </Link>
  );
}

function Accented({ title, accent }: { title: string; accent?: string }) {
  const at = accent ? title.lastIndexOf(accent) : -1;
  if (!accent || at < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, at)}
      <span className="font-serif font-normal tracking-normal italic">{accent}</span>
      {title.slice(at + accent.length)}
    </>
  );
}
