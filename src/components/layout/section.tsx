import { cn } from "@/lib/utils";

import { SectionBody } from "./section-body";
import { SectionHeader, type SectionHeaderProps } from "./section-header";

/**
 * Every content block is a Section: one vertical rhythm, one header system.
 * Omit `title` for a bare block that still keeps the spacing; `aligned`
 * puts the content on the site grid, under the title.
 */
export function Section({
  id,
  className,
  children,
  title,
  aligned = false,
  ...header
}: Partial<SectionHeaderProps> & {
  aligned?: boolean;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-28 py-20 sm:py-28", className)}>
      {title ? <SectionHeader title={title} {...header} /> : null}
      {aligned ? <SectionBody>{children}</SectionBody> : children}
    </section>
  );
}
