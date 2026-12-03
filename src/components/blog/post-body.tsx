import { PortableText } from "next-sanity";

import type { PortableBlock } from "@/content/types";

import { mediaComponents } from "./pt-media";
import { textComponents } from "./pt-text";

const components = { ...textComponents, types: mediaComponents };

export function PostBody({ value }: { value: PortableBlock[] }) {
  return (
    <div className="space-y-6">
      <PortableText value={value} components={components} />
    </div>
  );
}
