import { get, put } from "@vercel/blob";
import type { ChunkTiming, TrackerState } from "@/types/tracker";

const STATE_BLOB_PATH = "command-center/tracker-state-v1.json";

export function createDefaultState(): TrackerState {
  const today = new Date().toISOString().slice(0, 10);
  return {
    version: 2,
    theme: "dark",
    handbookDone: {},
    handbookNotes: {},
    chunkTimings: {},
    skillsDone: {},
    blueprintDone: {},
    interviewDone: {},
    logs: [
      {
        id: "welcome-log-1",
        date: today,
        category: "Project Build",
        phaseRef: "Phase 00",
        durationMins: 15,
        title: "Launched Smart LLM Gateway Command Center",
        notes:
          "Locked in Project #1 (Smart LLM Cost, Semantic Cache & Routing Gateway). Ready to start Chunk 0.1: installing Python 3.12 and Git!",
        blockers: "",
        createdAt: new Date().toISOString(),
      },
    ],
    links: [
      {
        id: "link-aistudio",
        label: "Google AI Studio (Free Gemini API Key)",
        url: "https://aistudio.google.com/apikey",
        tag: "Docs",
      },
      {
        id: "link-colab",
        label: "Google Colab (AI Pro Cloud GPUs)",
        url: "https://colab.research.google.com/",
        tag: "Colab",
      },
      {
        id: "link-github-profile",
        label: "My GitHub Profile",
        url: "https://github.com/mehadaftab-spec",
        tag: "GitHub",
      },
    ],
    metrics: {
      costSavedPct: "47",
      p95LatencyBeforeMs: "2150",
      p95LatencyAfterMs: "1290",
      cacheHitRatePct: "31",
      falsePositivePct: "0.6",
      qualityRetainedPct: "96",
      totalQueriesTested: "500",
    },
    updatedAt: new Date().toISOString(),
  };
}

export function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

function sanitizeTimings(raw: unknown): Record<string, ChunkTiming> {
  if (!raw || typeof raw !== "object") return {};
  const out: Record<string, ChunkTiming> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (v && typeof v === "object") {
      const item = v as Partial<ChunkTiming>;
      out[k] = {
        startDate: typeof item.startDate === "string" ? item.startDate.slice(0, 10) : "",
        endDate: typeof item.endDate === "string" ? item.endDate.slice(0, 10) : "",
        actualMinutes:
          typeof item.actualMinutes === "number" && Number.isFinite(item.actualMinutes)
            ? Math.max(0, Math.min(10000, Math.round(item.actualMinutes)))
            : 0,
      };
    }
  }
  return out;
}

export function sanitizeState(raw: unknown): TrackerState {
  const defaults = createDefaultState();
  if (!raw || typeof raw !== "object") return defaults;
  const obj = raw as Partial<TrackerState>;

  return {
    version: 2,
    theme: obj.theme === "light" ? "light" : "dark",
    handbookDone:
      obj.handbookDone && typeof obj.handbookDone === "object"
        ? obj.handbookDone
        : {},
    handbookNotes:
      obj.handbookNotes && typeof obj.handbookNotes === "object"
        ? obj.handbookNotes
        : {},
    chunkTimings: sanitizeTimings(obj.chunkTimings),
    skillsDone:
      obj.skillsDone && typeof obj.skillsDone === "object" ? obj.skillsDone : {},
    blueprintDone:
      obj.blueprintDone && typeof obj.blueprintDone === "object"
        ? obj.blueprintDone
        : {},
    interviewDone:
      obj.interviewDone && typeof obj.interviewDone === "object"
        ? obj.interviewDone
        : {},
    logs: Array.isArray(obj.logs) ? obj.logs.slice(0, 500) : defaults.logs,
    links: Array.isArray(obj.links) ? obj.links.slice(0, 100) : defaults.links,
    metrics:
      obj.metrics && typeof obj.metrics === "object"
        ? { ...defaults.metrics, ...obj.metrics }
        : defaults.metrics,
    updatedAt:
      typeof obj.updatedAt === "string"
        ? obj.updatedAt
        : new Date().toISOString(),
  };
}

export async function readTrackerState(): Promise<{
  state: TrackerState;
  storageMode: "vercel-blob" | "ephemeral-default";
}> {
  if (!isBlobConfigured()) {
    return {
      state: createDefaultState(),
      storageMode: "ephemeral-default",
    };
  }

  try {
    const result = await get(STATE_BLOB_PATH, {
      access: "private",
      useCache: false,
    });

    if (!result || result.statusCode !== 200 || !result.stream) {
      return {
        state: createDefaultState(),
        storageMode: "vercel-blob",
      };
    }

    const text = await new Response(result.stream).text();
    const parsed: unknown = JSON.parse(text);
    return {
      state: sanitizeState(parsed),
      storageMode: "vercel-blob",
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (
      message.toLowerCase().includes("not found") ||
      message.toLowerCase().includes("404") ||
      message.toLowerCase().includes("does not exist")
    ) {
      return {
        state: createDefaultState(),
        storageMode: "vercel-blob",
      };
    }
    throw err;
  }
}

export async function writeTrackerState(incoming: unknown): Promise<{
  state: TrackerState;
  storageMode: "vercel-blob" | "ephemeral-default";
}> {
  const clean = sanitizeState(incoming);
  clean.updatedAt = new Date().toISOString();

  if (!isBlobConfigured()) {
    return {
      state: clean,
      storageMode: "ephemeral-default",
    };
  }

  await put(STATE_BLOB_PATH, JSON.stringify(clean, null, 2), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });

  return {
    state: clean,
    storageMode: "vercel-blob",
  };
}
