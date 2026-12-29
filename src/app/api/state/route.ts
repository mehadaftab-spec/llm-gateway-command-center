import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { isAuthenticatedRequest } from "@/lib/auth";
import { readTrackerState, writeTrackerState } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = performance.now();
  const authed = await isAuthenticatedRequest();
  if (!authed) {
    metric("tracker.state.read", 1, { outcome: "unauthorized" });
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const { state, storageMode } = await readTrackerState();
    metric("tracker.state.read", 1, { outcome: "success", storage: storageMode });
    return NextResponse.json(
      { ok: true, storageMode, state },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    metric("tracker.state.read", 1, { outcome: "error" });
    const message = error instanceof Error ? error.message : "Failed to read state";
    return NextResponse.json(
      { ok: false, error: message },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  } finally {
    metric("tracker.state.read_duration_ms", performance.now() - startedAt);
  }
}

export async function POST(request: Request) {
  const startedAt = performance.now();
  const authed = await isAuthenticatedRequest();
  if (!authed) {
    metric("tracker.state.write", 1, { outcome: "unauthorized" });
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const body: unknown = await request.json();
    const { state, storageMode } = await writeTrackerState(body);
    metric("tracker.state.write", 1, { outcome: "success", storage: storageMode });
    return NextResponse.json(
      { ok: true, storageMode, state },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    metric("tracker.state.write", 1, { outcome: "error" });
    const message = error instanceof Error ? error.message : "Failed to save state";
    return NextResponse.json(
      { ok: false, error: message },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  } finally {
    metric("tracker.state.write_duration_ms", performance.now() - startedAt);
  }
}
