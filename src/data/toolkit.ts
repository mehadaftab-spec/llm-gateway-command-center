import type { InterviewQuestion } from "@/types/tracker";

export const AGENT_PLAYBOOK = {
  goldenRules: [
    {
      title: "1 Chunk = 1 Clean Focus (Never Prompt 3 Phases at Once)",
      detail:
        "If you tell an AI agent 'build the whole FastAPI + FAISS + Colab ML + Docker app in one prompt', it produces tangled code you don't understand and bugs everywhere. Work strictly 1 chunk from Section 1/3 at a time!"
    },
    {
      title: "Commit to Git After Every Green Chunk",
      detail:
        "Every time a chunk passes its verify command / `pytest`, immediately run `git add . && git commit -m \"feat: complete chunk X.Y\"`. That way, if a future edit breaks something, you can revert in 2 seconds."
    },
    {
      title: "Keep a Living `PROJECT_STATE.md` in Your Repo",
      detail:
        "When starting a fresh conversation later, agents don't automatically remember last week's chat. Keep a short 20-line `PROJECT_STATE.md` noting what's built, current file tree, and next chunk—paste or point the agent to it first!"
    },
    {
      title: "The 20/80 Understand-Before-Moving-On Rule",
      detail:
        "After the agent writes a chunk, spend 5 minutes asking: 'Explain the 3 most important lines here and 1 edge case that could break it.' Tick the Handbook box ONLY when you can explain it yourself."
    },
    {
      title: "Fresh Context Beats a Bloated 200-Turn Chat",
      detail:
        "When a chat gets super long, agents lose sharpness. Finish a Phase, commit to GitHub, log your progress here, and either run `/compact` or open a crisp new chat for the next Phase."
    }
  ],
  agentPatterns: [
    {
      mode: "Solo Agent Mode",
      bestFor: "Phases 0, 1, and small linear chunks",
      howToRun:
        "Work directly with 1 main agent. Paste the Master Prompt from Section 3, review the diff, run `pytest`, and ask 2 quick conceptual questions before committing.",
      example: "Chunk 0.3 (Repo scaffold) or Chunk 1.1 (First FastAPI route)."
    },
    {
      mode: "Builder + Reviewer Pattern",
      bestFor: "Critical logic like Collision Guardrail (2.4), Router Serving (3.4), and Benchmarks (4.2)",
      howToRun:
        "Step 1: Let Agent build the chunk with tests. Step 2: Tell the agent (or start `/grill-me`): 'Now act as a skeptical senior engineer reviewing this diff—hunt for latency bugs, training-serving skew, race conditions, or unhandled API errors.' Fix everything it finds!",
      example: "Catching `time.time()` instead of `perf_counter()`, or finding an adversarial trap pair that bypassed the cache guardrail."
    },
    {
      mode: "Multi-Agent Swarm / Parallel Subagents",
      bestFor: "Independent workstreams in Phases 3, 4 & 5",
      howToRun:
        "Only use swarms/parallel agents when work splits cleanly into NON-overlapping files! Give each agent strict file ownership so they never overwrite each other:",
      roles: [
        "Agent A (Backend Engineer) → owns `app/` routes, cache, and middleware",
        "Agent B (ML / Eval Engineer) → owns `ml/` Colab scripts & `benchmarks/` harness",
        "Agent C (QA & Infra Verifier) → owns `tests/`, `Dockerfile`, and `.github/workflows/ci.yml`"
      ],
      example: "While Agent A builds the Streamlit Dashboard (`dashboard/`), Agent B writes the 500-query benchmark (`benchmarks/`), and Agent C creates Docker + CI (`Dockerfile`, `.github/`)."
    }
  ],
  slashCommands: [
    {
      cmd: "/plan",
      when: "Before starting any new Phase (Phases 1–5)",
      why: "Forces a crisp step-by-step design review BEFORE files get edited, preventing messy rewrites."
    },
    {
      cmd: "/compact",
      when: "When a chat gets long mid-phase",
      why: "Summarizes conversation history so context stays fast, sharp, and accurate."
    },
    {
      cmd: "/grill-me",
      when: "After finishing a Phase (and in Phase 6!)",
      why: "Turns the agent into a tough technical interviewer/reviewer to expose gaps in your understanding or design."
    },
    {
      cmd: "/teamwork",
      when: "In Phase 4–5 when you have 2–3 truly independent folders (`dashboard/`, `benchmarks/`, `tests/`)",
      why: "Coordinates multiple autonomous agents cleanly in parallel with separated ownership."
    },
    {
      cmd: "/boost",
      when: "Hard debugging or designing the Near-Duplicate Guardrail / Scaling Architecture",
      why: "Applies deeper strategic thinking and multi-angle verification to tricky engineering decisions."
    },
    {
      cmd: "/learn",
      when: "After solving a tricky Windows/Python/Colab environment quirk",
      why: "Saves your environment lessons so future chats don't hit the same setup snag twice."
    }
  ],
  semesterBalance: [
    {
      block: "College + 8 Backlogs (Non-Negotiable #1)",
      allocation: "Focused exam sprints (~22 days total across 4th–5th sem)",
      tip: "Clear all 8 cleanly on the first attempt + crush your 6 CSE Minor courses to pull your final CGPA toward 7.8–8.1+."
    },
    {
      block: "C++ DSA (Daily Consistency)",
      allocation: "60 mins / day (1–2 problems deeply understood)",
      tip: "DSA gets you past Online Assessments (OAs). Never drop DSA completely during project weeks—even 1 problem/day keeps momentum alive!"
    },
    {
      block: "Project #1: Smart LLM Gateway",
      allocation: "45–60 mins / day (or 2–3 chunks per weekend)",
      tip: "At 4 chunks/week, all 24 chunks finish in ~6 weeks—zero burnout, full deep understanding."
    }
  ]
};

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: "iq-1",
    phase: "Phase 1 · Architecture",
    difficulty: "Standard",
    question: "Walk me through the lifecycle of a single POST /ask request in your Smart LLM Gateway in 60 seconds.",
    whatInterviewerTests: "Clarity of system thinking and end-to-end ownership.",
    modelAnswer:
      "A request hits FastAPI, gets validated by Pydantic v2 and assigned a request ID. Unless `bypass_cache` or a temporal keyword ('today', 'latest') triggers, we encode the prompt once into an L2-normalized 384-dim MiniLM vector (~10ms) and query FAISS `IndexFlatIP`. If similarity exceeds our threshold AND passes our Stage-2 collision guardrail, we return the cached answer in <50ms at $0 cost. On a cache miss, we reuse that exact same embedding plus 8 lightweight structural features inside our trained ML router (<5ms) to score difficulty and route either to Gemini Flash-Lite or Gemini Pro, then store the answer in cache and log cost/latency asynchronously to SQLite."
  },
  {
    id: "iq-2",
    phase: "Phase 1 · Backend",
    difficulty: "Standard",
    question: "Why did you choose FastAPI (async) over Flask, and when does `async def` actually help vs hurt in Python?",
    whatInterviewerTests: "Understanding of Python's event loop vs CPU-bound work.",
    modelAnswer:
      "LLM API calls are heavily I/O-bound (waiting 0.5–3s over HTTP). FastAPI on ASGI lets one worker handle hundreds of concurrent waiting LLM calls via `async/await`. However, CPU-bound work like running PyTorch embeddings or FAISS inside an `async def` blocks the event loop—so heavy CPU calls should either be ultra-fast (<15ms) or offloaded to a threadpool (`run_in_executor`) or dedicated inference worker."
  },
  {
    id: "iq-3",
    phase: "Phase 2 · Embeddings",
    difficulty: "Standard",
    question: "Why did you L2-normalize your embeddings before inserting them into FAISS `IndexFlatIP`?",
    whatInterviewerTests: "Actual linear algebra understanding, not just copying a library call.",
    modelAnswer:
      "Cosine similarity is `(A · B) / (||A|| * ||B||)`. By L2-normalizing every vector once at encode time so `||A|| = ||B|| = 1`, cosine similarity reduces to a pure inner product (`A · B`). That lets FAISS `IndexFlatIP` compute exact cosine similarity with SIMD dot products and zero redundant norm divisions at query time."
  },
  {
    id: "iq-4",
    phase: "Phase 2 · Caching",
    difficulty: "Deep Dive",
    question: "What is the 'Near-Duplicate Trap' in semantic caching, and how did you solve it?",
    whatInterviewerTests: "Real production awareness beyond naive tutorials.",
    modelAnswer:
      "Dense embeddings cluster sentences with shared structure even when a critical entity or polarity flips—like 'How do I cancel my order?' vs 'How do I cancel my subscription?', or 'Convert 10 USD' vs 'Convert 500 USD' (>0.92 cosine similarity!). Raising the threshold to 0.99 kills hit rate. Instead, I built a 2-stage pipeline: FAISS recalls candidates above ~0.88, then a fast Stage-2 guardrail verifies numeric/currency parity, negation polarity ('not', 'without'), and key entity/language consistency—keeping false-positive collisions under 1% while preserving high paraphrase recall."
  },
  {
    id: "iq-5",
    phase: "Phase 2 · Caching",
    difficulty: "Standard",
    question: "Why shouldn't you cache every prompt? What kinds of prompts must bypass a semantic cache?",
    whatInterviewerTests: "Edge-case thinking in real apps.",
    modelAnswer:
      "Three categories must bypass cache: (1) Time-sensitive/live queries ('today's weather', 'latest stock price', 'current time'), (2) Personalized/user-specific context ('summarize MY attached resume'—unless scoped per-user/tenant ID!), and (3) Explicitly non-deterministic creative requests when `temperature > 0` or `bypass_cache=true`."
  },
  {
    id: "iq-6",
    phase: "Phase 3 · ML Rigor",
    difficulty: "Deep Dive",
    question: "How did you prevent data leakage when building and evaluating your Prompt-Difficulty Router?",
    whatInterviewerTests: "Fundamental ML engineering rigor.",
    modelAnswer:
      "Three explicit safeguards: (1) Deduplicated exact and near-duplicate prompts BEFORE creating stratified Train/Val/Test splits, (2) Fitted any feature scalers and tuned hyperparameters strictly on Train/Val—never touching the held-out Test set until final reporting, and (3) Sampled the 500-query Phase 4 benchmark exclusively from unseen held-out prompts."
  },
  {
    id: "iq-7",
    phase: "Phase 3 · ML Trade-offs",
    difficulty: "Deep Dive",
    question: "Why reuse MiniLM embeddings + XGBoost instead of always running a fine-tuned DistilBERT or another LLM as your router?",
    whatInterviewerTests: "Latency-cost-accuracy engineering trade-offs.",
    modelAnswer:
      "If your router itself takes 500ms or calls an LLM, you eat up the latency and cost savings you were trying to win! Because the Semantic Cache already computes the 384-dim MiniLM embedding on every request, feeding that cached vector + 8 structural features into XGBoost adds <5ms of CPU overhead. I fine-tuned DistilBERT on Colab GPU specifically to benchmark the Pareto trade-off—and documented exact F1 vs CPU latency so the choice is evidence-backed."
  },
  {
    id: "iq-8",
    phase: "Phase 3 · ML Metrics",
    difficulty: "Deep Dive",
    question: "In prompt routing, are False Positives and False Negatives equally bad? How did you tune your threshold?",
    whatInterviewerTests: "Asymmetric error costs & business intuition.",
    modelAnswer:
      "No—they are asymmetric! Routing an Easy prompt to Pro (False Positive) only costs a fraction of a cent extra. Routing a Hard coding/math prompt to Flash-Lite (False Negative) gives the user a wrong answer and destroys trust. Therefore I swept thresholds (0.3–0.7) on the validation set to prioritize high Hard-class Recall (>=92%), trading a tiny slice of savings to protect answer quality."
  },
  {
    id: "iq-9",
    phase: "Phase 3 · Production ML",
    difficulty: "Standard",
    question: "What is training-serving skew, and how did you prevent it in your repo?",
    whatInterviewerTests: "Production ML best practices.",
    modelAnswer:
      "Training-serving skew happens when features are computed slightly differently in your Colab training notebook versus your live FastAPI server (e.g., different tokenization, regex, or normalization), silently degrading accuracy. I avoided it by placing `extract_features(prompt)` in a single shared module (`app/services/features.py`) imported by both training and serving, and adding unit tests verifying identical outputs."
  },
  {
    id: "iq-10",
    phase: "Phase 1 & 4 · Metrics",
    difficulty: "Standard",
    question: "Why did you report p95 latency instead of just average (mean) latency?",
    whatInterviewerTests: "Production observability & SLA mindset.",
    modelAnswer:
      "Latency distributions in a cached gateway are bimodal—cache hits finish in ~30ms while flagship LLM misses take ~1,800ms. Mean latency hides tail pain; p95 guarantees that 95% of users experience latency at or below that threshold, which is how real production SLAs are defined."
  },
  {
    id: "iq-11",
    phase: "Phase 4 · Evaluation",
    difficulty: "Deep Dive",
    question: "You used LLM-as-a-Judge to verify answer quality—what are the known biases of LLM judges and how did you mitigate them?",
    whatInterviewerTests: "Modern AI evaluation depth.",
    modelAnswer:
      "LLM judges suffer from position bias (preferring whichever answer is shown first), verbosity bias (preferring longer answers), and self-preference bias. I mitigated position bias by randomly swapping A/B order per pair before judging, used an explicit 1–5 correctness rubric that penalizes fluff, and reported Easy vs Hard quality separately so hard-query failures can't hide behind easy-query wins."
  },
  {
    id: "iq-12",
    phase: "Phase 2 & 5 · System Design",
    difficulty: "System Design",
    question: "Right now FAISS and SQLite live inside one container. How would you scale this gateway to 10,000 requests/second?",
    whatInterviewerTests: "Horizontal scaling & distributed systems fundamentals.",
    modelAnswer:
      "1) Run stateless FastAPI replicas behind a Load Balancer. 2) Replace in-process FAISS with a shared distributed vector cache like Redis Stack (HNSW index) or Qdrant so all replicas share cache hits, with tenant-ID namespace isolation. 3) Serve MiniLM embeddings via a dedicated batched ONNX Runtime / Triton GPU service instead of per-worker CPU. 4) Replace direct SQLite writes with an async event stream (Kafka / SQS) flushing telemetry batches into ClickHouse or Postgres/TimescaleDB."
  },
  {
    id: "iq-13",
    phase: "Phase 1 & 5 · Reliability",
    difficulty: "System Design",
    question: "What happens if Gemini Pro goes down or starts returning HTTP 429 rate-limit errors in production?",
    whatInterviewerTests: "Resilience & graceful degradation.",
    modelAnswer:
      "The provider layer retries transient 429/503 errors with bounded exponential backoff + jitter. If failures persist past a circuit-breaker threshold, the gateway gracefully degrades by routing to a secondary provider or falling back to the fast tier (`flash-lite`) with a clear metadata flag (`degraded_fallback: true`) rather than returning raw 500 crashes."
  },
  {
    id: "iq-14",
    phase: "Phase 5 · DevOps",
    difficulty: "Standard",
    question: "Why use `time.perf_counter()` instead of `time.time()`, and why use parameterized SQL in SQLite?",
    whatInterviewerTests: "Attention to subtle production bugs & security.",
    modelAnswer:
      "`time.time()` is wall-clock time and can jump backward during NTP clock syncs, producing negative durations; `time.perf_counter()` is a high-resolution monotonic clock. Parameterized SQL (`?` placeholders) separates SQL code from user-supplied data so malicious prompt text can never execute SQL injection."
  }
];

export const FUTURE_HORIZONS = [
  {
    title: "Project #2 (Next Semester): Real-Time AIOps Log & Anomaly Engine",
    badge: "Backend / Cloud / SRE",
    summary:
      "Once Smart LLM Gateway is deployed, build the most niche backend/SRE project on student resumes: live server log streaming → Drain3 template parsing → Unsupervised Isolation Forest / Autoencoder anomaly detector (Colab GPU) → Gemini API incident triage report.",
    whyItPairsWell:
      "Together, Project #1 (AI Infra / Cost Optimization) + Project #2 (AIOps / Cloud Observability) prove you can engineer BOTH GenAI systems AND core cloud reliability."
  },
  {
    title: "Full-Stack + Cloud Upgrade Path (Optional Months 5–6)",
    badge: "AWS / Next.js / Redis",
    summary:
      "Upgrade Smart LLM Gateway from SQLite + in-memory FAISS → PostgreSQL + Upstash Redis Vector, add Next.js dashboard + API-key auth, and deploy on AWS ECS / GCP Cloud Run with Terraform or GitHub Actions CD.",
    whyItPairsWell:
      "Instant jump from 'strong student project' to 'production SaaS architecture'—amazing talking point for foreign SWE internships."
  },
  {
    title: "Industrial Engg + CSE Minor → MS in CS / Foreign Tech Checklist",
    badge: "4th–8th Sem Career Plan",
    summary:
      "Clear all 8 backlogs cleanly by 5th sem + finish all 6 CSE Minor courses (DSA, OOP, DBMS, OS, CN, Algo) + average 8.0–8.5 SGPA across 4th–8th sem + 250+ C++ DSA problems + 2 deployed projects + 1 off-campus startup internship.",
    whyItPairsWell:
      "Lifts your graduating CGPA toward ~7.8–8.1+, removes non-CS branch bias, and keeps both Indian/foreign SWE jobs AND US/UK/Canada/Australia MS in CS wide open."
  }
];
