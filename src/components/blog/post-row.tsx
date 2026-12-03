import Link from "next/link";

import { RowItem, Shift, stretchedLink } from "@/components/ui/row";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/content/types";

/**
 * Wellfound-style row on the section grid: category + date in the label
 * rail, then title and excerpt - aligned with every section header.
 */
export function PostRow({ post }: { post: Post }) {
  return (
    <RowItem>
      <div className="relative grid gap-y-3 py-9 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-10">
        <div className="flex gap-3 font-mono text-label uppercase md:flex-col md:gap-1.5 md:pt-2">
          <span className="text-foreground">{post.tags[0] ?? "Note"}</span>
          <time dateTime={post.publishedAt} className="text-muted-foreground tabular-nums">
            {formatDate(post.publishedAt)}
          </time>
        </div>

        <div className="grid gap-x-10 gap-y-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <h3 className="text-title font-medium text-foreground text-balance">
            <Link href={`/blog/${post.slug}`} className={stretchedLink}>
              <Shift>{post.title}</Shift>
            </Link>
          </h3>
          <p className="max-w-md text-body text-muted-foreground text-pretty lg:pt-1.5">{post.excerpt}</p>
        </div>
      </div>
    </RowItem>
  );
}
