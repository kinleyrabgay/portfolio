import { cn } from "@/lib/utils";

/**
 * Building blocks for the ruled, hoverable list rows used by projects and
 * posts. The row is a `group`; the title link stretches over it.
 */

export function RowItem({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <li className={cn("reveal group relative border-b border-hairline", className)}>
      {/* Hover wash slides in from the left edge. */}
      <span
        aria-hidden
        className="absolute inset-y-0 -inset-x-4 origin-left scale-x-0 rounded-xl bg-foreground/[0.035] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.1,1)] group-hover:scale-x-100"
      />
      {children}
    </li>
  );
}

/** Classes for a link whose ::after covers the whole row. */
export const stretchedLink =
  "after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring";

/** Title nudge on hover; kept off the heading so the overlay isn't trapped. */
export function Shift({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">
      {children}
    </span>
  );
}
