import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

/**
 * Sanity webhook target. Publishing a document revalidates only the tag for
 * that document type, so the rest of the site stays cached.
 *
 * Configure at sanity.io/manage -> API -> Webhooks:
 *   URL:     https://<your-domain>/api/revalidate
 *   Trigger: create, update, delete
 *   Secret:  the value of SANITY_REVALIDATE_SECRET
 */
export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<{ _type: string }>(
      req,
      process.env.SANITY_REVALIDATE_SECRET,
    );

    if (!isValidSignature) {
      return new NextResponse("Invalid signature", { status: 401 });
    }

    if (!body?._type) {
      return new NextResponse("Bad request", { status: 400 });
    }

    revalidateTag(body._type, "max");

    return NextResponse.json({ revalidated: true, tag: body._type });
  } catch (error) {
    console.error("[sanity] revalidate failed", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}
