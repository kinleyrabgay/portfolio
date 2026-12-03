import Image from "next/image";
import Link from "next/link";

import { Marquee } from "@/components/motion/marquee";

export type StripItem = {
  key: string;
  title: string;
  meta: string;
  href: string;
  imageUrl?: string | null;
};

/**
 * Bottom-of-hero ticker of projects and sites for sale (after Freshman's
 * hero strip). Repeats the list until it is long enough to loop smoothly.
 */
export function ProjectStrip({ items }: { items: StripItem[] }) {
  if (items.length === 0) return null;
  const loop = Array.from({ length: Math.ceil(6 / items.length) }, () => items).flat();

  return (
    <div data-bp="ProjectStrip" className="border-t border-hairline py-4">
      <Marquee duration={loop.length * 7}>
        {loop.map((item, i) => (
          <Link key={`${item.key}-${i}`} href={item.href} className="group mr-10 flex items-center gap-3">
            {item.imageUrl ? (
              <span className="relative h-12 w-20 overflow-hidden rounded-md border border-hairline">
                <Image src={item.imageUrl} alt="" fill sizes="80px" className="object-cover object-top" />
              </span>
            ) : (
              <span aria-hidden className="size-1.5 rounded-full bg-signal" />
            )}
            <span className="leading-tight">
              <span className="block text-caption font-medium text-foreground uppercase transition-colors group-hover:text-signal">
                {item.title}
              </span>
              <span className="block font-mono text-label text-muted-foreground">{item.meta}</span>
            </span>
          </Link>
        ))}
      </Marquee>
    </div>
  );
}
