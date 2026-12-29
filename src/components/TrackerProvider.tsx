"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ALL_CHUNKS } from "@/data/handbook";
import { ALL_SKILLS } from "@/data/skills";
import { INTERVIEW_QUESTIONS } from "@/data/toolkit";
import type {
  BenchmarkMetrics,
  BuildLogEntry,
  ChunkTiming,
  ResourceLink,
  ThemeMode,
  TrackerState,
} from "@/types/tracker";
import { LockScreen } from "./LockScreen";

type AuthStatus = "checking" | "locked" | "authenticated";
type SyncStatus = "loading" | "synced" | "saving" | "local-only" | "error";

export interface BuilderStats {
  handbookCount: number;
  handbookPct: number;
  skillsCount: number;
  skillsPct: number;
  blueprintCount: number;
  blueprintPct: number;
  interviewCount: number;
  overallPct: number;
  totalDone: number;
  totalTasks: number;
  totalMinutesLogged: number;
  xp: number;
  level: number;
  rankTitle: string;
  nextLevelXp: number;
  levelProgressPct: number;
  nextChunk: (typeof ALL_CHUNKS)[number];
}

interface TrackerContextValue {
  state: TrackerState;
  stats: BuilderStats;
  syncStatus: SyncStatus;
  storageMode: string;
  isProtected: boolean;
  mounted: boolean;
  toast: string | null;
  showToast: (msg: string) => void;
  toggleTheme: () => void;
  logout: () => Promise<void>;
  toggleHandbookDone: (chunkId: string) => void;
  updateHandbookNote: (chunkId: string, note: string) => void;
  updateChunkTiming: (chunkId: string, patch: Partial<ChunkTiming>) => void;
  toggleSkillDone: (skillId: string) => void;
  toggleBlueprintDone: (chunkId: string) => void;
  toggleInterviewDone: (id: string) => void;
  addLog: (entry: Omit<BuildLogEntry, "id" | "createdAt">) => void;
  deleteLog: (id: string) => void;
  updateMetrics: (next: BenchmarkMetrics) => void;
  addLink: (link: Omit<ResourceLink, "id">) => void;
  deleteLink: (id: string) => void;
  exportJsonBackup: () => void;
}

const TrackerContext = createContext<TrackerContextValue | null>(null);

const THEME_STORAGE_KEY = "llm-gateway-theme";

const RANKS = [
  { minXp: 0, level: 1, title: "Curious C++ Dev" },
  { minXp: 250, level: 2, title: "API Apprentice" },
  { minXp: 650, level: 3, title: "Cache Architect" },
  { minXp: 1200, level: 4, title: "ML Router Engineer" },
  { minXp: 1900, level: 5, title: "Production Infra Builder" },
  { minXp: 2600, level: 6, title: "Interview-Ready Systems Pro" },
];

function makeInitialState(): TrackerState {
  return {
    version: 2,
    theme: "dark",
    handbookDone: {},
    handbookNotes: {},
    chunkTimings: {},
    skillsDone: {},
    blueprintDone: {},
    interviewDone: {},
    logs: [],
    links: [],
    metrics: {
      costSavedPct: "47",
      p95LatencyBeforeMs: "2150",
      p95LatencyAfterMs: "1290",
      cacheHitRatePct: "31",
      falsePositivePct: "0.6",
      qualityRetainedPct: "96",
      totalQueriesTested: "500",
    },
    updatedAt: "2026-12-29T00:00:00.000Z",
  };
}

function applyThemeToDom(theme: ThemeMode) {
  if (typeof document === "undefined") return;
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore
  }
}

export function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function TrackerProvider({ children }: { children: React.ReactNode }) {
  const [authStatus, setAuthStatus] = useState<AuthStatus>("checking");
  const [isProtected, setIsProtected] = useState(true);
  const [state, setState] = useState<TrackerState>(() => makeInitialState());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("loading");
  const [storageMode, setStorageMode] = useState<string>("checking");
  const [mounted, setMounted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHydratedRef = useRef(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3000);
  }, []);

  const loadStateFromServer = useCallback(async () => {
    setSyncStatus("loading");
    try {
      const res = await fetch("/api/state", { cache: "no-store" });
      if (res.status === 401) {
        setAuthStatus("locked");
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as {
        ok: boolean;
        storageMode: string;
        state: TrackerState;
      };
      setState(data.state);
      applyThemeToDom(data.state.theme);
      setStorageMode(data.storageMode);
      setSyncStatus(data.storageMode === "vercel-blob" ? "synced" : "local-only");
      setAuthStatus("authenticated");
      isHydratedRef.current = true;
    } catch {
      setSyncStatus("error");
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    let cancelled = false;

    async function checkSession() {
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        const data = (await res.json()) as {
          authenticated?: boolean;
          protected?: boolean;
        };
        if (cancelled) return;
        setIsProtected(Boolean(data.protected));
        if (data.authenticated) {
          await loadStateFromServer();
        } else {
          setAuthStatus("locked");
        }
      } catch {
        if (!cancelled) setAuthStatus("locked");
      }
    }

    checkSession();
    return () => {
      cancelled = true;
    };
  }, [loadStateFromServer]);

  const persistState = useCallback((nextState: TrackerState) => {
    if (!isHydratedRef.current) return;
    setSyncStatus("saving");
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);

    saveTimerRef.current = setTimeout(async () => {
      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(nextState),
        });
        if (res.status === 401) {
          setAuthStatus("locked");
          return;
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { ok: boolean; storageMode: string };
        setStorageMode(data.storageMode);
        setSyncStatus(data.storageMode === "vercel-blob" ? "synced" : "local-only");
      } catch {
        setSyncStatus("error");
      }
    }, 500);
  }, []);

  const mutateState = useCallback(
    (updater: (prev: TrackerState) => TrackerState) => {
      setState((prev) => {
        const next: TrackerState = {
          ...updater(prev),
          updatedAt: new Date().toISOString(),
        };
        persistState(next);
        return next;
      });
    },
    [persistState]
  );

  const toggleTheme = useCallback(() => {
    mutateState((prev) => {
      const nextTheme: ThemeMode = prev.theme === "dark" ? "light" : "dark";
      applyThemeToDom(nextTheme);
      return { ...prev, theme: nextTheme };
    });
  }, [mutateState]);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      isHydratedRef.current = false;
      setState(makeInitialState());
      setAuthStatus("locked");
    }
  }, []);

  const toggleHandbookDone = useCallback(
    (chunkId: string) => {
      const wasDone = Boolean(state.handbookDone[chunkId]);
      const today = todayIso();
      mutateState((prev) => {
        const nowDone = !prev.handbookDone[chunkId];
        const prevTiming = prev.chunkTimings[chunkId] ?? {
          startDate: "",
          endDate: "",
          actualMinutes: 0,
        };
        const updatedTiming: ChunkTiming = {
          startDate: prevTiming.startDate || (nowDone ? today : ""),
          endDate: nowDone ? prevTiming.endDate || today : prevTiming.endDate,
          actualMinutes: prevTiming.actualMinutes,
        };
        return {
          ...prev,
          handbookDone: { ...prev.handbookDone, [chunkId]: nowDone },
          chunkTimings: { ...prev.chunkTimings, [chunkId]: updatedTiming },
        };
      });
      if (!wasDone) {
        showToast("+50 XP · Chunk ticked! End date logged — remember to git commit.");
      }
    },
    [mutateState, showToast, state.handbookDone]
  );

  const updateHandbookNote = useCallback(
    (chunkId: string, note: string) => {
      mutateState((prev) => ({
        ...prev,
        handbookNotes: { ...prev.handbookNotes, [chunkId]: note },
      }));
    },
    [mutateState]
  );

  const updateChunkTiming = useCallback(
    (chunkId: string, patch: Partial<ChunkTiming>) => {
      mutateState((prev) => {
        const current = prev.chunkTimings[chunkId] ?? {
          startDate: "",
          endDate: "",
          actualMinutes: 0,
        };
        return {
          ...prev,
          chunkTimings: {
            ...prev.chunkTimings,
            [chunkId]: { ...current, ...patch },
          },
        };
      });
    },
    [mutateState]
  );

  const toggleSkillDone = useCallback(
    (skillId: string) => {
      const wasDone = Boolean(state.skillsDone[skillId]);
      mutateState((prev) => ({
        ...prev,
        skillsDone: { ...prev.skillsDone, [skillId]: !prev.skillsDone[skillId] },
      }));
      if (!wasDone) showToast("+25 XP · Skill mastered!");
    },
    [mutateState, showToast, state.skillsDone]
  );

  const toggleBlueprintDone = useCallback(
    (chunkId: string) => {
      const wasDone = Boolean(state.blueprintDone[chunkId]);
      mutateState((prev) => ({
        ...prev,
        blueprintDone: {
          ...prev.blueprintDone,
          [chunkId]: !prev.blueprintDone[chunkId],
        },
      }));
      if (!wasDone) showToast("+60 XP · Production spec shipped!");
    },
    [mutateState, showToast, state.blueprintDone]
  );

  const toggleInterviewDone = useCallback(
    (id: string) => {
      const wasDone = Boolean(state.interviewDone[id]);
      mutateState((prev) => ({
        ...prev,
        interviewDone: {
          ...prev.interviewDone,
          [id]: !prev.interviewDone[id],
        },
      }));
      if (!wasDone) showToast("+30 XP · Interview question locked in!");
    },
    [mutateState, showToast, state.interviewDone]
  );

  const addLog = useCallback(
    (entry: Omit<BuildLogEntry, "id" | "createdAt">) => {
      mutateState((prev) => ({
        ...prev,
        logs: [
          {
            ...entry,
            id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            createdAt: new Date().toISOString(),
          },
          ...prev.logs,
        ],
      }));
      showToast("Session saved to Vercel Blob!");
    },
    [mutateState, showToast]
  );

  const deleteLog = useCallback(
    (id: string) => {
      mutateState((prev) => ({
        ...prev,
        logs: prev.logs.filter((l) => l.id !== id),
      }));
    },
    [mutateState]
  );

  const updateMetrics = useCallback(
    (next: BenchmarkMetrics) => {
      mutateState((prev) => ({ ...prev, metrics: next }));
    },
    [mutateState]
  );

  const addLink = useCallback(
    (link: Omit<ResourceLink, "id">) => {
      mutateState((prev) => ({
        ...prev,
        links: [...prev.links, { ...link, id: `link-${Date.now()}` }],
      }));
      showToast("Link saved!");
    },
    [mutateState, showToast]
  );

  const deleteLink = useCallback(
    (id: string) => {
      mutateState((prev) => ({
        ...prev,
        links: prev.links.filter((l) => l.id !== id),
      }));
    },
    [mutateState]
  );

  const exportJsonBackup = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `llm-gateway-backup-${todayIso()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const stats = useMemo<BuilderStats>(() => {
    const handbookCount = ALL_CHUNKS.filter((c) => state.handbookDone[c.id]).length;
    const skillsCount = ALL_SKILLS.filter((s) => state.skillsDone[s.id]).length;
    const blueprintCount = ALL_CHUNKS.filter((c) => state.blueprintDone[c.id]).length;
    const interviewCount = INTERVIEW_QUESTIONS.filter(
      (q) => state.interviewDone[q.id]
    ).length;

    const totalTasks = ALL_CHUNKS.length + ALL_SKILLS.length + ALL_CHUNKS.length;
    const totalDone = handbookCount + skillsCount + blueprintCount;
    const overallPct = Math.round((totalDone / totalTasks) * 100);

    const chunkMins = Object.values(state.chunkTimings).reduce(
      (acc, t) => acc + (t.actualMinutes || 0),
      0
    );
    const journalMins = state.logs.reduce(
      (acc, l) => acc + (Number(l.durationMins) || 0),
      0
    );
    const totalMinutesLogged = Math.max(chunkMins, journalMins);

    const xp =
      handbookCount * 50 +
      skillsCount * 25 +
      blueprintCount * 60 +
      interviewCount * 30;

    let currentRank = RANKS[0];
    let nextRank = RANKS[1];
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].minXp) {
        currentRank = RANKS[i];
        nextRank = RANKS[i + 1] ?? {
          minXp: RANKS[i].minXp + 500,
          level: RANKS[i].level + 1,
          title: RANKS[i].title,
        };
      }
    }

    const span = Math.max(1, nextRank.minXp - currentRank.minXp);
    const levelProgressPct = Math.min(
      100,
      Math.round(((xp - currentRank.minXp) / span) * 100)
    );

    const nextChunk =
      ALL_CHUNKS.find((c) => !state.handbookDone[c.id]) ??
      ALL_CHUNKS[ALL_CHUNKS.length - 1];

    return {
      handbookCount,
      handbookPct: Math.round((handbookCount / ALL_CHUNKS.length) * 100),
      skillsCount,
      skillsPct: Math.round((skillsCount / ALL_SKILLS.length) * 100),
      blueprintCount,
      blueprintPct: Math.round((blueprintCount / ALL_CHUNKS.length) * 100),
      interviewCount,
      overallPct,
      totalDone,
      totalTasks,
      totalMinutesLogged,
      xp,
      level: currentRank.level,
      rankTitle: currentRank.title,
      nextLevelXp: nextRank.minXp,
      levelProgressPct,
      nextChunk,
    };
  }, [state]);

  if (authStatus === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm font-mono text-zinc-500 dark:text-zinc-400">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          Checking private vault session...
        </div>
      </div>
    );
  }

  if (authStatus === "locked") {
    return <LockScreen onUnlocked={loadStateFromServer} />;
  }

  return (
    <TrackerContext.Provider
      value={{
        state,
        stats,
        syncStatus,
        storageMode,
        isProtected,
        mounted,
        toast,
        showToast,
        toggleTheme,
        logout,
        toggleHandbookDone,
        updateHandbookNote,
        updateChunkTiming,
        toggleSkillDone,
        toggleBlueprintDone,
        toggleInterviewDone,
        addLog,
        deleteLog,
        updateMetrics,
        addLink,
        deleteLink,
        exportJsonBackup,
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-emerald-500/35 bg-[#13151a] text-zinc-100 px-4 py-2.5 text-xs sm:text-sm font-medium shadow-xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          {toast}
        </div>
      )}
    </TrackerContext.Provider>
  );
}

export function useTracker() {
  const ctx = useContext(TrackerContext);
  if (!ctx) throw new Error("useTracker must be used inside TrackerProvider");
  return ctx;
}
