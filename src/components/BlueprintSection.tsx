"use client";

import React, { useEffect, useState } from "react";
import {
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Copy,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { PROJECT_PHASES } from "@/data/handbook";
import type { ChunkTiming, ProjectChunk } from "@/types/tracker";

interface BlueprintSectionProps {
  doneMap: Record<string, boolean>;
  timingsMap: Record<string, ChunkTiming>;
  searchQuery: string;
  statusFilter: "all" | "remaining" | "done";
  highlightedChunkId: string | null;
  onToggleDone: (chunkId: string) => void;
}

const AGENT_MODE_BADGE: Record<ProjectChunk["recommendedAgentMode"], string> = {
  "Solo Agent": "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
  "Builder + Reviewer": "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  "Swarm / Parallel": "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
};

export function BlueprintSection({
  doneMap,
  timingsMap,
  searchQuery,
  statusFilter,
  highlightedChunkId,
  onToggleDone,
}: BlueprintSectionProps) {
  const [openPhases, setOpenPhases] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    PROJECT_PHASES.forEach((p) => {
      init[p.id] = true;
    });
    return init;
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!highlightedChunkId) return;
    const ownerPhase = PROJECT_PHASES.find((p) =>
      p.chunks.some((c) => c.id === highlightedChunkId)
    );
    if (ownerPhase) {
      setOpenPhases((prev) => ({ ...prev, [ownerPhase.id]: true }));
    }
    const timer = setTimeout(() => {
      const el = document.getElementById(`blueprint-${highlightedChunkId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [highlightedChunkId]);

  const copyPrompt = async (chunkId: string, prompt: string) => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedId(chunkId);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const q = searchQuery.trim().toLowerCase();

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="rounded-2xl border border-[#dfd9ce] dark:border-[#23262f] bg-white dark:bg-[#13151a] p-5 sm:p-6">
        <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-1">
          <Terminal className="w-3.5 h-3.5" />
          Section 03 · Production Specs, Buzzwords &amp; AI Prompt Blueprint
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          Copy-Paste Master Prompts &amp; Senior-Grade Specs
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 max-w-3xl leading-relaxed">
          Same 24 chunks as Section 01—stripped of beginner prose and packed with exact{" "}
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            architecture specs, industry buzzwords, acceptance criteria, and copy-ready Master Prompts
          </span>{" "}
          to steer your AI coding agent to recruiter-grade quality.
        </p>
      </div>

      {/* Phase Cards */}
      <div className="space-y-4">
        {PROJECT_PHASES.map((phase) => {
          const filteredChunks = phase.chunks.filter((chunk) => {
            const isDone = Boolean(doneMap[chunk.id]);
            if (statusFilter === "done" && !isDone) return false;
            if (statusFilter === "remaining" && isDone) return false;
            if (!q) return true;
            const hay = [
              chunk.title,
              chunk.architectureSpec,
              chunk.buzzwords.join(" "),
              chunk.masterPrompt,
              chunk.recommendedAgentMode,
              phase.title,
            ]
              .join(" ")
              .toLowerCase();
            return hay.includes(q);
          });

          if (filteredChunks.length === 0) return null;

          const doneCount = phase.chunks.filter((c) => doneMap[c.id]).length;
          const isOpen = q.length > 0 ? true : Boolean(openPhases[phase.id]);

          return (
            <section
              key={phase.id}
              className="rounded-2xl border border-[#dfd9ce] dark:border-[#23262f] bg-white dark:bg-[#13151a] overflow-hidden"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenPhases((prev) => ({ ...prev, [phase.id]: !prev[phase.id] }))
                }
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3 hover:bg-[#faf8f4] dark:hover:bg-[#181b22] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="text-zinc-400">
                    {isOpen ? (
                      <ChevronDown className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </span>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-sky-600 dark:text-sky-400">
                      PHASE {phase.number} SPEC
                    </span>
                    <h2 className="font-display text-base sm:text-lg font-bold tracking-tight">
                      {phase.title}
                    </h2>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-[#f2efe8] dark:bg-[#1c1f27]">
                  {doneCount}/{phase.chunks.length} shipped
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[#e7e2d8] dark:border-[#22252f] divide-y divide-[#ece7dd] dark:divide-[#1f222b]">
                  {filteredChunks.map((chunk) => {
                    const isDone = Boolean(doneMap[chunk.id]);
                    const isHighlighted = highlightedChunkId === chunk.id;
                    const timing = timingsMap[chunk.id];

                    return (
                      <div
                        key={chunk.id}
                        id={`blueprint-${chunk.id}`}
                        className={`p-4 sm:p-5 space-y-3.5 transition-colors ${
                          isHighlighted
                            ? "ring-2 ring-inset ring-amber-500/70 bg-amber-500/[0.05]"
                            : isDone
                            ? "bg-emerald-500/[0.03] dark:bg-emerald-500/[0.04]"
                            : ""
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <button
                            type="button"
                            onClick={() => onToggleDone(chunk.id)}
                            aria-label={`Mark blueprint ${chunk.title} as ${isDone ? "incomplete" : "complete"}`}
                            className="mt-0.5 shrink-0 text-zinc-400 hover:text-emerald-500 transition-colors cursor-pointer"
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                            ) : (
                              <Circle className="w-6 h-6" />
                            )}
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-mono text-zinc-400">
                                  #{String(chunk.order).padStart(2, "0")}
                                </span>
                                <h3
                                  className={`font-display text-sm sm:text-base font-bold ${
                                    isDone
                                      ? "line-through text-zinc-500 dark:text-zinc-400"
                                      : ""
                                  }`}
                                >
                                  {chunk.title}
                                </h3>
                                {timing && (timing.startDate || timing.actualMinutes > 0) && (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300">
                                    <Calendar className="w-2.5 h-2.5" />
                                    {timing.startDate || "—"}
                                    {timing.endDate ? ` → ${timing.endDate}` : ""}
                                    {timing.actualMinutes > 0
                                      ? ` · ${timing.actualMinutes}m`
                                      : ""}
                                  </span>
                                )}
                              </div>
                              <span
                                className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                  AGENT_MODE_BADGE[chunk.recommendedAgentMode]
                                }`}
                              >
                                <Bot className="w-3 h-3" />
                                {chunk.recommendedAgentMode}
                              </span>
                            </div>

                            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-1.5 font-medium">
                              {chunk.architectureSpec}
                            </p>

                            <div className="flex flex-wrap gap-1.5 mt-2.5">
                              {chunk.buzzwords.map((bz) => (
                                <span
                                  key={bz}
                                  className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f2efe8] dark:bg-[#1b1e26] text-sky-700 dark:text-sky-300 border border-[#e0dad0] dark:border-[#2a2e39]"
                                >
                                  {bz}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="sm:pl-9">
                          <div className="rounded-xl border border-[#e3ddd2] dark:border-[#242731] bg-[#faf8f4] dark:bg-[#0e1015] p-3.5">
                            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              Production Acceptance Criteria
                            </div>
                            <ul className="space-y-1.5">
                              {chunk.acceptanceCriteria.map((ac, i) => (
                                <li
                                  key={i}
                                  className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 flex items-start gap-2"
                                >
                                  <span className="text-emerald-500 font-bold mt-0.5">•</span>
                                  <span>{ac}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="sm:pl-9">
                          <div className="rounded-xl border border-zinc-800 bg-[#0d0f13] text-zinc-100 overflow-hidden">
                            <div className="px-3.5 py-2 border-b border-zinc-800/90 bg-[#14171e] flex items-center justify-between gap-2">
                              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                                Master Prompt · Paste Into Antigravity
                              </span>
                              <button
                                type="button"
                                onClick={() => copyPrompt(chunk.id, chunk.masterPrompt)}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-[#0b0c0f] transition-colors cursor-pointer"
                              >
                                {copiedId === chunk.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    Copied Prompt!
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    Copy Prompt
                                  </>
                                )}
                              </button>
                            </div>
                            <pre className="p-3.5 text-xs sm:text-sm font-mono text-zinc-200 whitespace-pre-wrap leading-relaxed">
                              {chunk.masterPrompt}
                            </pre>
                          </div>
                        </div>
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
