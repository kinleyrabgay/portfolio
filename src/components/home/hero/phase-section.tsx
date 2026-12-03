"use client";

import { useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

type Phase = "dawn" | "day" | "dusk" | "night";

/** Time of day where I am (after Contra's dawn-to-midnight themes). */
function phaseAt(timeZone: string): Phase {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone, hour: "numeric", hour12: false }).format(new Date()),
  );
  if (hour >= 5 && hour < 8) return "dawn";
  if (hour >= 8 && hour < 17) return "day";
  if (hour >= 17 && hour < 20) return "dusk";
  return "night";
}

const noop = () => () => {};

/** Ink section whose glow follows Thimphu's time of day. */
export function PhaseSection({
  timeZone,
  className,
  children,
}: {
  timeZone: string;
  className?: string;
  children: React.ReactNode;
}) {
  const phase = useSyncExternalStore(noop, () => phaseAt(timeZone), () => "dusk" as Phase);

  return (
    <section
      data-phase={phase}
      data-bp="Hero"
      className={cn(
        "ink relative isolate overflow-hidden bg-[radial-gradient(120%_70%_at_50%_115%,var(--phase-glow),transparent_70%)]",
        className,
      )}
    >
      {children}
    </section>
  );
}
