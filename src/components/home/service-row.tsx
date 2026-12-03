import type { Discipline } from "@/content/types";

import { ServiceGlyph } from "./service-glyph";

/**
 * One service, fully visible (after Instrument's offerings + Koto's ruled
 * lists): a self-drawing glyph in the label rail, the name large, then the summary, a
 * two-column list of deliverables and the tools behind them.
 */
export function ServiceRow({ item, index }: { item: Discipline; index: number }) {
  return (
    <li className="reveal grid gap-6 border-t border-hairline py-12 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-10 md:py-16">
      <div className="md:pt-3">
        <ServiceGlyph index={index} />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <h3 className="text-display font-medium text-foreground text-balance">{item.title}</h3>

        <div className="space-y-8 lg:pt-3">
          <p className="max-w-xl text-lead text-foreground/85 text-pretty">{item.summary}</p>

          <ul className="grid gap-x-8 sm:grid-cols-2">
            {item.deliverables.map((deliverable) => (
              <li key={deliverable} className="border-b border-hairline py-3 text-body text-foreground">
                {deliverable}
              </li>
            ))}
          </ul>

          <p className="font-mono text-label text-muted-foreground uppercase">
            {item.tools.join(" / ")}
          </p>
        </div>
      </div>
    </li>
  );
}
