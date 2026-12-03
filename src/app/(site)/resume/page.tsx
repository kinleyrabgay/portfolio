import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { getSections, getSettings } from "@/content/api";
import { pageMeta } from "@/lib/page-meta";
import { resumeDownloadUrl } from "@/lib/resume";

export function generateMetadata(): Promise<Metadata> {
  return pageMeta("pageResume", "/resume");
}

/**
 * The resume, uploaded in Sanity (Site Settings > Hero > Resume PDF):
 * download and open buttons, then the PDF itself in a paper-like frame.
 */
export default async function ResumePage() {
  const [settings, copy] = await Promise.all([getSettings(), getSections()]);
  const url = settings.resumeUrl;

  return (
    <Container>
      <PageHeader eyebrow="PDF" title={copy.pageResume.title} description={copy.pageResume.description} />

      <div className="pb-28">
        {url ? (
          <>
            <div className="mb-8 flex flex-wrap gap-3">
              <ButtonLink href={resumeDownloadUrl(url, settings.name)}>Download PDF</ButtonLink>
              <ButtonLink href={url} variant="secondary">
                Open in new tab
              </ButtonLink>
            </div>
            <div data-lenis-prevent className="overflow-hidden rounded-3xl border border-hairline bg-panel p-2 sm:p-4">
              <iframe
                src={`${url}#view=FitH`}
                title={`${settings.name} resume`}
                className="!pointer-events-auto h-[80vh] min-h-[36rem] w-full rounded-2xl bg-white"
              />
            </div>
          </>
        ) : (
          <p className="text-body text-muted-foreground">
            The resume will be here soon. Email me for a copy in the meantime.
          </p>
        )}
      </div>
    </Container>
  );
}
