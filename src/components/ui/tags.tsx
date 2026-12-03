import { cn } from "@/lib/utils";

/** Bordered pill tags - for featured cards, interests and post headers. */
export function PillTags({
  tags,
  className,
}: {
  tags: string[];
  className?: string;
}) {
  if (tags.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-hairline px-3 py-1 text-caption text-foreground/80"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

/** Slash-separated mono tags - quieter, for dense rows. */
export function MonoTags({
  tags,
  className,
}: {
  tags: string[];
  className?: string;
}) {
  if (tags.length === 0) return null;
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-label text-muted-foreground/80 uppercase",
        className,
      )}
    >
      {tags.map((tag, index) => (
        <span key={tag} className="inline-flex items-center gap-2">
          {index > 0 ? (
            <span aria-hidden className="text-hairline-strong">
              /
            </span>
          ) : null}
          {tag}
        </span>
      ))}
    </p>
  );
}
