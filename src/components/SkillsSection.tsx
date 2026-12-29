"use client";

import React, { useState } from "react";
import {
  BarChart3,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Lightbulb,
  Server,
  ShieldCheck,
} from "lucide-react";
import { ALL_SKILLS, SKILL_PILLARS } from "@/data/skills";
import type { SkillItem } from "@/types/tracker";

interface SkillsSectionProps {
  doneMap: Record<string, boolean>;
  searchQuery: string;
  statusFilter: "all" | "remaining" | "done";
  onToggleSkill: (skillId: string) => void;
}

const LEVEL_COLORS: Record<SkillItem["level"], string> = {
  "Core Foundation": "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25",
  "Backend & Systems": "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25",
  "Data & ML": "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  "Production & Cloud": "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25",
};

function PillarIcon({ name }: { name: string }) {
  const cls = "w-4 h-4 text-amber-600 dark:text-amber-400";
  switch (name) {
    case "Code2":
      return <Code2 className={cls} />;
    case "GitBranch":
      return <GitBranch className={cls} />;
    case "Server":
      return <Server className={cls} />;
    case "Layers":
      return <Layers className={cls} />;
    case "Brain":
      return <Brain className={cls} />;
    case "Database":
      return <Database className={cls} />;
    case "BarChart3":
      return <BarChart3 className={cls} />;
    case "Cloud":
      return <Cloud className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export function SkillsSection({
  doneMap,
  searchQuery,
  statusFilter,
  onToggleSkill,
}: SkillsSectionProps) {
  const [levelFilter, setLevelFilter] = useState<string>("ALL");
  const [openPillars, setOpenPillars] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    SKILL_PILLARS.forEach((p) => {
      init[p.id] = true;
    });
    return init;
  });

  const totalDone = ALL_SKILLS.filter((s) => doneMap[s.id]).length;
  const totalPct = Math.round((totalDone / ALL_SKILLS.length) * 100);
  const q = searchQuery.trim().toLowerCase();

  const levels = [
    "ALL",
    "Core Foundation",
    "Backend & Systems",
    "Data & ML",
    "Production & Cloud",
  ];

  return (
    <div className="space-y-6">
      {/* Intro & Anti-Tutorial-Hell Banner */}
      <div className="rounded-2xl border border-[#dfd9ce] dark:border-[#23262f] bg-white dark:bg-[#13151a] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
              <Brain className="w-3.5 h-3.5" />
              Section 02 · Just-In-Time Skills Roadmap
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Every Micro-Skill Required (Zero Tutorial Hell)
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-3xl">
              Learn each micro-skill <span className="font-medium text-zinc-900 dark:text-zinc-200">only when you reach its Phase</span>.
              Every item includes an explicit <span className="font-medium text-emerald-600 dark:text-emerald-400">20/80 Stop Rule</span>{" "}
              so you never get stuck watching 40-hour courses before writing code.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 px-4 py-3 shrink-0 min-w-[170px]">
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Skills Mastered</div>
            <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
              {totalDone} <span className="text-sm text-zinc-400">/ {ALL_SKILLS.length}</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden mt-1.5">
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${totalPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Level Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {levels.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  levelFilter === lvl
                    ? "bg-[#16161a] dark:bg-emerald-500 text-white dark:text-[#0b0c0f] border-transparent"
                    : "border-[#dcd6ca] dark:border-[#282c36] text-zinc-600 dark:text-zinc-300 hover:border-emerald-500/50"
              }`}
            >
              {lvl === "ALL" ? "All Tracks" : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Pillars */}
      <div className="space-y-4">
        {SKILL_PILLARS.map((pillar) => {
          const filtered = pillar.skills.filter((sk) => {
            const isDone = Boolean(doneMap[sk.id]);
            if (statusFilter === "done" && !isDone) return false;
            if (statusFilter === "remaining" && isDone) return false;
            if (levelFilter !== "ALL" && sk.level !== levelFilter) return false;
            if (!q) return true;
            const hay = [
              sk.name,
              sk.whyItMatters,
              sk.stopRule,
              sk.usedInPhase,
              pillar.title,
            ]
              .join(" ")
              .toLowerCase();
            return hay.includes(q);
          });

          if (filtered.length === 0) return null;

          const doneCount = pillar.skills.filter((s) => doneMap[s.id]).length;
          const pct = Math.round((doneCount / pillar.skills.length) * 100);
          const isOpen = q.length > 0 ? true : Boolean(openPillars[pillar.id]);

          return (
            <section
              key={pillar.id}
              className="rounded-2xl border border-[#dfd9ce] dark:border-[#23262f] bg-white dark:bg-[#13151a] overflow-hidden"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenPillars((prev) => ({ ...prev, [pillar.id]: !prev[pillar.id] }))
                }
                className="w-full text-left p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-zinc-400">
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <PillarIcon name={pillar.iconName} />
                      <h3 className="text-base font-bold tracking-tight">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {pillar.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-7 sm:pl-0 shrink-0">
                  <div className="text-right">
                    <div className="text-xs font-mono font-semibold">
                      {doneCount}/{pillar.skills.length}
                    </div>
                    <div className="w-24 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
                  {filtered.map((skill) => {
                    const isDone = Boolean(doneMap[skill.id]);
                    return (
                      <div
                        key={skill.id}
                        className={`p-4 sm:px-5 flex items-start gap-3 transition-colors ${
                          isDone ? "bg-emerald-500/[0.03] dark:bg-emerald-500/[0.04]" : ""
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onToggleSkill(skill.id)}
                          aria-label={`Mark skill ${skill.name} as ${isDone ? "incomplete" : "complete"}`}
                          className="mt-0.5 shrink-0 text-zinc-400 hover:text-emerald-500 transition-colors cursor-pointer"
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          ) : (
                            <Circle className="w-5 h-5" />
                          )}
                        </button>

                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`text-sm sm:text-base font-semibold ${
                                isDone ? "line-through text-zinc-500 dark:text-zinc-400" : ""
                              }`}
                            >
                              {skill.name}
                            </span>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                                {skill.usedInPhase}
                              </span>
                              <span
                                className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${
                                  LEVEL_COLORS[skill.level]
                                }`}
                              >
                                {skill.level}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500 dark:text-zinc-400 ml-1">
                                <Clock className="w-3 h-3" />
                                {skill.estTime}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            {skill.whyItMatters}
                          </p>

                          <div className="flex flex-col sm:flex-row gap-2">
                            <div className="flex-1 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-2 flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <div>
                                <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                                  20/80 Stop Rule:{" "}
                                </span>
                                {skill.stopRule}
                              </div>
                            </div>

                            {skill.cppBridge && (
                              <div className="sm:max-w-xs rounded-lg border border-indigo-500/20 bg-indigo-500/[0.06] px-3 py-2 flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                                <Lightbulb className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                                <div>
                                  <span className="font-semibold text-indigo-600 dark:text-indigo-300">
                                    C++ Bridge:{" "}
                                  </span>
                                  {skill.cppBridge}
                                </div>
                              </div>
                            )}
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
