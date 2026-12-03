import type { Copy } from "@/content/types";

/** Section props from editable copy; the link appears when both exist. */
export function heading(copy: Copy, href?: string) {
  const { actionLabel, ...rest } = copy;
  return { ...rest, action: href && actionLabel ? { label: actionLabel, href } : undefined };
}
