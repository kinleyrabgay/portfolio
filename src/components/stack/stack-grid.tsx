import type { StackGroup } from "@/content/types";

import { StackColumn } from "./stack-column";

/** Ruled column grid - reads like a spec sheet. */
export function StackGrid({ groups }: { groups: StackGroup[] }) {
  return (
    <div className="grid border-t border-l border-hairline sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((group, index) => (
        <StackColumn key={group.title} group={group} index={index} />
      ))}
    </div>
  );
}
