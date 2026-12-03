import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { PostList } from "@/components/blog/post-list";
import { getPosts } from "@/content/api";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on building for the web - performance, type-safe data layers and design systems.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <Container>
      <PageHeader
        eyebrow={`${posts.length} posts`}
        title="Writing"
        description="Notes on building for the web - performance, type-safe data layers, and the design systems that hold it together."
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
