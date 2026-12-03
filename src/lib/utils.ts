import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * tailwind-merge must know the custom type scale, otherwise it reads
 * `text-label` as a colour and drops it when a colour class follows.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: ["mega", "hero", "display", "display-sm", "title", "heading", "lead", "body", "caption", "label"],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** "14 Sep 2025" - fixed locale and UTC so server and client always agree. */
export function formatDate(iso: string, opts?: { month?: "short" | "long" }) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: opts?.month ?? "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
