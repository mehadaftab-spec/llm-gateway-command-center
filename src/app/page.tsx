"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Clock,
  Flame,
  Rocket,
  Terminal,
  Trophy,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useTracker } from "@/components/TrackerProvider";
import { ALL_CHUNKS } from "@/data/handbook";
import { ALL_SKILLS } from "@/data/skills";
import { INTERVIEW_QUESTIONS } from "@/data/toolkit";

export default function HomePage() {
  const { state, stats } = useTracker();

  const portals = [
    {
      href: "/handbook",
      num: "01",
      title: "Beginner Build Handbook",
      tagline: "7 Phases · 24 Bite-Sized Chunks · Timestamps & Notes",
      description:
        "Zero prior dev or ML assumed. Follow one small 30–60 min chunk at a time with plain-English explanations, C++ analogies, start/end dates, live timer, and auto-saved notes.",
      icon: BookOpen,
      metric: `${stats.handbookCount} / ${ALL_CHUNKS.length} chunks`,
      pct: stats.handbookPct,
      accent: "amber",
    },
    {
      href: "/skills",
      num: "02",
      title: "Skills Learning Roadmap",
      tagline: "8 Pillars · 38 Micro-Skills · 20/80 Stop Rules",
      description:
        "Every exact skill required (Python, Git, FastAPI, Embeddings, FAISS, Colab ML, SQL, Docker) with clear stop rules so you never fall into tutorial hell.",
      icon: Brain,
      metric: `${stats.skillsCount} / ${ALL_SKILLS.length} mastered`,
      pct: stats.skillsPct,
      accent: "emerald",
    },
    {
      href: "/blueprint",
      num: "03",
      title: "Prompt Blueprint & Specs",
      tagline: "Production Buzzwords · Acceptance Criteria · Copyable Prompts",
      description:
        "Pure technical specs and battle-tested Master AI Prompts for every single chunk—copy in one click and steer your agent to recruiter-grade quality.",
      icon: Terminal,
      metric: `${stats.blueprintCount} / ${ALL_CHUNKS.length} shipped`,
      pct: stats.blueprintPct,
      accent: "sky",
    },
    {
      href: "/toolkit",
      num: "04",
      title: "Agent Playbook, Logs & Vault",
      tagline: "Swarm Workflow · Daily Journal · 14 Interview Qs · Resume Builder",
      description:
        "How to orchestrate agents & swarms smoothly, log daily build/DSA/backlog hours to Vercel, drill real interview questions, and generate XYZ resume bullets.",
      icon: Rocket,
      metric: `${state.logs.length} logs · ${stats.interviewCount}/${INTERVIEW_QUESTIONS.length} Qs`,
      pct: Math.round((stats.interviewCount / INTERVIEW_QUESTIONS.length) * 100),
      accent: "rose",
    },
  ] as const;

  const totalHours = (stats.totalMinutesLogged / 60).toFixed(1);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Editorial Hero Header */}
        <section className="rounded-2xl border border-[#dfd9ce] dark:border-[#23262f] bg-white dark:bg-[#13151a] p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                <Flame className="w-3.5 h-3.5" />
                Project #1 · Smart LLM Cost, Semantic Cache &amp; Routing Gateway
              </div>
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                Build it chunk by chunk.{" "}
                <span className="text-amber-600 dark:text-amber-400">
                  Own every line.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Pick a section below to enter a clean, focused workspace—zero clutter. Every tick, chunk timestamp, note, and study log syncs privately to your Vercel Blob vault.
              </p>
            </div>

            {/* Tactile Builder Rank Card */}
            <div className="rounded-xl border border-[#e3ddd2] dark:border-[#262a34] bg-[#faf8f4] dark:bg-[#0d0f13] p-4 min-w-[260px] space-y-2.5 shrink-0">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider">
                    Level {stats.level}
                  </span>
                </div>
                <span className="text-xs font-mono text-amber-600 dark:text-amber-400 font-semibold">
                  {stats.xp} / {stats.nextLevelXp} XP
                </span>
              </div>
              <div className="font-display text-base font-bold">
                {stats.rankTitle}
              </div>
              <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${stats.levelProgressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 pt-0.5">
                <span>Overall: {stats.overallPct}%</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {totalHours}h logged
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Next Up Action Strip */}
        <section className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.07] dark:bg-amber-500/[0.06] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Up Next · Recommended Focus
            </div>
            <h2 className="font-display text-base sm:text-lg font-bold">
              #{String(stats.nextChunk.order).padStart(2, "0")} ·{" "}
              {stats.nextChunk.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              {stats.nextChunk.whatIsImplemented}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/handbook?chunk=${stats.nextChunk.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#16161a] dark:bg-amber-500 hover:bg-zinc-800 dark:hover:bg-amber-400 text-white dark:text-[#0b0c0f] text-xs sm:text-sm font-semibold transition-colors"
            >
              Start Chunk
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/blueprint?chunk=${stats.nextChunk.id}`}
              className="px-3.5 py-2.5 rounded-xl border border-amber-500/40 hover:bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs sm:text-sm font-semibold transition-colors"
            >
              Copy Prompt
            </Link>
          </div>
        </section>

        {/* 4 Dedicated Section Portal Cards */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Choose Your Workspace
            </h2>
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              Opens full dedicated page
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {portals.map((card) => {
              const Icon = card.icon;
              const barColor =
                card.accent === "amber"
                  ? "bg-amber-500"
                  : card.accent === "emerald"
                  ? "bg-emerald-500"
                  : card.accent === "sky"
                  ? "bg-sky-500"
                  : "bg-rose-500";
              const badgeColor =
                card.accent === "amber"
                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30"
                  : card.accent === "emerald"
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                  : card.accent === "sky"
                  ? "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30"
                  : "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30";

              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group rounded-2xl border border-[#dfd9ce] dark:border-[#23262f] bg-white dark:bg-[#13151a] hover:border-amber-500/60 p-6 flex flex-col justify-between gap-5 transition-all hover:-translate-y-0.5 shadow-xs hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg border ${badgeColor}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        SECTION {card.num}
                      </span>
                      <span className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400">
                        {card.metric}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                        {card.title}
                      </h3>
                      <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {card.tagline}
                      </div>
                    </div>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-[#ece7dd] dark:border-[#20232c]">
                    <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                        style={{ width: `${card.pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="font-mono text-zinc-500 dark:text-zinc-400">
                        {card.pct}% complete
                      </span>
                      <span className="inline-flex items-center gap-1 text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                        Open Section
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
