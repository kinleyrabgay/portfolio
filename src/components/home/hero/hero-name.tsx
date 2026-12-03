"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

const MIN = 380;
const MAX = 900;
const RADIUS = 320;

/**
 * The name as one variable-font line: each letter gets heavier the closer
 * the cursor is (DM Sans weight axis). Static weight for reduced motion.
 */
export function HeroName({ name }: { name: string }) {
  const ref = React.useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const node = ref.current;
    if (!node || reduce) return;
    const letters = Array.from(node.querySelectorAll<HTMLSpanElement>("[data-l]"));
    let frame = 0;

    function onMove(event: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const el of letters) {
          const r = el.getBoundingClientRect();
          const d = Math.hypot(event.clientX - (r.left + r.width / 2), event.clientY - (r.top + r.height / 2));
          const t = Math.max(0, 1 - d / RADIUS);
          el.style.fontWeight = String(Math.round(MIN + (MAX - MIN) * t * t));
        }
      });
    }

    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduce]);

  return (
    <h1
      ref={ref}
      aria-label={name}
      className="text-mega whitespace-nowrap text-foreground [clip-path:inset(-0.2em_-0.1em_-0.24em_-0.1em)]"
      style={{ fontWeight: reduce ? 600 : MIN }}
    >
      {Array.from(name).map((char, i) => (
        <span
          key={i}
          data-l
          aria-hidden
          className="letter-in inline-block transition-[font-weight] duration-300 ease-out"
          style={{ "--i": i } as React.CSSProperties}
        >
          {char === " " ? " " : char}
        </span>
      ))}
      <span aria-hidden className="letter-in inline-block text-signal" style={{ "--i": name.length } as React.CSSProperties}>.</span>
    </h1>
  );
}
