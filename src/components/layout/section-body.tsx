import { cn } from "@/lib/utils";

/**
 * Section content on the site grid: an empty (or labelled) 9rem rail, then
 * the content column - so every body lines up under the section title.
 */
export function SectionBody({
  rail,
  className,
  children,
}: {
  rail?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-10 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-10">
      {rail ? <div className="md:pt-1">{rail}</div> : <span aria-hidden className="hidden md:block" />}
      <div className={cn("min-w-0", className)}>{children}</div>
    </div>
  );
}
