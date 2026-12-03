import Link from "next/link";

import { Container } from "@/components/layout/container";
import { LocalTime } from "@/components/local-time";
import { getSettings, getSites } from "@/content/api";
import { site } from "@/content/site";
import { visibleNav } from "@/lib/nav";

import {
  FooterBar,
  FooterColumn,
  FooterWordmark,
  footerLink,
} from "./footer-parts";

export async function SiteFooter() {
  const [settings, sites] = await Promise.all([getSettings(), getSites()]);
  const sitemap = visibleNav(sites.length > 0);

  return (
    <footer className="mt-auto overflow-hidden border-t border-hairline pt-16">
      <Container>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <FooterColumn title="Sitemap">
            {sitemap.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Elsewhere">
            {settings.socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} className={footerLink}>
                  {social.label}
                </a>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Based in">
            <li className="text-caption text-foreground">{settings.location}</li>
            <li>
              <LocalTime
                timeZone={site.timeZone}
                className="font-mono text-caption text-muted-foreground tabular-nums"
              />
            </li>
          </FooterColumn>

          <FooterColumn title="Resume">
            <li>
              <a href="/resume" className={footerLink}>
                View resume
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className={footerLink}>
                Email me
              </a>
            </li>
          </FooterColumn>
        </div>

        <FooterBar name={settings.name} />
      </Container>

      <FooterWordmark name={settings.name} />
    </footer>
  );
}
