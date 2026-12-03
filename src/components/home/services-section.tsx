import { Section } from "@/components/layout/section";
import type { Discipline } from "@/content/types";

import { ServiceRow } from "./service-row";

/** Services as full rows - nothing hidden behind a hover. */
export function ServicesSection({ index, disciplines }: { index: string; disciplines: Discipline[] }) {
  return (
    <Section
      id="services"
      index={index}
      label="Services"
      title="Everything, end to end"
      accent="end to end"
      description="One person from the first sketch to the release - so nothing gets lost between design, code and production."
    >
      <ul data-bp="ServicesList" className="border-b border-hairline">
        {disciplines.map((item, i) => (
          <ServiceRow key={item.title} item={item} index={i} />
        ))}
      </ul>
    </Section>
  );
}
