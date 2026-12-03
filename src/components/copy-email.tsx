"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

/**
 * The email, set large, as a mailto link - with a copy button beside it for
 * people whose browser has no mail client wired up.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = React.useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <a
        href={`mailto:${email}`}
        className="relative text-display-sm font-medium text-foreground break-all transition-colors hover:text-signal"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-9 items-center gap-2 rounded-full border border-hairline px-3.5 font-mono text-label text-muted-foreground uppercase transition-colors hover:border-hairline-strong hover:text-foreground"
        aria-live="polite"
      >
        {copied ? (
          <Check className="size-3.5 text-signal" aria-hidden />
        ) : (
          <Copy className="size-3.5" aria-hidden />
        )}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
