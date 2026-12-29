"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Copy,
  Cpu,
  Sparkles,
  StickyNote,
  Terminal,
} from "lucide-react";
import { PROJECT_PHASES } from "@/data/handbook";
import type { ProjectChunk } from "@/types/tracker";

interface HandbookSectionProps {
  doneMap: Record<string, boolean>;
  notesMap: Record<string, string>;
  searchQuery: string;
  statusFilter: "all" | "remaining" | "done";
  onToggleDone: (chunkId: string) => void;
  onUpdateNote: (chunkId: string, note: string) => void;
  onJumpToBlueprint: (chunkId: string) => void;
}

const ACCENT_STYLES: Record<string, string> = {
  sky: "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30",
  indigo: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/30",
  cyan: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
  emerald: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  amber: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  violet: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
  rose: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
};

const DIFFICULTY_STYLES: Record<ProjectChunk["difficulty"], string> = {
  Beginner: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  Intermediate: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
  Stretch: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25",
};

export function HandbookSection({
  doneMap,
  notesMap,
  searchQuery,
  statusFilter,
  onToggleDone,
  onUpdateNote,
  onJumpToBlueprint,
}: HandbookSectionProps) {
  const [openPhases, setOpenPhases] = useState<Record<string, boolean>>({
    "phase-0": true,
    "phase-1": true,
  });
  const [openChunks, setOpenChunks] = useState<Record<string, boolean>>({
    "p0-1": true,
  });
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const togglePhase = (phaseId: string) => {
    setOpenPhases((prev) => ({ ...prev, [phaseId]: !prev[phaseId] }));
  };

  const toggleChunk = (chunkId: string) => {
    setOpenChunks((prev) => ({ ...prev, [chunkId]: !prev[chunkId] }));
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCmd(id);
      setTimeout(() => setCopiedCmd(null), 1600);
    } catch {
      // Ignore clipboard permission failure
    }
  };

  const q = searchQuery.trim().toLowerCase();

  return (
    <div className="space-y-6">
      {/* Section Intro Banner */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Section 01 · Complete Beginner Handbook
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Step-by-Step Build Guide (Chunk by Chunk)
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-3xl">
              Zero prior dev or ML experience assumed. Follow one small chunk (30–60 min) at a time—each card explains{" "}
              <span className="font-medium text-zinc-900 dark:text-zinc-200">what you&apos;re building</span>,{" "}
              <span className="font-medium text-zinc-900 dark:text-zinc-200">C++ analogies</span>,{" "}
              <span className="font-medium text-zinc-900 dark:text-zinc-200">exact skills needed</span>, and lets you save personal notes straight to your Vercel backend.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const all: Record<string, boolean> = {};
                PROJECT_PHASES.forEach((p) => {
                  all[p.id] = true;
                });
                setOpenPhases(all);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Expand All Phases
            </button>
            <button
              type="button"
              onClick={() => setOpenPhases({})}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>
      </div>

      {/* Phase List */}
      <div className="space-y-4">
        {PROJECT_PHASES.map((phase) => {
          const filteredChunks = phase.chunks.filter((chunk) => {
            const isDone = Boolean(doneMap[chunk.id]);
            if (statusFilter === "done" && !isDone) return false;
            if (statusFilter === "remaining" && isDone) return false;
            if (!q) return true;
            const hay = [
              chunk.title,
              chunk.whatIsImplemented,
              chunk.beginnerExplanation,
              chunk.skillsToLearn.join(" "),
              phase.title,
            ]
              .join(" ")
              .toLowerCase();
            return hay.includes(q);
          });

          if (filteredChunks.length === 0) return null;

          const phaseCompleted = phase.chunks.filter((c) => doneMap[c.id]).length;
          const phasePct = Math.round((phaseCompleted / phase.chunks.length) * 100);
          const isPhaseOpen = q.length > 0 ? true : Boolean(openPhases[phase.id]);

          return (
            <section
              key={phase.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 overflow-hidden shadow-xs"
            >
              {/* Phase Header */}
              <button
                type="button"
                onClick={() => togglePhase(phase.id)}
                className="w-full text-left p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-zinc-400">
                    {isPhaseOpen ? (
                      <ChevronDown className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md border ${
                          ACCENT_STYLES[phase.accentColor] ?? ACCENT_STYLES.indigo
                        }`}
                      >
                        PHASE {phase.number}
                      </span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                        {phase.weekTarget}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold tracking-tight">
                      {phase.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                      {phase.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
                  <div className="text-right">
                    <div className="text-xs font-semibold font-mono">
                      {phaseCompleted}/{phase.chunks.length} chunks
                    </div>
                    <div className="w-28 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                        style={{ width: `${phasePct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </button>

              {/* Phase Chunks */}
              {isPhaseOpen && (
                <div className="border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
                  <div className="px-5 py-3 bg-zinc-50/70 dark:bg-zinc-950/40 text-xs text-zinc-600 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      Phase Goal:{" "}
                    </span>
                    {phase.goal}
                  </div>

                  {filteredChunks.map((chunk) => {
                    const isDone = Boolean(doneMap[chunk.id]);
                    const isExpanded = Boolean(openChunks[chunk.id]);
                    const noteValue = notesMap[chunk.id] ?? "";

                    return (
                      <div
                        key={chunk.id}
                        id={`handbook-${chunk.id}`}
                        className={`transition-colors ${
                          isDone ? "bg-emerald-500/[0.03] dark:bg-emerald-500/[0.04]" : ""
                        }`}
                      >
                        {/* Chunk Row Header */}
                        <div className="p-4 sm:px-5 flex items-start gap-3">
                          <button
                            type="button"
                            onClick={() => onToggleDone(chunk.id)}
                            aria-label={`Mark ${chunk.title} as ${isDone ? "incomplete" : "complete"}`}
                            className="mt-0.5 shrink-0 text-zinc-400 hover:text-emerald-500 transition-colors cursor-pointer"
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                            ) : (
                              <Circle className="w-6 h-6" />
                            )}
                          </button>

                          <div className="flex-1 min-w-0">
                            <button
                              type="button"
                              onClick={() => toggleChunk(chunk.id)}
                              className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer group"
                            >
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-mono text-zinc-400">
                                  #{String(chunk.order).padStart(2, "0")}
                                </span>
                                <span
                                  className={`font-semibold text-sm sm:text-base group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors ${
                                    isDone
                                      ? "line-through text-zinc-500 dark:text-zinc-400"
                                      : ""
                                  }`}
                                >
                                  {chunk.title}
                                </span>
                                {noteValue.trim().length > 0 && (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                                    <StickyNote className="w-2.5 h-2.5" />
                                    Note
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <span
                                  className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${
                                    DIFFICULTY_STYLES[chunk.difficulty]
                                  }`}
                                >
                                  {chunk.difficulty}
                                </span>
                                <span className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                                  <Clock className="w-3.5 h-3.5" />
                                  {chunk.estMinutes}m
                                </span>
                                <span className="text-zinc-400 ml-1">
                                  {isExpanded ? (
                                    <ChevronDown className="w-4 h-4" />
                                  ) : (
                                    <ChevronRight className="w-4 h-4" />
                                  )}
                                </span>
                              </div>
                            </button>

                            {!isExpanded && (
                              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-1">
                                {chunk.whatIsImplemented}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Expanded Beginner Handbook Body */}
                        {isExpanded && (
                          <div className="px-4 pb-5 sm:pl-14 sm:pr-6 space-y-4">
                            {/* What is implemented + Plain-English explanation */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-3.5">
                                <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
                                  What Is Implemented Here
                                </div>
                                <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                                  {chunk.whatIsImplemented}
                                </p>
                              </div>

                              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-3.5">
                                <div className="text-[11px] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 mb-1">
                                  Beginner Explanation (Plain English)
                                </div>
                                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                                  {chunk.beginnerExplanation}
                                </p>
                              </div>
                            </div>

                            {/* C++ Analogy if present */}
                            {chunk.cppAnalogy && (
                              <div className="rounded-xl border border-indigo-500/25 bg-indigo-500/[0.06] p-3.5 flex items-start gap-2.5">
                                <Cpu className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                                <div className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
                                  <span className="font-semibold text-indigo-600 dark:text-indigo-300">
                                    C++ Mental Bridge:{" "}
                                  </span>
                                  {chunk.cppAnalogy}
                                </div>
                              </div>
                            )}

                            {/* Skills Required for this Chunk */}
                            <div>
                              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                                Skills You Need to Learn for This Chunk
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {chunk.skillsToLearn.map((skill) => (
                                  <span
                                    key={skill}
                                    className="text-xs font-medium px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Step-by-step Mini Instructions */}
                            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2.5">
                                Step-by-Step Mini Guide
                              </div>
                              <ol className="space-y-2">
                                {chunk.miniSteps.map((step, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                                  >
                                    <span className="w-5 h-5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                      {idx + 1}
                                    </span>
                                    <span className="leading-relaxed">{step}</span>
                                  </li>
                                ))}
                              </ol>
                            </div>

                            {/* Verify Command + Common Pitfall */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 p-3.5">
                                <div className="flex items-center justify-between mb-1.5">
                                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                                    <Terminal className="w-3.5 h-3.5" />
                                    Verify It Works
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleCopy(chunk.id, chunk.verifyCommand)}
                                    className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                                  >
                                    {copiedCmd === chunk.id ? (
                                      <>
                                        <Check className="w-3 h-3 text-emerald-400" />
                                        Copied
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3" />
                                        Copy
                                      </>
                                    )}
                                  </button>
                                </div>
                                <code className="block text-xs font-mono text-emerald-300 break-all">
                                  {chunk.verifyCommand}
                                </code>
                              </div>

                              <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-3.5 flex items-start gap-2.5">
                                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                <div className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                                  <span className="font-semibold text-amber-700 dark:text-amber-300 block mb-0.5">
                                    Common Beginner Pitfall
                                  </span>
                                  {chunk.commonPitfall}
                                </div>
                              </div>
                            </div>

                            {/* Personal Build Notes + Jump to Prompt Blueprint */}
                            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/40 p-3.5 space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <label
                                  htmlFor={`note-${chunk.id}`}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                                >
                                  <StickyNote className="w-3.5 h-3.5 text-indigo-500" />
                                  Your Chunk Notes &amp; Bugs Hit (Auto-saved to Vercel)
                                </label>
                                <button
                                  type="button"
                                  onClick={() => onJumpToBlueprint(chunk.id)}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                                >
                                  Open Technical Prompt Blueprint →
                                </button>
                              </div>
                              <textarea
                                id={`note-${chunk.id}`}
                                rows={2}
                                value={noteValue}
                                onChange={(e) => onUpdateNote(chunk.id, e.target.value)}
                                placeholder="Write what you learned, any error you fixed, or commit hash for this chunk..."
                                className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
