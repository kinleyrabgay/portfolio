import { CountUp } from "@/components/motion/count-up";

export type Proof = { value: number; plus?: boolean; unit: string; note: string };

/**
 * Numbers with their reason (after Instrument's stat rows): a big figure
 * on the left, one line on the right saying where it comes from - so no
 * number stands alone as a boast.
 */
export function ProofRows({ items }: { items: Proof[] }) {
  return (
    <dl data-bp="ProofRows" className="border-b border-hairline">
      {items.map((item) => (
        <div
          key={item.unit}
          className="reveal flex flex-col gap-2 border-t border-hairline py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
        >
          <dt className="sr-only">{item.unit}</dt>
          <dd className="flex items-baseline gap-3 whitespace-nowrap">
            <span className="text-display font-semibold text-foreground tabular-nums">
              <CountUp value={item.value} suffix={item.plus ? "+" : ""} />
            </span>
            <span className="text-title text-muted-foreground">{item.unit}</span>
          </dd>
          <dd className="max-w-64 text-caption text-muted-foreground sm:text-right">{item.note}</dd>
        </div>
      ))}
    </dl>
  );
}
