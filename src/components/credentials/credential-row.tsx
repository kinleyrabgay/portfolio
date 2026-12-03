const rowClass =
  "group flex items-start justify-between gap-6 border-b border-hairline py-5";

/** Title + subtitle left, mono date right; a link when `href` is set. */
export function CredentialRow({
  title,
  subtitle,
  meta,
  href,
}: {
  title: string;
  subtitle: string;
  meta: string;
  href?: string;
}) {
  const content = (
    <>
      <div className="min-w-0 space-y-1">
        <p className="text-heading font-medium text-foreground transition-colors group-hover:text-signal">
          {title}
        </p>
        <p className="text-body text-muted-foreground">{subtitle}</p>
      </div>
      <div className="flex shrink-0 items-center gap-3 pt-1">
        <span className="font-mono text-caption whitespace-nowrap text-muted-foreground tabular-nums">
          {meta}
        </span>
      </div>
    </>
  );

  return (
    <li>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={rowClass}>
          {content}
        </a>
      ) : (
        <div className={rowClass}>{content}</div>
      )}
    </li>
  );
}
