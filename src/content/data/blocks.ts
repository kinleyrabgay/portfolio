import type { PortableBlock } from "@/content/types";

type Item = string | { h2: string } | { code: string; language?: string };

/** Builds Portable Text blocks from plain strings for the placeholders. */
export function blocks(...items: Item[]): PortableBlock[] {
  return items.map((item, i) => {
    const _key = `b${i}`;
    if (typeof item === "object" && "code" in item) {
      return { _type: "codeBlock", _key, code: item.code, language: item.language };
    }
    const text = typeof item === "string" ? item : item.h2;
    return {
      _type: "block",
      _key,
      style: typeof item === "string" ? "normal" : "h2",
      markDefs: [],
      children: [{ _type: "span", _key: `${_key}s`, text, marks: [] }],
    };
  });
}

