"use client";

import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";

/**
 * Back to top (after Vucko's and Titan's footers: the words plus an up
 * mark). The round icon lifts on hover; scrolls with Lenis when it runs,
 * otherwise natively.
 */
export function BackToTop() {
  const lenis = useLenis();

  function toTop() {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      onClick={toTop}
      className="group inline-flex items-center gap-3 rounded-full py-1 pl-4 text-caption font-medium text-foreground transition-colors hover:text-signal"
    >
      Back to top
      <span className="grid size-9 place-items-center rounded-full border border-hairline-strong transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-white">
        <ArrowUp aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.75} />
      </span>
    </button>
  );
}
