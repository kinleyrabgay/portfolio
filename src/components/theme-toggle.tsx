"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggle() {
    const next = resolvedTheme === "dark" ? "light" : "dark";

    // Fall back to an instant swap where View Transitions aren't supported
    // or where the visitor has asked for reduced motion.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduced) {
      setTheme(next);
      return;
    }

    document.startViewTransition(() => {
      React.startTransition(() => setTheme(next));
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle colour theme"
      className="inline-flex size-10 items-center justify-center rounded-full border border-hairline text-muted-foreground transition-colors hover:border-hairline-strong hover:bg-surface hover:text-foreground"
    >
      {/* Both icons render; CSS picks one, so there is nothing to hydrate. */}
      <Moon className="size-4 dark:hidden" aria-hidden />
      <Sun className="hidden size-4 dark:block" aria-hidden />
    </button>
  );
}
