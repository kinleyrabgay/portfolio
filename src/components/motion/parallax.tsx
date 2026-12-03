"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * Moves its child against the scroll while it crosses the viewport.
 * `distance` is the total travel in px (negative = drifts up faster).
 * Pair with `scale` > 1 inside a clipped frame so edges never show.
 */
export function Parallax({
  distance = 80,
  scale = 1,
  className,
  children,
}: {
  distance?: number;
  scale?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance / 2, distance / 2]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y, scale }}>
        {children}
      </motion.div>
    </div>
  );
}
