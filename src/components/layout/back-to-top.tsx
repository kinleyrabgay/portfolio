"use client";

import { useLenis } from "lenis/react";

/**
 * Back to top (after Vucko's footer): the same quiet mono type as the
 * copyright beside it, with a small inline arrow that nudges up on hover.
 * Scrolls with Lenis when it runs, otherwise natively.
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
      className="group inline-flex items-center gap-2 font-mono text-label text-muted-foreground uppercase transition-colors hover:text-foreground"
    >
      Back to top
      <span aria-hidden className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5">
        ↑
      </span>
    </button>
  );
}
