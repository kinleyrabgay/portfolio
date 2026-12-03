import { Period } from "@/components/ui/period";
import type { Post } from "@/content/types";

/**
 * Article title block after Matter / Voicenotes: reading-size title, the
 * excerpt, then a quiet author line. Meta lives in the rail (PostMeta).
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
  return (
    <header className="max-w-3xl">
      <h1 className="text-display font-semibold text-foreground text-balance">
        <Period>{keepHyphenated(post.title)}</Period>
      </h1>
      <p className="mt-6 max-w-2xl text-lead text-muted-foreground text-pretty">{post.excerpt}</p>
      <div className="mt-8 flex items-center gap-3 text-caption">
        <Avatar name={author} url={avatarUrl} />
        <span className="font-medium text-foreground">{author}</span>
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
