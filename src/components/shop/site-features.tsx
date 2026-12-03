import { Check } from "lucide-react";

import { Eyebrow } from "@/components/ui/eyebrow";

const included = [
  "Full source code, yours to keep",
  "Deployed to your domain",
  "CMS set up so you can edit content",
  "30 days of fixes after launch",
];

/** What the site does, and what comes with buying it. */
export function SiteFeatures({ features }: { features: string[] }) {
  return (
    <div data-bp="SiteFeatures" className="mt-20 grid gap-12 border-t border-hairline pt-10 md:grid-cols-2">
      <FeatureList title="Features" items={features} />
      <FeatureList title="Included when you buy" items={included} />
    </div>
  );
}

function FeatureList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="reveal">
      <Eyebrow as="h2" className="mb-5">
        {title}
      </Eyebrow>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-body text-foreground">
            <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
