/**
 * next/image loader. Sanity images are resized and converted on Sanity's
 * own image CDN (cached worldwide, AVIF/WebP via auto=format) instead of
 * Next's optimizer, which is slow on large screenshots. Anything else
 * still goes through Next's built-in optimizer.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  const q = quality ?? 75;

  if (src.startsWith("https://cdn.sanity.io/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(q));
    url.searchParams.set("fit", "max");
    url.searchParams.set("auto", "format");
    return url.toString();
  }

  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${q}`;
}
