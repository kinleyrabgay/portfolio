import { cn } from "@/lib/utils";

import { SectionHeader, type SectionHeaderProps } from "./section-header";

/**
 * Every content block is a Section: one vertical rhythm, one header system.
 * Omit `title` for a bare block that still keeps the spacing.
 */
export function Section({
  id,
  className,
  children,
  title,
  ...header
}: Partial<SectionHeaderProps> & {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-28 py-20 sm:py-28", className)}>
      {title ? <SectionHeader title={title} {...header} /> : null}
      {children}
    </section>
  );
}
