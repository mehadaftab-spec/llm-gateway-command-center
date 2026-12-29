"use client";

import React, { useState } from "react";
import {
  Award,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Flame,
  Link2,
  Plus,
  Rocket,
  Sparkles,
  Target,
  Terminal,
  Trash2,
} from "lucide-react";
import {
  AGENT_PLAYBOOK,
  FUTURE_HORIZONS,
  INTERVIEW_QUESTIONS,
} from "@/data/toolkit";
import type {
  BenchmarkMetrics,
  BuildLogEntry,
  LogCategory,
  ResourceLink,
} from "@/types/tracker";

interface ToolkitSectionProps {
  logs: BuildLogEntry[];
  links: ResourceLink[];
  metrics: BenchmarkMetrics;
  interviewDone: Record<string, boolean>;
  onAddLog: (entry: Omit<BuildLogEntry, "id" | "createdAt">) => void;
  onDeleteLog: (id: string) => void;
  onToggleInterview: (id: string) => void;
  onUpdateMetrics: (next: BenchmarkMetrics) => void;
  onAddLink: (link: Omit<ResourceLink, "id">) => void;
  onDeleteLink: (id: string) => void;
}

type SubTab = "playbook" | "journal" | "interview" | "future";

const LOG_CATEGORIES: LogCategory[] = [
  "Project Build",
  "Skill Study",
  "C++ DSA",
  "Backlog Prep",
  "Interview Prep",
];

const CATEGORY_BADGE: Record<LogCategory, string> = {
  "Project Build": "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30",
  "Skill Study": "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
  "C++ DSA": "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  "Backlog Prep": "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  "Interview Prep": "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
};

export function ToolkitSection({
  logs,
  links,
  metrics,
  interviewDone,
  onAddLog,
  onDeleteLog,
  onToggleInterview,
  onUpdateMetrics,
  onAddLink,
  onDeleteLink,
}: ToolkitSectionProps) {
  const [subTab, setSubTab] = useState<SubTab>("playbook");

  // Journal form state
  const [logDate, setLogDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [logCategory, setLogCategory] = useState<LogCategory>("Project Build");
  const [logPhaseRef, setLogPhaseRef] = useState("Phase 01");
  const [logDuration, setLogDuration] = useState(45);
  const [logTitle, setLogTitle] = useState("");
  const [logNotes, setLogNotes] = useState("");
  const [logBlockers, setLogBlockers] = useState("");
  const [logFilter, setLogFilter] = useState<string>("ALL");

  // Interview flashcard open state
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({
    "iq-1": true,
  });

  // Resource link form state
  const [linkLabel, setLinkLabel] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [linkTag, setLinkTag] = useState<ResourceLink["tag"]>("GitHub");

  const [copiedBullets, setCopiedBullets] = useState(false);

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logTitle.trim()) return;
    onAddLog({
      date: logDate,
      category: logCategory,
      phaseRef: logPhaseRef.trim() || "General",
      durationMins: Math.max(5, Number(logDuration) || 30),
      title: logTitle.trim(),
      notes: logNotes.trim(),
      blockers: logBlockers.trim(),
    });
    setLogTitle("");
    setLogNotes("");
    setLogBlockers("");
  };

  const handleLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkLabel.trim() || !linkUrl.trim()) return;
    const normalizedUrl = linkUrl.trim().startsWith("http")
      ? linkUrl.trim()
      : `https://${linkUrl.trim()}`;
    onAddLink({
      label: linkLabel.trim(),
      url: normalizedUrl,
      tag: linkTag,
    });
    setLinkLabel("");
    setLinkUrl("");
  };

  const totalMins = logs.reduce((acc, l) => acc + (Number(l.durationMins) || 0), 0);
  const projectMins = logs
    .filter((l) => l.category === "Project Build" || l.category === "Skill Study")
    .reduce((acc, l) => acc + (Number(l.durationMins) || 0), 0);
  const dsaMins = logs
    .filter((l) => l.category === "C++ DSA")
    .reduce((acc, l) => acc + (Number(l.durationMins) || 0), 0);

  const interviewMastered = INTERVIEW_QUESTIONS.filter((q) => interviewDone[q.id]).length;

  const p95DropPct = (() => {
    const before = parseFloat(metrics.p95LatencyBeforeMs);
    const after = parseFloat(metrics.p95LatencyAfterMs);
    if (!before || !after || before <= 0) return "40";
    return Math.max(0, Math.round(((before - after) / before) * 100)).toString();
  })();

  const generatedBullets = [
    `Engineered a low-latency LLM API Gateway in Python (FastAPI) with a FAISS L2-normalized semantic cache and two-stage collision guardrail, cutting p95 latency by ${p95DropPct}% (${metrics.p95LatencyBeforeMs}ms → ${metrics.p95LatencyAfterMs}ms) and keeping false-positive semantic collisions at ${metrics.falsePositivePct}% across ${metrics.totalQueriesTested} benchmark queries.`,
    `Trained and calibrated a prompt-difficulty ML router (MiniLM shared embeddings + XGBoost vs. Colab GPU fine-tuned DistilBERT) to dynamically tier queries across Gemini Flash-Lite and Pro, reducing simulated API expenditure by ${metrics.costSavedPct}% while retaining ${metrics.qualityRetainedPct}% answer quality via blind LLM-as-a-Judge evaluation.`,
    `Instrumented async SQLite telemetry, real-time p50/p95 observability dashboard, multi-container Docker Compose orchestration, and GitHub Actions CI achieving a ${metrics.cacheHitRatePct}% semantic cache hit rate on paraphrased traffic.`,
  ];

  const handleCopyBullets = async () => {
    try {
      await navigator.clipboard.writeText(generatedBullets.map((b) => `• ${b}`).join("\n"));
      setCopiedBullets(true);
      setTimeout(() => setCopiedBullets(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner + Sub-navigation */}
      <div className="rounded-2xl border border-[#dfd9ce] dark:border-[#23262f] bg-white dark:bg-[#13151a] p-5 sm:p-6 space-y-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5">
            <Rocket className="w-3.5 h-3.5" />
            Section 04 · Agent Playbook, Persistent Logs &amp; Future Toolkit
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            Workflow Mastery, Session Logs, Interview Vault &amp; Next Horizons
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-3xl">
            Everything you need to run a multi-week build smoothly without burning out—how to arrange AI agents/swarms, log daily progress to Vercel, drill real interview questions, generate resume bullets, and plan Project #2.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "playbook", label: "Agent & Swarm Playbook", icon: Bot },
              { id: "journal", label: `Build & Study Log (${logs.length})`, icon: FileText },
              {
                id: "interview",
                label: `Interview Q&A Vault (${interviewMastered}/${INTERVIEW_QUESTIONS.length})`,
                icon: Award,
              },
              { id: "future", label: "Resume Builder & Future Toolkit", icon: Compass },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? "bg-[#16161a] dark:bg-amber-500 text-white dark:text-[#0b0c0f] border-transparent shadow-sm"
                    : "border-[#dcd6ca] dark:border-[#282c36] text-zinc-700 dark:text-zinc-300 hover:border-amber-500/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SUBTAB 1: AGENT & SWARM PLAYBOOK */}
      {subTab === "playbook" && (
        <div className="space-y-6">
          {/* Golden Rules */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500" />
              5 Golden Rules to Keep a Long Project Smooth
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {AGENT_PLAYBOOK.goldenRules.map((rule, idx) => (
                <div
                  key={rule.title}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <h4 className="font-semibold text-sm">{rule.title}</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed pl-8">
                    {rule.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How to Arrange Agents & Swarms */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Bot className="w-5 h-5 text-indigo-500" />
              How to Arrange &amp; Swarm Agents Without Chaos
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {AGENT_PLAYBOOK.agentPatterns.map((pat) => (
                <div
                  key={pat.mode}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <div className="inline-block text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                      {pat.mode}
                    </div>
                    <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      Best for: <span className="text-zinc-800 dark:text-zinc-200">{pat.bestFor}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {pat.howToRun}
                    </p>
                    {pat.roles && (
                      <ul className="space-y-1.5 pt-1">
                        {pat.roles.map((r) => (
                          <li
                            key={r}
                            className="text-xs font-mono bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1.5 text-zinc-700 dark:text-zinc-300"
                          >
                            {r}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold">Example:</span> {pat.example}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slash Commands Cheat Sheet + 4th-Sem Balance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 space-y-3.5">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-500" />
                Antigravity Slash Commands Cheat Sheet
              </h3>
              <div className="space-y-2.5">
                {AGENT_PLAYBOOK.slashCommands.map((sc) => (
                  <div
                    key={sc.cmd}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 p-3 flex items-start gap-3"
                  >
                    <code className="px-2 py-0.5 rounded bg-zinc-900 text-emerald-400 font-mono text-xs font-semibold shrink-0">
                      {sc.cmd}
                    </code>
                    <div className="text-xs space-y-0.5">
                      <div className="font-semibold text-zinc-800 dark:text-zinc-200">
                        {sc.when}
                      </div>
                      <div className="text-zinc-600 dark:text-zinc-400">{sc.why}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 space-y-3.5">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Target className="w-4 h-4 text-emerald-500" />
                Your 4th-Sem Daily Balance System
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Built for Industrial Engg + CSE Minor + 8 Backlogs + C++ DSA—consistency beats panic marathons.
              </p>
              <div className="space-y-3">
                {AGENT_PLAYBOOK.semesterBalance.map((item) => (
                  <div
                    key={item.block}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 p-3.5 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-sm">{item.block}</span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                        {item.allocation}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {item.tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: PERSISTENT BUILD & STUDY JOURNAL */}
      {subTab === "journal" && (
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">Total Logged</div>
              <div className="text-2xl font-bold font-mono mt-1">
                {(totalMins / 60).toFixed(1)}h
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">Project &amp; Skills</div>
              <div className="text-2xl font-bold font-mono text-indigo-500 mt-1">
                {(projectMins / 60).toFixed(1)}h
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">C++ DSA Logged</div>
              <div className="text-2xl font-bold font-mono text-emerald-500 mt-1">
                {(dsaMins / 60).toFixed(1)}h
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">Journal Entries</div>
              <div className="text-2xl font-bold font-mono mt-1">{logs.length}</div>
            </div>
          </div>

          {/* Add Log Form */}
          <form
            onSubmit={handleLogSubmit}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 space-y-4"
          >
            <h3 className="text-base font-bold flex items-center gap-2">
              <Plus className="w-4 h-4 text-indigo-500" />
              Add Daily Build / Study Log (Stored in Vercel Backend)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={logDate}
                  onChange={(e) => setLogDate(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                  Category
                </label>
                <select
                  value={logCategory}
                  onChange={(e) => setLogCategory(e.target.value as LogCategory)}
                  className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-sm"
                >
                  {LOG_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                  Phase / Topic Tag
                </label>
                <input
                  type="text"
                  value={logPhaseRef}
                  onChange={(e) => setLogPhaseRef(e.target.value)}
                  placeholder="e.g. Phase 02 / Graphs"
                  className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                  Duration (mins)
                </label>
                <input
                  type="number"
                  min={5}
                  max={600}
                  value={logDuration}
                  onChange={(e) => setLogDuration(Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-sm font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                Session Headline *
              </label>
              <input
                type="text"
                required
                value={logTitle}
                onChange={(e) => setLogTitle(e.target.value)}
                placeholder="e.g. Built FastAPI /ask endpoint and verified Swagger /docs"
                className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                  What You Built / Learned
                </label>
                <textarea
                  rows={2}
                  value={logNotes}
                  onChange={(e) => setLogNotes(e.target.value)}
                  placeholder="Key takeaways, commands, or benchmark numbers..."
                  className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                  Blockers / Next Step for Tomorrow
                </label>
                <textarea
                  rows={2}
                  value={logBlockers}
                  onChange={(e) => setLogBlockers(e.target.value)}
                  placeholder="Any bug to debug next session or question to ask Antigravity..."
                  className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Save Log to Vercel Backend
            </button>
          </form>

          {/* Filter + Feed */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {["ALL", ...LOG_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setLogFilter(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                    logFilter === cat
                      ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-transparent"
                      : "border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {logs
                .filter((l) => logFilter === "ALL" || l.category === logFilter)
                .map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                            {entry.date}
                          </span>
                          <span
                            className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${
                              CATEGORY_BADGE[entry.category]
                            }`}
                          >
                            {entry.category}
                          </span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                            {entry.phaseRef}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                            <Clock className="w-3 h-3" />
                            {entry.durationMins}m
                          </span>
                        </div>
                        <h4 className="font-semibold text-sm sm:text-base">{entry.title}</h4>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteLog(entry.id)}
                        aria-label="Delete log entry"
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {entry.notes && (
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
                        {entry.notes}
                      </p>
                    )}

                    {entry.blockers && (
                      <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
                        <span className="font-semibold">Blocker / Next: </span>
                        {entry.blockers}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: INTERVIEW Q&A VAULT */}
      {subTab === "interview" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-indigo-500/25 bg-indigo-500/[0.06] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-200">
              <span className="font-bold text-indigo-600 dark:text-indigo-300">
                Self-Test Rule:{" "}
              </span>
              Try answering each question out loud BEFORE clicking to reveal the model answer. Tick the checkmark only when you can explain it naturally without notes!
            </div>
            <div className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
              {interviewMastered} / {INTERVIEW_QUESTIONS.length} Ready
            </div>
          </div>

          <div className="space-y-3">
            {INTERVIEW_QUESTIONS.map((iq, idx) => {
              const isDone = Boolean(interviewDone[iq.id]);
              const isOpen = Boolean(openAnswers[iq.id]);

              return (
                <div
                  key={iq.id}
                  className={`rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 overflow-hidden transition-colors ${
                    isDone ? "bg-emerald-500/[0.03]" : ""
                  }`}
                >
                  <div className="p-4 sm:p-5 flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleInterview(iq.id)}
                      aria-label={`Mark interview question ${idx + 1} ready`}
                      className="mt-0.5 shrink-0 text-zinc-400 hover:text-emerald-500 cursor-pointer"
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAnswers((prev) => ({ ...prev, [iq.id]: !prev[iq.id] }))
                        }
                        className="w-full text-left flex items-start justify-between gap-3 cursor-pointer"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-mono text-zinc-500">
                              Q{String(idx + 1).padStart(2, "0")} · {iq.phase}
                            </span>
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                              {iq.difficulty}
                            </span>
                          </div>
                          <h4 className="font-semibold text-sm sm:text-base">
                            {iq.question}
                          </h4>
                        </div>
                        <span className="text-zinc-400 shrink-0 mt-1">
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-3.5 space-y-2.5 pt-3 border-t border-zinc-200 dark:border-zinc-800">
                          <div className="text-xs text-amber-700 dark:text-amber-300 font-medium">
                            What the interviewer is testing: {iq.whatInterviewerTests}
                          </div>
                          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5">
                            {iq.modelAnswer}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUBTAB 4: RESUME BUILDER, LINKS LOCKER & FUTURE HORIZONS */}
      {subTab === "future" && (
        <div className="space-y-6">
          {/* Interactive Resume Bullet Generator */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-500" />
                  Live XYZ Resume Bullet Builder (Replace With Your Phase 4 Numbers!)
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Plug in your real `benchmarks/results.json` numbers once Phase 4 finishes—saved automatically to Vercel.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyBullets}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shrink-0 cursor-pointer"
              >
                {copiedBullets ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied 3 Bullets!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Resume Bullets
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {(
                [
                  { key: "costSavedPct", label: "Cost Saved (%)" },
                  { key: "p95LatencyBeforeMs", label: "p95 Before (ms)" },
                  { key: "p95LatencyAfterMs", label: "p95 After (ms)" },
                  { key: "cacheHitRatePct", label: "Cache Hit (%)" },
                  { key: "falsePositivePct", label: "Collision (%)" },
                  { key: "qualityRetainedPct", label: "Quality Kept (%)" },
                  { key: "totalQueriesTested", label: "Queries Tested" },
                ] as const
              ).map((field) => (
                <div key={field.key}>
                  <label className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={metrics[field.key]}
                    onChange={(e) =>
                      onUpdateMetrics({ ...metrics, [field.key]: e.target.value })
                    }
                    className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-2.5 py-1.5 text-sm font-mono"
                  />
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 p-4 space-y-2.5">
              {generatedBullets.map((b, i) => (
                <p
                  key={i}
                  className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed flex items-start gap-2"
                >
                  <span className="text-indigo-500 font-bold">•</span>
                  <span>{b}</span>
                </p>
              ))}
            </div>
          </div>

          {/* Resource Links Locker */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 space-y-4">
            <h3 className="text-base font-bold flex items-center gap-2">
              <Link2 className="w-4 h-4 text-cyan-500" />
              Project Links &amp; Bookmarks Locker
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {links.map((lk) => (
                <div
                  key={lk.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 p-3 flex items-center justify-between gap-2"
                >
                  <a
                    href={lk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 min-w-0 hover:text-indigo-500 transition-colors"
                  >
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 shrink-0">
                      {lk.tag}
                    </span>
                    <span className="text-xs sm:text-sm font-medium truncate">
                      {lk.label}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onDeleteLink(lk.id)}
                    aria-label="Remove link"
                    className="p-1 text-zinc-400 hover:text-rose-500 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleLinkSubmit}
              className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 pt-2"
            >
              <input
                type="text"
                value={linkLabel}
                onChange={(e) => setLinkLabel(e.target.value)}
                placeholder="Label (e.g. Colab Router Notebook)"
                className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs sm:text-sm"
              />
              <input
                type="text"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://..."
                className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs sm:text-sm"
              />
              <select
                value={linkTag}
                onChange={(e) => setLinkTag(e.target.value as ResourceLink["tag"])}
                className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs sm:text-sm"
              >
                <option value="GitHub">GitHub</option>
                <option value="Colab">Colab</option>
                <option value="Live Demo">Live Demo</option>
                <option value="Docs">Docs</option>
                <option value="Other">Other</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Save Link
              </button>
            </form>
          </div>

          {/* Future Horizons */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 space-y-4">
            <h3 className="text-base font-bold flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-violet-500" />
              What Unlocks After Project #1 (Your 2027–2028 Trajectory)
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {FUTURE_HORIZONS.map((fh) => (
                <div
                  key={fh.title}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 p-4 space-y-2.5"
                >
                  <span className="inline-block text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-violet-500/15 text-violet-700 dark:text-violet-300">
                    {fh.badge}
                  </span>
                  <h4 className="font-bold text-sm sm:text-base">{fh.title}</h4>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {fh.summary}
                  </p>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 rounded-lg p-2.5">
                    <span className="font-semibold">Why it fits you: </span>
                    {fh.whyItPairsWell}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
