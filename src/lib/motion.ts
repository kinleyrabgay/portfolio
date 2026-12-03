import type { CSSProperties } from "react";

/** Stagger for the `.rise` load-in animation (see globals.css). */
export function rise(delayMs: number): CSSProperties {
  return { "--rise-delay": `${delayMs}ms` } as CSSProperties;
}
