import { Container } from "@/components/layout/container";
import { Magnetic } from "@/components/motion/magnetic";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { ButtonLink } from "@/components/ui/button-link";
import type { Settings } from "@/content/api";
import { site } from "@/content/site";
import { rise } from "@/lib/motion";

import { HeroName } from "./hero-name";
import { PhaseSection } from "./phase-section";
import { ProjectStrip, type StripItem } from "./project-strip";
import { RoleCycler } from "./role-cycler";

/**
 * Full-screen ink hero (after KODE / Freshman): the name, alive under the
 * cursor, then role line, intro and actions stacked on the same left edge.
 * Project ticker along the bottom.
 */
export function Hero({ settings, roles, items, hasSites }: { settings: Settings; roles: string[]; items: StripItem[]; hasSites: boolean }) {
  return (
    <PhaseSection timeZone={site.timeZone} className="flex min-h-[min(100svh,60rem)] flex-col">
      <Container className="flex flex-1 flex-col justify-center pt-32 pb-14">
        <ScrollDrift lift={180} fade={0.9} className="-ml-[0.04em]">
          <HeroName name={settings.name} />
        </ScrollDrift>

        <ScrollDrift lift={70} fade={0.95} className="mt-12 max-w-3xl">
          <div className="rise" style={rise(700)}>
            <p className="text-display-sm font-medium text-foreground text-balance">
              {settings.heroLead} <RoleCycler roles={roles} />
            </p>
            <p className="mt-6 max-w-xl text-lead text-muted-foreground text-pretty">{settings.intro}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <ButtonLink href="#work" className="bg-signal text-white">
                  See my work
                </ButtonLink>
              </Magnetic>
              <ButtonLink href={hasSites ? "/sites" : "#contact"} variant="secondary">
                {hasSites ? "Sites for sale" : "Get in touch"}
              </ButtonLink>
            </div>
          </div>
        </ScrollDrift>
      </Container>

      <ProjectStrip items={items} />
    </PhaseSection>
  );
}
