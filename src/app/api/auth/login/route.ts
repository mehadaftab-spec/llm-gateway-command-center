import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import {
  createSignedSessionToken,
  getSessionCookieOptions,
  verifyPasscode,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

// Lightweight per-instance brute-force throttle
const failedAttempts = new Map<string, { count: number; resetAt: number }>();

function getClientKey(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return "unknown";
}

export async function POST(request: Request) {
  const clientKey = getClientKey(request);
  const now = Date.now();
  const entry = failedAttempts.get(clientKey);

  if (entry && entry.resetAt > now && entry.count >= 8) {
    metric("tracker.auth.login", 1, { outcome: "rate_limited" });
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Please wait a minute and try again." },
      { status: 429, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const body = (await request.json()) as { passcode?: unknown };
    const passcode = typeof body.passcode === "string" ? body.passcode.trim() : "";

    if (!passcode || !verifyPasscode(passcode)) {
      const nextCount = entry && entry.resetAt > now ? entry.count + 1 : 1;
      failedAttempts.set(clientKey, {
        count: nextCount,
        resetAt: now + 60_000,
      });
      metric("tracker.auth.login", 1, { outcome: "invalid" });
      return NextResponse.json(
        { ok: false, error: "Incorrect passcode." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    failedAttempts.delete(clientKey);
    const token = createSignedSessionToken();
    const res = NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } }
    );
    res.cookies.set({ ...getSessionCookieOptions(), value: token });
    metric("tracker.auth.login", 1, { outcome: "success" });
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}
