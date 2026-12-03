import { NextResponse, type NextRequest } from "next/server";

import { sendEnquiry } from "@/lib/mailer";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** Small per-instance rate limit: 5 messages per IP per 10 minutes. */
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many messages. Try again later." }, { status: 429 });

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const field = (key: string) => (typeof body?.[key] === "string" ? (body[key] as string).trim() : "");
  const name = field("name");
  const email = field("email");
  const message = field("message");

  // Honeypot: real people never see this field.
  if (field("company")) return NextResponse.json({ ok: true });

  if (!name || name.length > 100) return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  if (!EMAIL.test(email) || email.length > 200) return NextResponse.json({ error: "Please check your email." }, { status: 400 });
  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json({ error: "Please write a little more (10 characters or more)." }, { status: 400 });
  }

  try {
    await sendEnquiry({ name, email, message });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] send failed", error);
    return NextResponse.json({ error: "Could not send right now. Please email me directly." }, { status: 500 });
  }
}
