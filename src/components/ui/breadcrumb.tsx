import Link from "next/link";

type Crumb = { label: string; href?: string };

/**
 * Plain-text trail for sub-pages: "Home / Work / Drinlen". No arrows, no
 * rules - the type does the work. The last crumb is the current page.
 */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="rise font-mono text-label text-muted-foreground uppercase">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex min-w-0 items-center gap-2">
              {item.href && !last ? (
                <Link href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? "page" : undefined}
                  className={last ? "block max-w-[28ch] truncate text-foreground sm:max-w-[48ch]" : undefined}
                >
                  {item.label}
                </span>
              )}
              {!last ? <span aria-hidden className="text-hairline-strong">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
