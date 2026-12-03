import { ContactSection } from "@/components/home/contact-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getSections, getSettings } from "@/content/api";

/** Chrome for every portfolio page: skip link, floating nav, contact, footer. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, copy] = await Promise.all([getSettings(), getSections()]);

  return (
    <>
      <a
        href="#content"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-caption text-background focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="content" className="flex-1">
        {children}
      </main>
      <ContactSection settings={settings} copy={copy.contact} />
      <SiteFooter />
    </>
  );
}
