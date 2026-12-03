import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { PostBody } from "@/components/blog/post-body";
import { PostHeader } from "@/components/blog/post-header";
import { PostList } from "@/components/blog/post-list";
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
        <div className="mx-auto max-w-3xl">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Writing", href: "/blog" }]} />

          <div className="rise mt-12" style={rise(80)}>
            <PostHeader post={post} author={settings.name} avatarUrl={settings.avatarUrl} />
          </div>
        </div>

        {post.coverUrl ? (
          <div className="reveal-clip relative mx-auto mt-14 aspect-[16/9] max-w-5xl overflow-hidden rounded-3xl border border-hairline bg-panel">
            <Image
              src={post.coverUrl}
              alt={post.coverAlt ?? ""}
              fill
              priority
              sizes="(min-width: 1152px) 1024px, 100vw"
              className="object-cover object-top"
            />
          </div>
        ) : null}

        <div className="mx-auto mt-14 max-w-3xl">
          <PostBody value={post.body} />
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
