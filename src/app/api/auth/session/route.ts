import { NextResponse } from "next/server";
import { isAuthenticatedRequest, isAuthEnforced } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isAuthenticatedRequest();
  return NextResponse.json(
    {
      ok: true,
      authenticated,
      protected: isAuthEnforced(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
