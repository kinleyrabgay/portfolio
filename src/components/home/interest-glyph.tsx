/**
 * Self-drawing line glyphs for interests (same .draw system as the service
 * glyphs), each in a colour that fits it. Picked by keyword; anything
 * unknown gets a simple spark in the signal colour.
 */
const library: { match: RegExp; color: string; paths: string[] }[] = [
  {
    match: /photo|camera/i,
    color: "#b7791f",
    paths: ["M3 7.5h4l1.5-2.5h7L17 7.5h4v11H3z", "M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"],
  },
  { match: /hik|mountain|trek|outdoor/i,
    color: "#2f7d4f", paths: ["M2.5 19.5l6.5-11 4 6.5 2.5-4 6 8.5z", "M7.2 11.5l1.8 1.5 1.5-1.2"] },
  {
    match: /chess/i,
    color: "#3b4a6b",
    paths: ["M9 20.5h6", "M8 18h8", "M12 4.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z", "M10 9.5l-1.2 8.5M14 9.5l1.2 8.5"],
  },
  { match: /coffee|tea/i,
    color: "#7a4a2b", paths: ["M4.5 9h12v6a4.5 4.5 0 0 1-4.5 4.5H9A4.5 4.5 0 0 1 4.5 15z", "M16.5 10.5h1.5a2.5 2.5 0 0 1 0 5h-1.5", "M8.5 3.5v2.5M12.5 3.5v2.5"] },
  { match: /music|guitar/i,
    color: "#7c3aed", paths: ["M9 18.5V6l10-2v12.5", "M6.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM16.5 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"] },
  { match: /read|book/i,
    color: "#b4441c", paths: ["M12 6.5c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z", "M12 6.5v13"] },
];

const spark = { color: "#c83000", paths: ["M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"] };

/** The interest's colour - chosen by association, not at random. */
export function interestColor(name: string) {
  return (library.find((entry) => entry.match.test(name)) ?? spark).color;
}

export function InterestGlyph({ name }: { name: string }) {
  const { paths, color } = library.find((entry) => entry.match.test(name)) ?? spark;
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="draw size-11"
      style={{ color }}
    >
      {paths.map((d) => (
        <path key={d} d={d} pathLength={1} />
      ))}
    </svg>
  );
}
