import type { Post } from "@/content/types";

import { PostRow } from "./post-row";

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return (
      <p className="text-body text-muted-foreground">
        Nothing published yet - check back soon.
      </p>
    );
  }
  return (
    <ul className="border-t border-hairline">
      {posts.map((post) => (
        <PostRow key={post.slug} post={post} />
      ))}
    </ul>
  );
}
