import { Section } from "@/components/layout/section";
import type { Copy, Discipline } from "@/content/types";
import { heading } from "@/lib/heading";

import { ServiceRow } from "./service-row";

/** Services as full rows - nothing hidden behind a hover. */
export function ServicesSection({ index, copy, disciplines }: { index: string; copy: Copy; disciplines: Discipline[] }) {
  return (
    <Section id="services" index={index} {...heading(copy)}>
      <ul data-bp="ServicesList" className="border-b border-hairline">
        {disciplines.map((item, i) => (
          <ServiceRow key={item.title} item={item} index={i} />
        ))}
      </ul>
    </Section>
  );
}
