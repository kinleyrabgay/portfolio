import { Eyebrow } from "@/components/ui/eyebrow";
import type { StackGroup } from "@/content/types";

export function StackColumn({
  group,
  index,
}: {
  group: StackGroup;
  index: number;
}) {
  return (
    <section className="reveal group border-r border-b border-hairline p-6 transition-colors duration-300 hover:bg-foreground/[0.035] sm:p-7">
      <div className="flex items-center justify-between">
        <Eyebrow as="h3" index={String(index + 1).padStart(2, "0")}>
          {group.title}
        </Eyebrow>
        <span className="font-mono text-label text-muted-foreground tabular-nums">
          {group.items.length}
        </span>
      </div>

      <ul className="mt-8 space-y-2.5">
        {group.items.map((item) => (
          <li key={item} className="flex items-center gap-3 text-body text-foreground">
            <span
              aria-hidden
              className="h-px w-3 bg-hairline-strong transition-all duration-300 group-hover:w-4 group-hover:bg-signal"
            />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
