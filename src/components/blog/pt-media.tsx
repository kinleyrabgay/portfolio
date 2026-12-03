import Image from "next/image";
import type { PortableTextComponents } from "next-sanity";

type ImageValue = {
  url?: string;
  alt?: string;
  caption?: string;
  dimensions?: { width: number; height: number };
};

type CodeValue = { code: string; language?: string; filename?: string };

/** Custom block types: inline images and code blocks. */
export const mediaComponents: PortableTextComponents["types"] = {
  image: ({ value }: { value: ImageValue }) => {
    if (!value?.url) return null;
    const { width = 1600, height = 900 } = value.dimensions ?? {};
    return (
      <figure className="space-y-3 py-4">
        <Image
          src={value.url}
          alt={value.alt ?? ""}
          width={width}
          height={height}
          sizes="(min-width: 768px) 720px, 100vw"
          className="w-full rounded-2xl border border-hairline"
        />
        {value.caption ? (
          <figcaption className="font-mono text-label text-muted-foreground uppercase">
            {value.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  },
  codeBlock: ({ value }: { value: CodeValue }) => (
    <figure className="overflow-hidden rounded-2xl border border-hairline bg-surface">
      {value.filename || value.language ? (
        <figcaption className="flex items-center justify-between border-b border-hairline px-5 py-2.5 font-mono text-label text-muted-foreground uppercase">
          <span>{value.filename}</span>
          <span>{value.language}</span>
        </figcaption>
      ) : null}
      <pre className="overflow-x-auto p-5 font-mono text-caption leading-relaxed text-foreground">
        <code>{value.code}</code>
      </pre>
    </figure>
  ),
};
