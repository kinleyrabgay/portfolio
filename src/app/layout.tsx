import type { Metadata, Viewport } from "next";

import { BlueprintMode } from "@/components/blueprint/blueprint-mode";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { ThemeProvider } from "@/components/theme-provider";
import { getSettings } from "@/content/api";
import { fontVariables } from "@/lib/fonts";
import { siteMetadata } from "@/lib/metadata";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  return siteMetadata(await getSettings());
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f1" },
    { media: "(prefers-color-scheme: dark)", color: "#141210" },
  ],
};

/** Root shell: fonts, theme, smooth scroll and Blueprint mode. No chrome. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontVariables} h-full antialiased`}
    >
      <body id="top" className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>{children}</SmoothScroll>
          <BlueprintMode />
        </ThemeProvider>
      </body>
    </html>
  );
}
