"use client";

import React, { useState } from "react";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";

interface LockScreenProps {
  onUnlocked: () => Promise<void>;
}

export function LockScreen({ onUnlocked }: LockScreenProps) {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Incorrect passcode.");
        setSubmitting(false);
        return;
      }
      setPasscode("");
      await onUnlocked();
    } catch {
      setError("Network error while unlocking. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#dfd9ce] dark:border-[#242730] bg-white dark:bg-[#13151a] p-7 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold">
              Private Build Vault
            </div>
            <h1 className="font-display text-xl font-bold tracking-tight">
              Smart LLM Gateway Log
            </h1>
          </div>
        </div>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
          This workspace is passcode-protected with an HttpOnly signed session cookie. Your progress, chunk timestamps, and build logs stay private on Vercel Blob.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="vault-passcode"
              className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5"
            >
              Passcode
            </label>
            <input
              id="vault-passcode"
              type="password"
              autoFocus
              autoComplete="current-password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter your vault passcode..."
              className="w-full rounded-xl border border-[#d9d3c7] dark:border-[#2b2f3a] bg-[#f9f7f2] dark:bg-[#0c0d10] px-4 py-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !passcode.trim()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#16161a] dark:bg-amber-500 hover:bg-zinc-800 dark:hover:bg-amber-400 text-white dark:text-zinc-950 font-semibold text-sm py-3 px-4 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {submitting ? "Unlocking..." : "Unlock Workspace"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#e7e2d8] dark:border-[#23262f] flex items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span>Zero public API leakage · Signed HMAC-SHA256 session</span>
        </div>
      </div>
    </div>
  );
}
