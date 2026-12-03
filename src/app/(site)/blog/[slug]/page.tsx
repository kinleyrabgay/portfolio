import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { PostBody } from "@/components/blog/post-body";
import { PostHeader } from "@/components/blog/post-header";
import { PostList } from "@/components/blog/post-list";
import { PostMeta } from "@/components/blog/post-meta";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JsonLd } from "@/components/ui/json-ld";
import { getPost, getPosts, getSettings } from "@/content/api";
import { rise } from "@/lib/motion";
import { postJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      tags: post.tags,
      images: post.coverUrl ? [post.coverUrl] : undefined,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const [post, posts, settings] = await Promise.all([getPost(slug), getPosts(), getSettings()]);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <Container>
      <JsonLd data={postJsonLd(post, settings)} />

      <article className="pt-32 pb-20 sm:pt-40">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Writing", href: "/blog" }, { label: post.title }]} />

        <div className="mt-12 grid gap-10 md:grid-cols-[9rem_minmax(0,1fr)]">
          <PostMeta post={post} />

          <div className="min-w-0">
            <div className="rise" style={rise(80)}>
              <PostHeader post={post} author={settings.name} avatarUrl={settings.avatarUrl} />
            </div>

            {post.coverUrl ? (
              <div className="reveal-clip relative mt-12 aspect-[16/9] overflow-hidden rounded-3xl border border-hairline bg-panel">
                <Image
                  src={post.coverUrl}
                  alt={post.coverAlt ?? ""}
                  fill
                  priority
                  sizes="(min-width: 1152px) 900px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            ) : null}

            <div className="mt-12 max-w-2xl">
              <PostBody value={post.body} />
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 ? (
        <section className="border-t border-hairline pt-4 pb-28">
          <Eyebrow className="mb-10">Keep reading</Eyebrow>
          <PostList posts={more} />
        </section>
      ) : null}
    </Container>
  );
}
