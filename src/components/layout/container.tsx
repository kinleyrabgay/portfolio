import { cn } from "@/lib/utils";

/**
 * The single measure the whole site is set to. Wide enough to breathe,
 * narrow enough that body copy stays inside a comfortable line length.
 */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}
