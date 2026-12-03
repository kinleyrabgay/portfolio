import type { PostWithBody } from "@/content/types";

import { blocks } from "./blocks";
import yarphel from "./posts/building-yarphel.json";

type PostSource = Omit<PostWithBody, "body"> & { items: Parameters<typeof blocks> };

/** Real posts, written as JSON so the same source seeds Sanity. */
function fromSource({ items, ...post }: PostSource): PostWithBody {
  return { ...post, body: blocks(...items) };
}

export const posts: PostWithBody[] = [fromSource(yarphel as PostSource)];
