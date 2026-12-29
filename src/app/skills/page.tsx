"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { SkillsSection } from "@/components/SkillsSection";
import { useTracker } from "@/components/TrackerProvider";

export default function SkillsPage() {
  const { state, toggleSkillDone } = useTracker();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "remaining" | "done">("all");

  return (
    <AppShell pageTitle="02 · Skills Learning Roadmap">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills, phases, stop rules..."
              className="w-full rounded-xl border border-[#dcd6ca] dark:border-[#242731] bg-white dark:bg-[#13151a] pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </div>

          <div className="inline-flex rounded-xl border border-[#dcd6ca] dark:border-[#242731] bg-white dark:bg-[#13151a] p-1 self-start">
            {(["all", "remaining", "done"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setStatusFilter(f)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  statusFilter === f
                    ? "bg-[#16161a] dark:bg-emerald-500 text-white dark:text-[#0b0c0f]"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <SkillsSection
          doneMap={state.skillsDone}
          searchQuery={searchQuery}
          statusFilter={statusFilter}
          onToggleSkill={toggleSkillDone}
        />
      </div>
    </AppShell>
  );
}
