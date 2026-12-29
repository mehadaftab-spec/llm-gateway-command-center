# Smart LLM Gateway · Build Command Center

A personal, Vercel-backed project command center and interactive learning tracker designed to take a complete beginner (coming from C++ DSA) all the way from **Phase 00 (Installing Python & Git)** to shipping a production-grade **Smart LLM Cost, Semantic Cache & Routing Gateway** resume project.

## 4 Core Sections

1. **01 · Beginner Handbook (Checkmarks + Notes):** 7 Phases / 24 bite-sized chunks with plain-English explanations, C++ mental bridges, exact micro-skills required, verify commands, pitfalls, and auto-saved personal notes.
2. **02 · Skills Learning Roadmap (Checkmarks):** 8 Pillars / 38 granular skills with explicit **20/80 Stop Rules** to prevent tutorial hell.
3. **03 · Prompt Blueprint & Production Specs (Checkmarks):** Technical specs, industry buzzwords, acceptance criteria, recommended agent modes, and 1-click copyable Master AI Prompts for every chunk.
4. **04 · Agent Playbook, Persistent Build Logs & Future Toolkit:**
   - How to arrange Solo, Builder+Reviewer, and Multi-Agent Swarm workflows cleanly
   - Persistent Daily Build / DSA / Backlog Study Journal stored in **Private Vercel Blob**
   - 14-question Technical Interview Q&A Vault with self-check ticks
   - Interactive XYZ Resume Bullet Generator, Links Locker, and Project #2 (AIOps Log Anomaly Engine) preview

## Tech Stack
- **Frontend & API:** Next.js 15 (App Router, TypeScript), Tailwind CSS v4 (Dark & Light Mode), Lucide React
- **Persistence:** Private Vercel Blob (`@vercel/blob`) via `/api/state` with `useCache: false` read-after-write consistency + `localStorage` mirror
- **Observability:** Vercel Custom Metrics (`@vercel/functions`) + `/api/health`
