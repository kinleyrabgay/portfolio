import { MonoTags } from "@/components/ui/tags";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/content/types";

/**
 * The article's label rail: date, reading time and topics, on the same
 * 9rem column as every section label. Sticky beside the text on desktop,
 * a single row above it on mobile.
 */
export function PostMeta({ post }: { post: Post }) {
  const minutes = post.readingMinutes ? Math.max(1, post.readingMinutes) : null;

  return (
    <aside data-bp="PostMeta" className="md:sticky md:top-32 md:self-start">
      <dl className="flex flex-wrap gap-x-6 gap-y-4 font-mono text-label uppercase md:flex-col">
        <Item label="Published">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </Item>
        {minutes ? <Item label="Reading">{minutes} min</Item> : null}
        {post.tags.length > 0 ? (
          <Item label="Topics">
            <MonoTags tags={post.tags} className="text-foreground md:flex-col md:items-start md:gap-1 md:[&_[aria-hidden]]:hidden" />
          </Item>
        ) : null}
      </dl>
    </aside>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <dt className="text-signal">{label}</dt>
      <dd className="text-foreground">{children}</dd>
    </div>
  );
}
