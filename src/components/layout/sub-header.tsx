import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * The one sub-heading inside a section: mono label, optional count, a
 * hairline that fills the row, and an optional link at the end.
 */
export function SubHeader({
  label,
  count,
  action,
  as: Tag = "h3",
  className,
}: {
  label: string;
  count?: number;
  action?: { label: string; href: string };
  as?: "h2" | "h3" | "p";
  className?: string;
}) {
  return (
    <div className={cn("mb-6 flex items-center gap-4", className)}>
      <Tag className="flex shrink-0 items-baseline gap-2 font-mono text-label text-muted-foreground uppercase">
        {label}
        {count !== undefined ? <span className="text-foreground tabular-nums">{String(count).padStart(2, "0")}</span> : null}
      </Tag>
      <span aria-hidden className="h-px flex-1 bg-hairline" />
      {action ? (
        <Link href={action.href} className="shrink-0 text-caption text-foreground underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-signal hover:decoration-signal">
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
