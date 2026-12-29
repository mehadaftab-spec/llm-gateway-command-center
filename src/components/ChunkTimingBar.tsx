"use client";

import React, { useEffect, useState } from "react";
import { Calendar, Clock, Pause, Play, Plus, RotateCcw } from "lucide-react";
import type { ChunkTiming } from "@/types/tracker";
import { todayIso } from "./TrackerProvider";

interface ChunkTimingBarProps {
  chunkId: string;
  estMinutes: number;
  timing: ChunkTiming;
  onUpdate: (patch: Partial<ChunkTiming>) => void;
  onMarkFinishedToday: () => void;
}

function formatDuration(mins: number): string {
  if (!mins || mins <= 0) return "0m";
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

function computeDaysSpan(startDate: string, endDate: string): string | null {
  if (!startDate || !endDate) return null;
  const s = new Date(`${startDate}T00:00:00`);
  const e = new Date(`${endDate}T00:00:00`);
  const diffDays = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  if (Number.isNaN(diffDays) || diffDays < 0) return null;
  if (diffDays === 0) return "Same day";
  return diffDays === 1 ? "1 day span" : `${diffDays} days span`;
}

export function ChunkTimingBar({
  estMinutes,
  timing,
  onUpdate,
  onMarkFinishedToday,
}: ChunkTimingBarProps) {
  const [running, setRunning] = useState(false);
  const [sessionSecs, setSessionSecs] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSessionSecs((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const handleToggleTimer = () => {
    if (!running) {
      // Starting timer: auto-fill startDate if empty
      if (!timing.startDate) {
        onUpdate({ startDate: todayIso() });
      }
      setRunning(true);
    } else {
      // Pausing timer: commit elapsed minutes (at least 1 min if >= 30s)
      setRunning(false);
      const addedMins = Math.round(sessionSecs / 60);
      if (addedMins > 0) {
        onUpdate({ actualMinutes: (timing.actualMinutes || 0) + addedMins });
        setSessionSecs(0);
      }
    }
  };

  const handleCommitSessionNow = () => {
    setRunning(false);
    const addedMins = Math.max(1, Math.round(sessionSecs / 60));
    onUpdate({ actualMinutes: (timing.actualMinutes || 0) + addedMins });
    setSessionSecs(0);
  };

  const spanLabel = computeDaysSpan(timing.startDate, timing.endDate);
  const liveMinStr = `${String(Math.floor(sessionSecs / 60)).padStart(2, "0")}:${String(
    sessionSecs % 60
  ).padStart(2, "0")}`;

  return (
    <div className="rounded-xl border border-[#e3ddd2] dark:border-[#242731] bg-[#faf8f4] dark:bg-[#0e1015] p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          <Calendar className="w-3.5 h-3.5" />
          Chunk Timestamps &amp; Time Tracker
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          {spanLabel && (
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
              {spanLabel}
            </span>
          )}
          <span className="px-2 py-0.5 rounded bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
            Actual: {formatDuration(timing.actualMinutes)} / Est: {estMinutes}m
          </span>
        </div>
      </div>

      {/* Start Date, End Date, Actual Minutes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Start Date */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              Start Date
            </label>
            <button
              type="button"
              onClick={() => onUpdate({ startDate: todayIso() })}
              className="text-[10px] font-mono font-semibold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
            >
              Set Today
            </button>
          </div>
          <input
            type="date"
            value={timing.startDate}
            onChange={(e) => onUpdate({ startDate: e.target.value })}
            className="w-full rounded-lg border border-[#d9d3c7] dark:border-[#2a2e39] bg-white dark:bg-[#14171e] px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-amber-500/40"
          />
        </div>

        {/* End Date */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              End Date
            </label>
            <button
              type="button"
              onClick={onMarkFinishedToday}
              className="text-[10px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              Finish Today ✓
            </button>
          </div>
          <input
            type="date"
            value={timing.endDate}
            onChange={(e) => onUpdate({ endDate: e.target.value })}
            className="w-full rounded-lg border border-[#d9d3c7] dark:border-[#2a2e39] bg-white dark:bg-[#14171e] px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          />
        </div>

        {/* Time Taken (Minutes) */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              Time Taken (mins)
            </label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  onUpdate({ actualMinutes: (timing.actualMinutes || 0) + 15 })
                }
                className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800 hover:bg-amber-500/20 cursor-pointer"
              >
                +15m
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdate({ actualMinutes: (timing.actualMinutes || 0) + 30 })
                }
                className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800 hover:bg-amber-500/20 cursor-pointer"
              >
                +30m
              </button>
            </div>
          </div>
          <input
            type="number"
            min={0}
            max={10000}
            value={timing.actualMinutes || 0}
            onChange={(e) =>
              onUpdate({ actualMinutes: Math.max(0, Number(e.target.value) || 0) })
            }
            className="w-full rounded-lg border border-[#d9d3c7] dark:border-[#2a2e39] bg-white dark:bg-[#14171e] px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-amber-500/40"
          />
        </div>
      </div>

      {/* Live Focus Stopwatch */}
      <div className="pt-2 border-t border-[#e7e2d8] dark:border-[#1f222b] flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400">
          <Clock className={`w-3.5 h-3.5 ${running ? "text-amber-500 animate-pulse" : ""}`} />
          <span>Live Session Timer:</span>
          <span className="font-bold text-zinc-900 dark:text-zinc-100">{liveMinStr}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleTimer}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              running
                ? "bg-amber-500 text-zinc-950 hover:bg-amber-400"
                : "bg-[#16161a] dark:bg-zinc-800 text-white hover:bg-zinc-800 dark:hover:bg-zinc-700"
            }`}
          >
            {running ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {running ? "Pause" : "Start Timer"}
          </button>

          {sessionSecs > 0 && (
            <>
              <button
                type="button"
                onClick={handleCommitSessionNow}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                Add to Time
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSessionSecs(0);
                }}
                aria-label="Reset timer"
                className="p-1.5 rounded-lg border border-[#d9d3c7] dark:border-[#2a2e39] text-zinc-500 hover:text-rose-500 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
