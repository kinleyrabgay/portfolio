import type { Metadata } from "next";

import { pageMeta } from "@/lib/page-meta";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { PostList } from "@/components/blog/post-list";
import { getPosts, getSections } from "@/content/api";

export function generateMetadata(): Promise<Metadata> {
  return pageMeta("pageBlog", "/blog");
}

export default async function BlogPage() {
  const [posts, copy] = await Promise.all([getPosts(), getSections()]);

  return (
    <Container>
      <PageHeader
        eyebrow={`${posts.length} posts`}
        title={copy.pageBlog.title}
        description={copy.pageBlog.description}
      />

      <div className="pb-28">
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <p className="text-body text-muted-foreground">
            Nothing published yet - check back soon.
          </p>
        )}
      </div>
    </Container>
  );
}
