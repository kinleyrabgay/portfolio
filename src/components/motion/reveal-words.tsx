import { cn } from "@/lib/utils";

/**
 * Words rise out of a mask one after another as the line scrolls in (after
 * Anima's text reveal). Pure CSS scroll-driven animation: each word starts a
 * little later in the entry range. Browsers without support, crawlers and
 * reduced-motion visitors simply see the text.
 */
export function RevealWords({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");

  return (
    <span className={cn("inline", className)} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span
            className="reveal-word inline-block"
            style={{ animationRange: `entry ${i * 6}% entry ${40 + i * 6}%` } as React.CSSProperties}
          >
            {word}
            {i < words.length - 1 ? " " : null}
          </span>
        </span>
      ))}
    </span>
  );
}
