"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * For content at the very top of the page: as the visitor scrolls the first
 * screen, it drifts up by `lift` px and fades out by `fade`. Layers given
 * different lifts separate into depth (hero name vs. intro).
 */
export function ScrollDrift({
  lift = 120,
  fade = 0.85,
  range = 700,
  className,
  children,
}: {
  lift?: number;
  fade?: number;
  range?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, range], [0, -lift]);
  const opacity = useTransform(scrollY, [0, range], [1, 1 - fade]);

  return (
    <motion.div className={className} style={reduce ? undefined : { y, opacity }}>
      {children}
    </motion.div>
  );
}
