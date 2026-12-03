/** Sanity file URL that downloads instead of opening, named after the owner. */
export function resumeDownloadUrl(url: string, name: string) {
  if (!url) return "";
  const file = `${name.trim().replace(/\s+/g, "-")}-Resume.pdf`;
  return `${url}${url.includes("?") ? "&" : "?"}dl=${encodeURIComponent(file)}`;
}
