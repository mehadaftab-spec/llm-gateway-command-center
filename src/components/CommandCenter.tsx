"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Cloud,
  CloudOff,
  Download,
  FileText,
  Layers,
  Moon,
  RefreshCw,
  Rocket,
  Search,
  Sparkles,
  Sun,
  Terminal,
} from "lucide-react";
import { ALL_CHUNKS } from "@/data/handbook";
import { ALL_SKILLS } from "@/data/skills";
import { INTERVIEW_QUESTIONS } from "@/data/toolkit";
import type {
  BenchmarkMetrics,
  BuildLogEntry,
  ResourceLink,
  ThemeMode,
  TrackerState,
} from "@/types/tracker";
import { BlueprintSection } from "./BlueprintSection";
import { HandbookSection } from "./HandbookSection";
import { SkillsSection } from "./SkillsSection";
import { ToolkitSection } from "./ToolkitSection";

type MainTab = "handbook" | "skills" | "blueprint" | "toolkit";
type SyncStatus = "loading" | "synced" | "saving" | "local-only" | "error";

const LOCAL_STORAGE_KEY = "llm-gateway-command-center-state-v1";
const THEME_STORAGE_KEY = "llm-gateway-theme";

function makeFallbackState(): TrackerState {
  return {
    version: 1,
    theme: "dark",
    handbookDone: {},
    handbookNotes: {},
    skillsDone: {},
    blueprintDone: {},
    interviewDone: {},
    logs: [
      {
        id: "welcome-log-1",
        date: "2026-12-29",
        category: "Project Build",
        phaseRef: "Phase 00",
        durationMins: 15,
        title: "Launched Smart LLM Gateway Command Center",
        notes:
          "Locked in Project #1 (Smart LLM Cost, Semantic Cache & Routing Gateway). Ready to start Chunk 0.1!",
        blockers: "",
        createdAt: "2026-12-29T00:00:00.000Z",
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

export function CommandCenter() {
  const [state, setState] = useState<TrackerState>(() => makeFallbackState());
  const [activeTab, setActiveTab] = useState<MainTab>("handbook");
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("loading");
  const [storageMode, setStorageMode] = useState<string>("checking");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "remaining" | "done">("all");
  const [highlightedChunkId, setHighlightedChunkId] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [mounted, setMounted] = useState(false);

  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHydratedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Initial load from Vercel Blob API (with localStorage mirror fallback)
  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      let localState: TrackerState | null = null;
      try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (raw) {
          localState = JSON.parse(raw) as TrackerState;
        }
      } catch {
        localState = null;
      }

      try {
        const res = await fetch("/api/state", { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as {
          ok: boolean;
          storageMode: string;
          state: TrackerState;
        };

        if (cancelled) return;

        setStorageMode(data.storageMode);
        if (data.storageMode === "vercel-blob") {
          setState(data.state);
          applyThemeToDom(data.state.theme);
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data.state));
          } catch {
            // ignore
          }
          setSyncStatus("synced");
        } else {
          const chosen = localState ?? data.state;
          setState(chosen);
          applyThemeToDom(chosen.theme);
          setSyncStatus("local-only");
        }
      } catch {
        if (cancelled) return;
        if (localState) {
          setState(localState);
          applyThemeToDom(localState.theme);
        }
        setSyncStatus("error");
      } finally {
        if (!cancelled) {
          isHydratedRef.current = true;
        }
      }
    }

    hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  // Debounced persist to Vercel Blob + instant localStorage mirror
  const persistState = useCallback((nextState: TrackerState) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // ignore
    }

    if (!isHydratedRef.current) return;

    setSyncStatus("saving");
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = setTimeout(async () => {
      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(nextState),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { ok: boolean; storageMode: string };
        setStorageMode(data.storageMode);
        setSyncStatus(data.storageMode === "vercel-blob" ? "synced" : "local-only");
      } catch {
        setSyncStatus("error");
      }
    }, 550);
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

  const toggleTheme = () => {
    mutateState((prev) => {
      const nextTheme: ThemeMode = prev.theme === "dark" ? "light" : "dark";
      applyThemeToDom(nextTheme);
      return { ...prev, theme: nextTheme };
    });
  };

  // Progress calculations
  const stats = useMemo(() => {
    const handbookCount = ALL_CHUNKS.filter((c) => state.handbookDone[c.id]).length;
    const skillsCount = ALL_SKILLS.filter((s) => state.skillsDone[s.id]).length;
    const blueprintCount = ALL_CHUNKS.filter((c) => state.blueprintDone[c.id]).length;
    const interviewCount = INTERVIEW_QUESTIONS.filter((q) => state.interviewDone[q.id]).length;

    const totalTasks = ALL_CHUNKS.length + ALL_SKILLS.length + ALL_CHUNKS.length;
    const totalDone = handbookCount + skillsCount + blueprintCount;
    const overallPct = Math.round((totalDone / totalTasks) * 100);

    const nextChunk = ALL_CHUNKS.find((c) => !state.handbookDone[c.id]) ?? ALL_CHUNKS[ALL_CHUNKS.length - 1];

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
      nextChunk,
    };
  }, [state]);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `llm-gateway-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyMarkdownReport = async () => {
    const md = [
      `# Smart LLM Gateway — Build Progress (${new Date().toISOString().slice(0, 10)})`,
      `- Overall Progress: **${stats.overallPct}%** (${stats.totalDone}/${stats.totalTasks} checkmarks)`,
      `- Beginner Handbook: **${stats.handbookCount}/${ALL_CHUNKS.length}** (${stats.handbookPct}%)`,
      `- Skills Mastered: **${stats.skillsCount}/${ALL_SKILLS.length}** (${stats.skillsPct}%)`,
      `- Technical Specs Shipped: **${stats.blueprintCount}/${ALL_CHUNKS.length}** (${stats.blueprintPct}%)`,
      `- Interview Qs Ready: **${stats.interviewCount}/${INTERVIEW_QUESTIONS.length}**`,
      `- Next Up: **#${String(stats.nextChunk.order).padStart(2, "0")} ${stats.nextChunk.title}**`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(md);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleJumpToBlueprint = (chunkId: string) => {
    setHighlightedChunkId(chunkId);
    setActiveTab("blueprint");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Top Command Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 dark:border-zinc-800/90 bg-white/85 dark:bg-[#09090b]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold tracking-tight">
                  Smart LLM Gateway · Command Center
                </h1>
                <span className="hidden sm:inline-block text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/25">
                  PROJECT #1
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400">
                Zero Dev/ML → Production Semantic Cache &amp; ML Router Resume Project
              </p>
            </div>
          </div>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            {/* Sync Status Pill */}
            <div
              title={`Storage mode: ${storageMode}`}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                syncStatus === "synced"
                  ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25"
                  : syncStatus === "saving" || syncStatus === "loading"
                  ? "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25"
                  : syncStatus === "local-only"
                  ? "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25"
                  : "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25"
              }`}
            >
              {syncStatus === "synced" && <Cloud className="w-3.5 h-3.5" />}
              {(syncStatus === "saving" || syncStatus === "loading") && (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              )}
              {(syncStatus === "local-only" || syncStatus === "error") && (
                <CloudOff className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {syncStatus === "synced"
                  ? "Vercel Cloud Synced"
                  : syncStatus === "saving"
                  ? "Saving..."
                  : syncStatus === "loading"
                  ? "Loading..."
                  : syncStatus === "local-only"
                  ? "Local Mode"
                  : "Offline Cache"}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyMarkdownReport}
              title="Copy Markdown Progress Report"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              {copiedSummary ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  Copied!
                </>
              ) : (
                <>
                  <FileText className="w-3.5 h-3.5" />
                  Report
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              title="Download JSON Backup"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Backup</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark or light mode"
              className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              {state.theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Top Progress KPI Strip + Next Up Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Overall + 3 Checkmark Section Gauges */}
          <div className="lg:col-span-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-500" />
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Overall Project Completion
                </span>
              </div>
              <span className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">
                {stats.overallPct}% ({stats.totalDone}/{stats.totalTasks} ticks)
              </span>
            </div>

            <div className="w-full h-2.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${stats.overallPct}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800/80 p-3">
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  01 · Handbook
                </div>
                <div className="text-lg font-bold font-mono mt-0.5">
                  {stats.handbookCount}/{ALL_CHUNKS.length}
                </div>
                <div className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
                  {stats.handbookPct}% done
                </div>
              </div>

              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800/80 p-3">
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  02 · Skills
                </div>
                <div className="text-lg font-bold font-mono mt-0.5">
                  {stats.skillsCount}/{ALL_SKILLS.length}
                </div>
                <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  {stats.skillsPct}% mastered
                </div>
              </div>

              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800/80 p-3">
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  03 · Blueprints
                </div>
                <div className="text-lg font-bold font-mono mt-0.5">
                  {stats.blueprintCount}/{ALL_CHUNKS.length}
                </div>
                <div className="text-[11px] font-mono text-violet-600 dark:text-violet-400">
                  {stats.blueprintPct}% shipped
                </div>
              </div>
            </div>
          </div>

          {/* Next Action Focus Card */}
          <div className="lg:col-span-4 rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-transparent p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                Your Next Bite-Sized Chunk
              </div>
              <h2 className="text-base font-bold mt-1 leading-snug">
                #{String(stats.nextChunk.order).padStart(2, "0")} · {stats.nextChunk.title}
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 line-clamp-2">
                {stats.nextChunk.whatIsImplemented}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("handbook");
                  setTimeout(() => {
                    document
                      .getElementById(`handbook-${stats.nextChunk.id}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }, 60);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Open in Handbook
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleJumpToBlueprint(stats.nextChunk.id)}
                className="px-3 py-2 rounded-xl border border-indigo-500/30 hover:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                Prompt
              </button>
            </div>
          </div>
        </div>

        {/* 4-Section Main Navigation + Search/Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <nav
            aria-label="Command Center Sections"
            className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
          >
            {(
              [
                {
                  id: "handbook",
                  num: "01",
                  label: "Beginner Handbook",
                  icon: BookOpen,
                  badge: `${stats.handbookCount}/${ALL_CHUNKS.length}`,
                },
                {
                  id: "skills",
                  num: "02",
                  label: "Skills Roadmap",
                  icon: Brain,
                  badge: `${stats.skillsCount}/${ALL_SKILLS.length}`,
                },
                {
                  id: "blueprint",
                  num: "03",
                  label: "Prompt Blueprint",
                  icon: Terminal,
                  badge: `${stats.blueprintCount}/${ALL_CHUNKS.length}`,
                },
                {
                  id: "toolkit",
                  num: "04",
                  label: "Playbook & Logs",
                  icon: Rocket,
                  badge: `${state.logs.length} logs`,
                },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                    isActive
                      ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-transparent shadow-sm"
                      : "bg-white dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="hidden xl:inline font-mono text-[11px] opacity-60">
                      {tab.num}
                    </span>
                    <span>{tab.label}</span>
                  </span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? "bg-white/20 dark:bg-zinc-900/15"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Search & Status Filter (shown on sections 1-3) */}
          {activeTab !== "toolkit" && (
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-56">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chunks, skills, buzzwords..."
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 pl-8 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                />
              </div>

              <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-0.5">
                {(["all", "remaining", "done"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setStatusFilter(f)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium capitalize transition-colors cursor-pointer ${
                      statusFilter === f
                        ? "bg-indigo-600 text-white"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Active Section Body */}
        {activeTab === "handbook" && (
          <HandbookSection
            doneMap={state.handbookDone}
            notesMap={state.handbookNotes}
            searchQuery={searchQuery}
            statusFilter={statusFilter}
            onToggleDone={(id) =>
              mutateState((prev) => ({
                ...prev,
                handbookDone: { ...prev.handbookDone, [id]: !prev.handbookDone[id] },
              }))
            }
            onUpdateNote={(id, note) =>
              mutateState((prev) => ({
                ...prev,
                handbookNotes: { ...prev.handbookNotes, [id]: note },
              }))
            }
            onJumpToBlueprint={handleJumpToBlueprint}
          />
        )}

        {activeTab === "skills" && (
          <SkillsSection
            doneMap={state.skillsDone}
            searchQuery={searchQuery}
            statusFilter={statusFilter}
            onToggleSkill={(id) =>
              mutateState((prev) => ({
                ...prev,
                skillsDone: { ...prev.skillsDone, [id]: !prev.skillsDone[id] },
              }))
            }
          />
        )}

        {activeTab === "blueprint" && (
          <BlueprintSection
            doneMap={state.blueprintDone}
            searchQuery={searchQuery}
            statusFilter={statusFilter}
            highlightedChunkId={highlightedChunkId}
            onToggleDone={(id) =>
              mutateState((prev) => ({
                ...prev,
                blueprintDone: {
                  ...prev.blueprintDone,
                  [id]: !prev.blueprintDone[id],
                },
              }))
            }
          />
        )}

        {activeTab === "toolkit" && (
          <ToolkitSection
            logs={state.logs}
            links={state.links}
            metrics={state.metrics}
            interviewDone={state.interviewDone}
            onAddLog={(entry) =>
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
              }))
            }
            onDeleteLog={(id) =>
              mutateState((prev) => ({
                ...prev,
                logs: prev.logs.filter((l) => l.id !== id),
              }))
            }
            onToggleInterview={(id) =>
              mutateState((prev) => ({
                ...prev,
                interviewDone: {
                  ...prev.interviewDone,
                  [id]: !prev.interviewDone[id],
                },
              }))
            }
            onUpdateMetrics={(next: BenchmarkMetrics) =>
              mutateState((prev) => ({ ...prev, metrics: next }))
            }
            onAddLink={(link: Omit<ResourceLink, "id">) =>
              mutateState((prev) => ({
                ...prev,
                links: [
                  ...prev.links,
                  { ...link, id: `link-${Date.now()}` },
                ],
              }))
            }
            onDeleteLink={(id) =>
              mutateState((prev) => ({
                ...prev,
                links: prev.links.filter((l) => l.id !== id),
              }))
            }
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800/80 py-4 px-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
        Smart LLM Gateway Command Center · Built for Mehad · Persistent Vercel Blob Backend
        {mounted && (
          <>
            {" · Last synced: "}
            <span className="font-mono">
              {new Date(state.updatedAt).toLocaleString()}
            </span>
          </>
        )}
      </footer>
    </div>
  );
}
