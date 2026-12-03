import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Device frames for real screenshots (after Sana / Framer compositions).
 * The image is never stretched: it fills the frame from the top, so the
 * part of a page people see first is the part that shows.
 */

export function BrowserWindow({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)] ring-1 ring-black/10", className)}>
      <div className="flex h-6 items-center gap-1.5 border-b border-black/5 bg-[#f4f2ee] px-3 sm:h-7" aria-hidden>
        <span className="size-2 rounded-full bg-black/15" />
        <span className="size-2 rounded-full bg-black/15" />
        <span className="size-2 rounded-full bg-black/15" />
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

export function Phone({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        // Fixed bezel: percentage padding would be measured against the parent's
        // width, not the phone's, and balloon on wide stages.
        "rounded-[1.4rem] bg-[#111] p-1.5 shadow-[0_40px_80px_-25px_rgb(0_0_0/0.6)] ring-1 ring-white/10 sm:rounded-[2rem] sm:p-2",
        className,
      )}
    >
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.1rem] bg-white sm:rounded-[1.6rem]">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}
