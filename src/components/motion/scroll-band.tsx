"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * A row that slides sideways as the page scrolls past it - the scroll is
 * the motor, so it feels physical rather than looping on a timer.
 * Content renders twice so the row is always wider than the viewport.
 */
export function ScrollBand({
  reverse = false,
  travel = 30,
  children,
}: {
  reverse?: boolean;
  /** Percentage of the row's width to travel across the viewport pass. */
  travel?: number;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const range = reverse ? [`-${travel}%`, "0%"] : ["0%", `-${travel}%`];
  const x = useTransform(scrollYProgress, [0, 1], range);

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div className="flex w-max" style={reduce ? undefined : { x }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
