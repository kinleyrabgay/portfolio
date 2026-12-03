"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/** Cycles through roles in serif italic, sliding each one up and out. */
export function RoleCycler({ roles }: { roles: string[] }) {
  const [index, setIndex] = React.useState(0);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    if (reduce || roles.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % roles.length), 2400);
    return () => window.clearInterval(id);
  }, [reduce, roles.length]);

  return (
    <span
      // clip-path, not overflow:hidden - an overflow-hidden inline box takes its
      // baseline from its bottom edge, which lifts the word off the line.
      className="relative inline-block align-baseline [clip-path:inset(-0.15em_-0.3em_-0.3em_-0.3em)]"
    >
      <span className="sr-only">{roles.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={roles[index]}
          aria-hidden
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.1, 1] }}
          className="inline-block font-serif text-[1.06em] leading-none font-normal whitespace-nowrap text-signal italic"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
