"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Brain,
  Cloud,
  CloudOff,
  Download,
  LogOut,
  Moon,
  RefreshCw,
  Rocket,
  Sun,
  Terminal,
  Trophy,
} from "lucide-react";
import { useTracker } from "./TrackerProvider";

interface AppShellProps {
  children: React.ReactNode;
  pageTitle?: string;
}

const NAV_ITEMS = [
  { href: "/handbook", label: "Handbook", num: "01", icon: BookOpen },
  { href: "/skills", label: "Skills", num: "02", icon: Brain },
  { href: "/blueprint", label: "Prompts", num: "03", icon: Terminal },
  { href: "/toolkit", label: "Playbook & Logs", num: "04", icon: Rocket },
];

export function AppShell({ children, pageTitle }: AppShellProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const {
    state,
    stats,
    syncStatus,
    isProtected,
    mounted,
    toggleTheme,
    logout,
    exportJsonBackup,
  } = useTracker();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Crisp Studio Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#e4dfd4] dark:border-[#1f222a] bg-[#f6f4ee]/90 dark:bg-[#0b0c0f]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Left: Back to Home on inner pages, or Studio Mark on Home */}
          <div className="flex items-center gap-3 min-w-0">
            {!isHome ? (
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[#dcd6ca] dark:border-[#262933] bg-white dark:bg-[#13151a] hover:border-amber-500/50 transition-colors shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Home
              </Link>
            ) : (
              <Link href="/" className="flex items-center gap-2.5 shrink-0">
                <span className="w-8 h-8 rounded-lg bg-[#16161a] dark:bg-amber-500 text-amber-400 dark:text-[#0b0c0f] font-mono font-bold text-xs flex items-center justify-center">
                  LG
                </span>
                <span className="font-display font-bold text-sm sm:text-base tracking-tight">
                  Mehad&apos;s Build Log
                </span>
              </Link>
            )}

            {!isHome && pageTitle && (
              <span className="hidden md:inline-block text-sm font-display font-bold truncate text-zinc-700 dark:text-zinc-200">
                {pageTitle}
              </span>
            )}
          </div>

          {/* Center: Quick section switcher ONLY on inner pages */}
          {!isHome && (
            <nav
              aria-label="Section Switcher"
              className="hidden lg:flex items-center gap-1 rounded-xl border border-[#e2ddd2] dark:border-[#23262f] bg-white/80 dark:bg-[#13151a] p-1"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#16161a] dark:bg-amber-500 text-white dark:text-[#0b0c0f]"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right: Rank pill, Cloud sync, Backup, Theme, Lock */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              title={`${stats.rankTitle} (${stats.xp} XP)`}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[11px] font-mono font-semibold"
            >
              <Trophy className="w-3.5 h-3.5" />
              Lv.{stats.level} · {stats.xp} XP
            </div>

            <div
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono border ${
                syncStatus === "synced"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : syncStatus === "saving" || syncStatus === "loading"
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                  : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
              }`}
              title={`Cloud sync status: ${syncStatus}`}
            >
              {syncStatus === "synced" && <Cloud className="w-3.5 h-3.5" />}
              {(syncStatus === "saving" || syncStatus === "loading") && (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              )}
              {(syncStatus === "local-only" || syncStatus === "error") && (
                <CloudOff className="w-3.5 h-3.5" />
              )}
              <span className="hidden md:inline">
                {syncStatus === "synced"
                  ? "Synced"
                  : syncStatus === "saving"
                  ? "Saving"
                  : syncStatus === "loading"
                  ? "Loading"
                  : "Offline"}
              </span>
            </div>

            <button
              type="button"
              onClick={exportJsonBackup}
              title="Download JSON Backup"
              className="p-1.5 sm:p-2 rounded-lg border border-[#dcd6ca] dark:border-[#262933] bg-white dark:bg-[#13151a] hover:border-amber-500/50 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Dark / Light Mode"
              className="p-1.5 sm:p-2 rounded-lg border border-[#dcd6ca] dark:border-[#262933] bg-white dark:bg-[#13151a] hover:border-amber-500/50 transition-colors cursor-pointer"
            >
              {state.theme === "dark" ? (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-zinc-700" />
              )}
            </button>

            {isProtected && (
              <button
                type="button"
                onClick={logout}
                title="Lock Vault"
                className="p-1.5 sm:p-2 rounded-lg border border-[#dcd6ca] dark:border-[#262933] bg-white dark:bg-[#13151a] hover:border-rose-500/50 hover:text-rose-500 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile quick nav on inner pages */}
        {!isHome && (
          <div className="lg:hidden border-t border-[#e4dfd4] dark:border-[#1f222a] px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${
                    active
                      ? "bg-[#16161a] dark:bg-amber-500 text-white dark:text-[#0b0c0f]"
                      : "text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  {item.num} · {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>

      <footer className="border-t border-[#e4dfd4] dark:border-[#1f222a] py-4 px-4 text-center text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
        Smart LLM Gateway · Private Build Vault
        {mounted && (
          <>
            {" · Last saved: "}
            {new Date(state.updatedAt).toLocaleString()}
          </>
        )}
      </footer>
    </div>
  );
}
