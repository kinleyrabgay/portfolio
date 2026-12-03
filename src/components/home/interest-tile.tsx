import Image from "next/image";

import { InterestGlyph, interestColor } from "./interest-glyph";

/**
 * One interest. With a photo (from Sanity) it fills the tile with the name
 * over a soft gradient (after Portrait's bento); without one, a tinted tile
 * with the drawn glyph in the interest's own colour.
 */
export function InterestTile({ name, imageUrl }: { name: string; imageUrl?: string }) {
  if (imageUrl) {
    return (
      <div className="reveal reveal-clip group relative aspect-[5/4] overflow-hidden rounded-3xl">
        <Image
          src={imageUrl}
          alt={name}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <p className="absolute bottom-6 left-6 text-title font-medium text-white sm:bottom-7 sm:left-7">{name}</p>
      </div>
    );
  }

  const color = interestColor(name);
  return (
    <div
      className="reveal flex aspect-[5/4] flex-col justify-between rounded-3xl p-6 sm:p-7"
      style={{ backgroundColor: `${color}14`, boxShadow: `inset 0 0 0 1px ${color}22` }}
    >
      <InterestGlyph name={name} />
      <p className="text-title font-medium text-foreground">{name}</p>
    </div>
  );
}
