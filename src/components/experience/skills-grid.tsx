import { SubHeader } from "@/components/layout/sub-header";
import type { Skill } from "@/content/data/skills";

/** Relative luminance of a hex colour, 0 (black) to 1 (white). */
function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Logo grid: each mark in its brand colour on a calm neutral tile, so the
 * grid stays quiet next to the timeline; the brand tint fills the tile on
 * hover. Near-black marks switch to the text colour in dark mode.
 */
export function SkillsGrid({ skills, label }: { skills: Skill[]; label: string }) {
  return (
    <div data-bp="SkillsGrid" className="lg:sticky lg:top-28 lg:self-start">
      <SubHeader label={label} count={skills.length} />
      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-4">
        {skills.map(({ name, icon }) => {
          const dark = luminance(icon.hex) < 0.05;
          return (
            <li
              key={name}
              className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-hairline bg-background/70 p-2 transition-colors duration-300 hover:border-transparent hover:bg-[var(--tint)]"
              style={{ "--tint": `#${icon.hex}${dark ? "14" : "1f"}` } as React.CSSProperties}
            >
              <svg
                role="img"
                aria-label={name}
                viewBox="0 0 24 24"
                className={`size-7 transition-transform duration-300 group-hover:scale-110 ${dark ? "dark:fill-foreground" : ""}`}
                style={{ fill: dark ? undefined : `#${icon.hex}` }}
              >
                {dark ? <path d={icon.path} className="fill-[#111] dark:fill-foreground" /> : <path d={icon.path} />}
              </svg>
              <span className="text-center text-[0.625rem] leading-tight text-foreground/70">{name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
