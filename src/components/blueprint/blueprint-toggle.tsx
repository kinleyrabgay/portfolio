"use client";

import { Frame } from "lucide-react";

import { toggleBlueprint } from "@/lib/blueprint";
import { cn } from "@/lib/utils";

import { useBlueprint } from "./use-blueprint";

/** Nav button for Blueprint mode; mirrors the `B` shortcut. */
export function BlueprintToggle({ className }: { className?: string }) {
  const on = useBlueprint();

  return (
    <button
      type="button"
      onClick={toggleBlueprint}
      aria-pressed={on}
      title="Blueprint mode (B)"
      className={cn(
        "group inline-flex h-10 items-center gap-2 rounded-full px-3 text-caption transition-colors",
        on ? "bg-signal text-white" : "text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      <Frame className="size-4" aria-hidden />
      <span className="hidden lg:inline">Blueprint</span>
      <kbd className="hidden rounded border border-current/30 px-1 font-mono text-[10px] lg:inline">B</kbd>
    </button>
  );
}
