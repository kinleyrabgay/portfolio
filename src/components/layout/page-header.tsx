import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Period } from "@/components/ui/period";
import { rise } from "@/lib/motion";

/** Sub-page header: breadcrumb, oversized title, one line of context. */
export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  /** Short count or context shown under the description, e.g. "3 available". */
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="pt-32 pb-16 sm:pt-40 sm:pb-20">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: title }]} />

      <div
        className="rise mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-16"
        style={rise(80)}
      >
        <h1 className="text-hero font-semibold text-foreground text-balance">
          <Period>{title}</Period>
        </h1>
        <div className="space-y-3 lg:pb-3">
          {description ? <p className="max-w-md text-body text-muted-foreground text-pretty">{description}</p> : null}
          <p className="font-mono text-label text-foreground uppercase">{eyebrow}</p>
        </div>
      </div>
    </div>
  );
}
