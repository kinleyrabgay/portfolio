import { NextResponse, type NextRequest } from "next/server";

const ROOT = (process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "kinleyrabgay.com").toLowerCase();
const SLUG = /^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/;

/** "lumen.kinleyrabgay.com" or "lumen.localhost" -> "lumen"; else null. */
function subdomainOf(host: string): string | null {
  for (const base of [ROOT, "localhost"]) {
    if (host.endsWith(`.${base}`)) {
      const sub = host.slice(0, -(base.length + 1));
      return SLUG.test(sub) ? sub : null;
    }
  }
  return null;
}

/**
 * Subdomain routing for sites for sale. Every path on <slug>.<root> renders
 * that site's full-screen preview; www redirects to the bare domain.
 */
export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const sub = subdomainOf(host);
  if (!sub) return NextResponse.next();

  if (sub === "www") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = ROOT;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/preview/${sub}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension.
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
