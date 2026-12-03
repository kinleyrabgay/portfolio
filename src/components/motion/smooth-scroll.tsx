"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

import { ScrollReset } from "./scroll-reset";

/**
 * Inertial page scrolling. Skipped entirely for visitors who ask for reduced
 * motion, so the browser's native scrolling takes over.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: { offset: -96 } }}>
      <ScrollReset />
      {children}
    </ReactLenis>
  );
}
