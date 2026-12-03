import { cn } from "@/lib/utils";

/** Small uppercase mono label. It categorises; it never announces. */
export function Eyebrow({
  as: Tag = "p",
  index,
  className,
  children,
}: {
  as?: "p" | "h2" | "h3" | "span";
  /** Optional section number, rendered as "(01)" in the signal colour. */
  index?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center gap-2 font-mono text-label text-muted-foreground uppercase",
        className,
      )}
    >
      {index ? <span className="text-foreground tabular-nums">{index}</span> : null}
      {children}
    </Tag>
  );
}
