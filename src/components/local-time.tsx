"use client";

import * as React from "react";

const TICK_MS = 15_000;

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, TICK_MS);
  return () => window.clearInterval(id);
}

/** Snapshot is the current 15s bucket, so it stays referentially stable. */
const getTick = () => Math.floor(Date.now() / TICK_MS);
const getServerTick = () => null;

/**
 * Live wall-clock for the visitor to see what time it is where I am.
 * Renders a stable placeholder on the server so hydration never mismatches.
 */
export function LocalTime({
  timeZone,
  className,
  offsetClassName = "opacity-60",
}: {
  timeZone: string;
  className?: string;
  /** Styles the "GMT+6" part, e.g. to set it on its own small line. */
  offsetClassName?: string;
}) {
  const tick = React.useSyncExternalStore(subscribe, getTick, getServerTick);
  const now = tick === null ? null : new Date(tick * TICK_MS);

  const label = now
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now)
    : "--:--";

  const offset = now
    ? (new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "short" })
        .formatToParts(now)
        .find((part) => part.type === "timeZoneName")?.value ?? "")
    : "";

  return (
    <time className={className} suppressHydrationWarning>
      {label}
      {offset ? <span className={offsetClassName}> {offset}</span> : null}
    </time>
  );
}
