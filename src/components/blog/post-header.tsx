import { Period } from "@/components/ui/period";
import type { Post } from "@/content/types";
import { formatDate } from "@/lib/utils";

/**
 * Article header (after Notion, Hashnode and TIDAL): topic, a title sized
 * for reading, the excerpt, then one byline row - author, date, minutes.
 */
export function PostHeader({
  post,
  author,
  avatarUrl,
}: {
  post: Post;
  author: string;
  avatarUrl: string | null;
}) {
  const minutes = post.readingMinutes ? Math.max(1, post.readingMinutes) : null;

  return (
    <header>
      {post.tags[0] ? (
        <p className="font-mono text-label text-muted-foreground uppercase">{post.tags.join(" / ")}</p>
      ) : null}
      <h1 className="mt-5 text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-foreground text-balance">
        <Period>{keepHyphenated(post.title)}</Period>
      </h1>
      <p className="mt-6 text-lead text-muted-foreground text-pretty">{post.excerpt}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-hairline pt-6 text-caption text-muted-foreground">
        <Avatar name={author} url={avatarUrl} />
        <span className="font-medium text-foreground">{author}</span>
        <span aria-hidden>·</span>
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        {minutes ? (
          <>
            <span aria-hidden>·</span>
            <span>{minutes} min read</span>
          </>
        ) : null}
      </div>
    </header>
  );
}

/** Wraps hyphenated words so a title never breaks at "GST-" / "ready". */
function keepHyphenated(text: string) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    part.includes("-") && !part.includes(" ") ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function Avatar({ name, url }: { name: string; url: string | null }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
  return (
    <span
      className="inline-flex size-8 items-center justify-center overflow-hidden rounded-full border border-hairline bg-surface bg-cover bg-center text-label font-semibold text-foreground"
      style={url ? { backgroundImage: `url(${url})` } : undefined}
      aria-hidden
    >
      {url ? null : initials}
    </span>
  );
}
