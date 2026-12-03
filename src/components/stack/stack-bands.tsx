import { ScrollBand } from "@/components/motion/scroll-band";
import type { StackGroup } from "@/content/types";

/**
 * Two bands of every tool that slide in opposite directions as the page
 * scrolls (after Wispr Flow's band) - driven by scroll, not a timer.
 */
export function StackBands({ groups }: { groups: StackGroup[] }) {
  const items = groups.flatMap((group) => group.items);
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];

  return (
    <div data-bp="StackBands" className="space-y-3">
      {rows.map((row, i) => (
        <ScrollBand key={i} reverse={i === 1}>
          {row.map((item) => (
            <span key={item} className="flex items-center">
              <span className="px-6 text-hero font-semibold whitespace-nowrap text-foreground/90 transition-colors hover:text-signal">
                {item}
              </span>
              <span aria-hidden className="size-2 rounded-full bg-signal" />
            </span>
          ))}
        </ScrollBand>
      ))}
    </div>
  );
}
