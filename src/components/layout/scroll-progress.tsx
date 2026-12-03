"use client";

import * as React from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

/** Live "0%-100%" page progress for the nav pill (after Fourmula). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const ref = React.useRef<HTMLSpanElement>(null);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (ref.current) ref.current.textContent = `${Math.round(latest * 100)}%`;
  });

  return (
    <span
      ref={ref}
      aria-hidden
      className="hidden w-12 rounded-full bg-foreground/[0.06] py-1 text-center font-mono text-label text-muted-foreground tabular-nums sm:inline-block"
    >
      0%
    </span>
  );
}
