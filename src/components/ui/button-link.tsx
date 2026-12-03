import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center rounded-full text-caption font-medium transition",
  {
    variants: {
      variant: {
        primary: "bg-ink text-background hover:opacity-90",
        secondary:
          "border border-hairline text-foreground hover:border-hairline-strong hover:bg-surface",
      },
      size: { md: "h-11 px-5", lg: "h-12 px-6" },
    },
    defaultVariants: { variant: "primary", size: "lg" },
  },
);

type Props = VariantProps<typeof button> & {
  href: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * The one button style on the site, as a link. Internal hrefs use next/link;
 * absolute URLs and PDFs open in a new tab; mailto stays in place.
 */
export function ButtonLink({ href, className, children, ...variants }: Props) {
  const classes = cn(button(variants), className);

  if (/^(https?:|mailto:)/.test(href) || href.endsWith(".pdf")) {
    const external = !href.startsWith("mailto:");
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
