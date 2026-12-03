import { Section } from "@/components/layout/section";
import { LocalTime } from "@/components/local-time";
import { site } from "@/content/site";

import { InterestTile } from "./interest-tile";

/**
 * Off the clock (after Portrait's personal bento + Clay's "where we're
 * digging" cards): a statement, then a bento - an ink tile with where I am
 * and my live local time, and one tile per interest (photo or drawn glyph).
 */
export function InterestsSection({
  index,
  blurb,
  interests,
  photos,
  location,
}: {
  index: string;
  blurb: string;
  interests: string[];
  photos: { name: string; imageUrl: string }[];
  location: string;
}) {
  const photoFor = (name: string) =>
    photos.find((p) => p.name.trim().toLowerCase() === name.trim().toLowerCase())?.imageUrl;

  return (
    <Section id="outside" index={index} label="Outside the editor" title="Off the clock" accent="the clock">
      <div className="grid gap-10 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-10">
        <span aria-hidden className="hidden md:block" />
        <div className="space-y-12">
          <p className="max-w-3xl text-display-sm font-medium text-foreground text-pretty">{blurb}</p>

          <div data-bp="InterestsBento" className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            <div className="ink reveal col-span-2 flex min-h-56 flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-1 lg:row-span-2">
              <p className="font-mono text-label text-muted-foreground uppercase">Where I build from</p>
              <div>
                <LocalTime
                  timeZone={site.timeZone}
                  className="block text-display font-semibold text-foreground tabular-nums"
                  offsetClassName="mt-1 block font-mono text-label font-normal text-muted-foreground uppercase"
                />
                <p className="mt-3 text-body text-foreground/80">{location}</p>
              </div>
            </div>

            {interests.map((interest) => (
              <InterestTile key={interest} name={interest} imageUrl={photoFor(interest)} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
