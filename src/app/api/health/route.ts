import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Minimal zero-leakage health endpoint (exposes no internal storage or env metadata)
export async function GET() {
  return NextResponse.json(
    { ok: true },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
