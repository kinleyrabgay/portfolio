import type { PortableTextComponents } from "next-sanity";

/** Text-level Portable Text renderers: blocks, lists and inline marks. */
export const textComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-lead text-foreground/85 text-pretty">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="pt-6 text-title font-semibold text-foreground text-balance">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="pt-4 text-heading font-semibold text-foreground">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-signal pl-6 text-title font-medium text-foreground text-pretty">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc space-y-2 pl-5 text-lead text-foreground/85 marker:text-signal">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal space-y-2 pl-5 text-lead text-foreground/85 marker:text-muted-foreground">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    code: ({ children }) => (
      <code className="rounded-md border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[0.85em]">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="text-foreground underline decoration-signal/50 underline-offset-4 transition-colors hover:decoration-signal"
        >
          {children}
        </a>
      );
    },
  },
};
