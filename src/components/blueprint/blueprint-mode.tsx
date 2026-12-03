"use client";

import * as React from "react";

import { restoreBlueprint, setBlueprint, toggleBlueprint } from "@/lib/blueprint";

import { useBlueprint } from "./use-blueprint";

/**
 * Global controller: restores the saved choice, binds the `B` key (ignored
 * while typing) and shows a hint pill while the mode is on.
 */
export function BlueprintMode() {
  const on = useBlueprint();

  React.useEffect(() => {
    restoreBlueprint();
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable]")) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "b" || event.key === "B") toggleBlueprint();
      if (event.key === "Escape") setBlueprint(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!on) return null;

  return (
    <div
      role="status"
      className="fixed bottom-5 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-3 rounded-full bg-signal px-4 py-2 font-mono text-label text-white uppercase shadow-lg"
    >
      Blueprint mode - every component, labelled
      <button
        type="button"
        onClick={() => setBlueprint(false)}
        className="rounded-full bg-white/20 px-2 py-0.5 hover:bg-white/30"
      >
        Exit (B)
      </button>
    </div>
  );
}
