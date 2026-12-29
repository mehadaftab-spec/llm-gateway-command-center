import { NextResponse } from "next/server";
import { isBlobConfigured } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "llm-gateway-command-center",
      storage: isBlobConfigured() ? "vercel-blob-private" : "local-fallback",
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
