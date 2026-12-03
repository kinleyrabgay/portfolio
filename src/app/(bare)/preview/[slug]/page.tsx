import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PreviewBar } from "@/components/shop/preview-bar";
import { SiteThumb } from "@/components/shop/site-thumb";
import { getSettings, getSite, getSites } from "@/content/api";

export async function generateStaticParams() {
  return (await getSites()).map((site) => ({ slug: site.slug }));
}

export async function generateMetadata({ params }: PageProps<"/preview/[slug]">): Promise<Metadata> {
  const site = await getSite((await params).slug);
  return {
    title: site ? `${site.title} - live preview` : "Preview",
    robots: { index: false, follow: false },
  };
}

/**
 * What <slug>.kinleyrabgay.com serves (rewritten by src/proxy.ts): the live
 * demo full screen, with a floating bar to buy it or read the details.
 */
export default async function PreviewPage({ params }: PageProps<"/preview/[slug]">) {
  const { slug } = await params;
  const [site, settings] = await Promise.all([getSite(slug), getSettings()]);
  if (!site) notFound();

  return (
    <div className="fixed inset-0 bg-background">
      {site.demoUrl ? (
        <iframe
          src={site.demoUrl}
          title={`${site.title} live demo`}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          className="size-full"
        />
      ) : (
        <div className="relative size-full">
          <SiteThumb site={site} sizes="100vw" />
          <p className="absolute top-6 left-1/2 -translate-x-1/2 rounded-full border border-hairline bg-background px-4 py-2 font-mono text-label text-muted-foreground uppercase">
            Live demo coming soon
          </p>
        </div>
      )}
      <PreviewBar site={site} email={settings.email} owner={settings.name} />
    </div>
  );
}
