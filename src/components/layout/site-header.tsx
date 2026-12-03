import Link from "next/link";

import { BlueprintToggle } from "@/components/blueprint/blueprint-toggle";
import { Container } from "@/components/layout/container";
import { ThemeToggle } from "@/components/theme-toggle";
import { getSettings, getSites } from "@/content/api";

import { MenuOverlay } from "./menu-overlay";
import { ScrollProgress } from "./scroll-progress";

/**
 * Floating pill (after Fourmula): name, live scroll %, Blueprint toggle,
 * theme, and the Menu button that opens the full-screen overlay.
 */
export async function SiteHeader() {
  const [settings, sites] = await Promise.all([getSettings(), getSites()]);

  return (
    <header data-bp="SiteHeader" className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <Container>
        <div className="pointer-events-auto flex h-14 items-center justify-between gap-2 rounded-full border border-hairline bg-background/90 py-2 pr-2 pl-5 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.18)] backdrop-blur-xl backdrop-saturate-150">
          <Link href="/" className="group inline-flex items-center text-caption font-semibold tracking-tight text-foreground">
            {settings.name}
            <span className="text-signal transition-transform duration-300 group-hover:translate-x-0.5">.</span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <ScrollProgress />
            <BlueprintToggle className="hidden sm:inline-flex" />
            <ThemeToggle />
            <MenuOverlay email={settings.email} hasSites={sites.length > 0} />
          </div>
        </div>
      </Container>
    </header>
  );
}
