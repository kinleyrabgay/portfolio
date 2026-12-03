/**
 * Line glyphs for the service rows. Strokes draw in as the row scrolls into
 * view, then one part moves to tell the story (cursor lands, phone slides
 * up, data settles, arrow lifts off). Both are scroll-driven CSS - no loops.
 * See .draw / .glyph-move in reveal.css. Order matches disciplines.ts.
 */
type Part = { d: string; from?: string };

const glyphs: Part[][] = [
  // UI/UX design: an artboard, and a cursor that glides in and lands on it
  [{ d: "M3 4.5h18v12H3z" }, { d: "M3 8h18" }, { d: "M13 11.5l6.5 4.5-3 .8-1.2 2.7z", from: "translate(-5px, -6px)" }],
  // Frontend & mobile: a browser, and a phone that slides up beside it
  [
    { d: "M2 5h13v10H2z" },
    { d: "M2 8h13" },
    { d: "M17.5 7.5h4.5v12h-4.5z", from: "translate(0, 5px)" },
    { d: "M19 17.5h1.5", from: "translate(0, 5px)" },
  ],
  // Backend: a database whose middle band settles in like data landing
  [
    { d: "M4.5 6c0-1.6 3.4-2.8 7.5-2.8s7.5 1.2 7.5 2.8-3.4 2.8-7.5 2.8S4.5 7.6 4.5 6z" },
    { d: "M4.5 6v12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8V6" },
    { d: "M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8", from: "translate(0, -5px)" },
  ],
  // Ship & run: an arrow that lifts off its baseline
  [{ d: "M3.5 20.5h17" }, { d: "M12 17V3.5", from: "translate(0, 4px)" }, { d: "M6.5 9L12 3.5 17.5 9", from: "translate(0, 4px)" }],
];

export function ServiceGlyph({ index }: { index: number }) {
  const parts = glyphs[index % glyphs.length];

  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="draw size-14 overflow-visible text-foreground md:size-16"
    >
      {parts.map((part) => (
        <path
          key={part.d}
          d={part.d}
          pathLength={1}
          className={part.from ? "glyph-move" : undefined}
          style={part.from ? ({ "--from": part.from } as React.CSSProperties) : undefined}
        />
      ))}
    </svg>
  );
}
