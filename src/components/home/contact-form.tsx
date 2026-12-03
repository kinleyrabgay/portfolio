"use client";

import * as React from "react";

type State = { status: "idle" | "sending" | "sent" | "error"; message?: string };

const field =
  "w-full border-b border-hairline-strong bg-transparent py-3 text-body text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-signal";

/**
 * Enquiry form (after Linear's and Vercel's contact forms: few fields,
 * underlined inputs, inline result). Posts to /api/contact (Nodemailer).
 */
export function ContactForm() {
  const [state, setState] = React.useState<State>({ status: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setState({ status: "sending" });
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { error?: string } | null;
    if (res?.ok) {
      form.reset();
      setState({ status: "sent", message: "Thanks - your message is in my inbox. I reply within a day." });
    } else {
      setState({ status: "error", message: data?.error ?? "Something went wrong. Please email me directly." });
    }
  }

  return (
    <form data-bp="ContactForm" onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-label text-muted-foreground uppercase">Name</span>
          <input name="name" required maxLength={100} autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="font-mono text-label text-muted-foreground uppercase">Email</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} placeholder="you@company.com" />
        </label>
      </div>
      <label className="block">
        <span className="font-mono text-label text-muted-foreground uppercase">Project</span>
        <textarea name="message" required minLength={10} maxLength={5000} rows={4} className={`${field} resize-none`} placeholder="What are you building, and when do you need it?" />
      </label>
      {/* Honeypot, hidden from people and screen readers. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={state.status === "sending"}
          className="h-12 rounded-full bg-foreground px-7 text-caption font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {state.status === "sending" ? "Sending..." : "Send message"}
        </button>
        {state.message ? (
          <p role="status" className={state.status === "error" ? "text-caption text-signal" : "text-caption text-muted-foreground"}>
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
