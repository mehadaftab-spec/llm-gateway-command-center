import type { SkillPillar } from "@/types/tracker";

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: "pillar-python",
    title: "1. Python for C++ Developers",
    tagline: "Translate your C++ DSA brain into clean, modern Python in ~3 days",
    iconName: "Code2",
    skills: [
      {
        id: "sk-py-1",
        name: "Virtual Environments (`.venv`) & `pip` / `requirements.txt`",
        usedInPhase: "Phase 0",
        estTime: "20 min",
        level: "Core Foundation",
        whyItMatters: "Prevents package version clashes across projects—mandatory standard in every Python team.",
        stopRule: "Stop once you can create, activate, install a package, and freeze `requirements.txt`."
      },
      {
        id: "sk-py-2",
        name: "Core Data Structures (`list`, `dict`, `set`, `tuple`) & Comprehensions",
        usedInPhase: "Phase 0–1",
        estTime: "45 min",
        level: "Core Foundation",
        whyItMatters: "90% of Python backend and data glue code revolves around clean dicts and lists.",
        cppBridge: "`list` = `vector`, `dict` = `unordered_map`, `set` = `unordered_set`.",
        stopRule: "Stop once you can filter/map a list of dicts without Googling syntax."
      },
      {
        id: "sk-py-3",
        name: "Type Hints, `@dataclass`, & Modular Imports (`__init__.py`)",
        usedInPhase: "Phase 0–1",
        estTime: "40 min",
        level: "Core Foundation",
        whyItMatters: "Makes Python safe, readable, and interview-grade instead of messy scripting.",
        cppBridge: "`@dataclass` works just like a C++ `struct` with automatic constructor.",
        stopRule: "Stop once you understand `str | None`, `list[float]`, and importing from `app.services`."
      },
      {
        id: "sk-py-4",
        name: "`async` / `await` Basics for I/O-Bound Code",
        usedInPhase: "Phase 1 & 4",
        estTime: "45 min",
        level: "Backend & Systems",
        whyItMatters: "LLM API calls take 1–3 seconds of network waiting—`async` lets FastAPI handle hundreds of users concurrently instead of blocking.",
        cppBridge: "Cooperative concurrency on an event loop—no manual mutex/thread headaches for network I/O.",
        stopRule: "Stop once you know WHEN to use `async def` (network/DB waits) vs normal `def` (CPU math)."
      },
      {
        id: "sk-py-5",
        name: "Environment Variables (`.env`) & Error Handling (`try/except`)",
        usedInPhase: "Phase 0–1",
        estTime: "30 min",
        level: "Core Foundation",
        whyItMatters: "Protects API keys and keeps your server alive when an external AI API times out or returns 429.",
        stopRule: "Stop once you can load keys with `pydantic-settings` and catch specific exceptions."
      }
    ]
  },
  {
    id: "pillar-git",
    title: "2. Git, GitHub & Developer Workflow",
    tagline: "Save checkpoints, ship clean repos, never leak a secret",
    iconName: "GitBranch",
    skills: [
      {
        id: "sk-git-1",
        name: "`git init`, `status`, `add`, `commit`, `push`, `pull`",
        usedInPhase: "Phase 0+",
        estTime: "30 min",
        level: "Core Foundation",
        whyItMatters: "Every company on Earth uses Git daily—and committing after every green chunk saves you from breaking working code.",
        stopRule: "Stop once you can push a commit cleanly and inspect `git diff`."
      },
      {
        id: "sk-git-2",
        name: "Branches (`git checkout -b`) & Safe Rollbacks",
        usedInPhase: "Phase 1+",
        estTime: "30 min",
        level: "Core Foundation",
        whyItMatters: "Build risky new features (like FAISS or ML Router) on a branch so `main` always stays working!",
        stopRule: "Stop once you can create a feature branch, merge it to `main`, and undo an uncommitted mistake."
      },
      {
        id: "sk-git-3",
        name: "`.gitignore` Hygiene & Secret Safety",
        usedInPhase: "Phase 0",
        estTime: "15 min",
        level: "Core Foundation",
        whyItMatters: "Leaking an API key on a public GitHub repo gets bots burning your quota in minutes.",
        stopRule: "Stop once `.env`, `.venv/`, `__pycache__/` are always ignored in every repo you create."
      },
      {
        id: "sk-git-4",
        name: "Unit Testing with `pytest` & FastAPI `TestClient`",
        usedInPhase: "Phase 1–5",
        estTime: "45 min",
        level: "Backend & Systems",
        whyItMatters: "Tests prove your code actually works and separate real engineers from tutorial copiers.",
        stopRule: "Stop once you can write `test_*.py` functions with `assert` and run `pytest -v`."
      }
    ]
  },
  {
    id: "pillar-backend",
    title: "3. Backend APIs & FastAPI",
    tagline: "Build fast, typed, production-grade HTTP microservices",
    iconName: "Server",
    skills: [
      {
        id: "sk-be-1",
        name: "HTTP Essentials (GET/POST, JSON, Status Codes 200/400/422/429/500)",
        usedInPhase: "Phase 1",
        estTime: "35 min",
        level: "Backend & Systems",
        whyItMatters: "The universal language of web backends—asked in virtually every SWE internship interview.",
        stopRule: "Stop once you know what 200, 201, 400, 401, 404, 422, 429, and 500 mean."
      },
      {
        id: "sk-be-2",
        name: "FastAPI Routes, Lifespan Startup Hooks & Swagger `/docs`",
        usedInPhase: "Phase 1–3",
        estTime: "60 min",
        level: "Backend & Systems",
        whyItMatters: "FastAPI is the #1 Python framework for AI/ML backends globally; lifespan hooks load heavy models ONCE at startup.",
        stopRule: "Stop once you have `/health`, `/ask`, and `/metrics` running cleanly with a startup hook."
      },
      {
        id: "sk-be-3",
        name: "Pydantic v2 Data Validation & Settings",
        usedInPhase: "Phase 1",
        estTime: "40 min",
        level: "Backend & Systems",
        whyItMatters: "Automatically enforces clean API contracts and prevents bad inputs from crashing your ML pipeline.",
        stopRule: "Stop once you can define `BaseModel` with `Field(min_length=1, max_length=8000)`."
      },
      {
        id: "sk-be-4",
        name: "Middleware, Rate Limiting & CORS",
        usedInPhase: "Phase 1 & 5",
        estTime: "35 min",
        level: "Backend & Systems",
        whyItMatters: "Protects your live public demo from spam and lets your frontend talk cleanly to your API.",
        stopRule: "Stop once you understand how middleware wraps every request and why CORS exists."
      },
      {
        id: "sk-be-5",
        name: "LLM SDK Integration (`google-genai`), Timeouts & Exponential Backoff",
        usedInPhase: "Phase 1",
        estTime: "45 min",
        level: "Backend & Systems",
        whyItMatters: "External APIs fail and rate-limit all the time—production systems handle retries gracefully.",
        stopRule: "Stop once you can call two Gemini tiers behind a clean interface and simulate failures in tests."
      }
    ]
  },
  {
    id: "pillar-vectors",
    title: "4. Embeddings, Vector Search & Caching",
    tagline: "The exact math & systems behind semantic caching and modern RAG",
    iconName: "Layers",
    skills: [
      {
        id: "sk-vec-1",
        name: "Text Embeddings Intuition (`all-MiniLM-L6-v2`)",
        usedInPhase: "Phase 2",
        estTime: "45 min",
        level: "Data & ML",
        whyItMatters: "Core building block of Semantic Caching, RAG, Recommendation Engines, and Search.",
        stopRule: "Stop once you can explain how a sentence becomes a 384-float vector and why local MiniLM beats paid API embeddings for cache speed."
      },
      {
        id: "sk-vec-2",
        name: "Cosine Similarity, Dot Product & L2 Normalization",
        usedInPhase: "Phase 2",
        estTime: "30 min",
        level: "Data & ML",
        whyItMatters: "Favorite interview question! L2-normalizing vectors makes cosine similarity equal to a super-fast dot product.",
        cppBridge: "Pure linear algebra: `cos(theta) = (A · B) / (||A|| * ||B||)`. Normalize once so denominator = 1!",
        stopRule: "Stop once you can write cosine similarity from scratch in 3 lines of NumPy."
      },
      {
        id: "sk-vec-3",
        name: "FAISS (`IndexFlatIP`) vs Approximate Search (HNSW / IVF) vs Redis/pgvector",
        usedInPhase: "Phase 2",
        estTime: "50 min",
        level: "Backend & Systems",
        whyItMatters: "Knowing WHEN exact search (`IndexFlatIP`, up to ~100k vectors) is enough vs when to upgrade to HNSW or Redis Vector wins system design rounds.",
        stopRule: "Stop once you can insert/query FAISS in <15ms and explain how you'd scale past 1M vectors."
      },
      {
        id: "sk-vec-4",
        name: "Cache-Aside Pattern, TTL & LRU Eviction",
        usedInPhase: "Phase 2",
        estTime: "35 min",
        level: "Backend & Systems",
        whyItMatters: "Fundamental caching architecture used at every tech company (plus connects directly to LeetCode LRU Cache!).",
        stopRule: "Stop once you can trace a Cache Hit, Cache Miss, TTL expiry, and eviction step-by-step."
      },
      {
        id: "sk-vec-5",
        name: "Solving Semantic Collisions (Precision vs Recall & Guardrails)",
        usedInPhase: "Phase 2",
        estTime: "50 min",
        level: "Data & ML",
        whyItMatters: "Your standout differentiator! Almost no student thinks about false-positive semantic hits ('cancel order' vs 'cancel subscription').",
        stopRule: "Stop once your 20-trap adversarial suite passes with <1% false positives."
      }
    ]
  },
  {
    id: "pillar-ml",
    title: "5. Applied Machine Learning (Google Colab GPU)",
    tagline: "Real data, real training, real metrics—zero Kaggle-tutorial fluff",
    iconName: "Brain",
    skills: [
      {
        id: "sk-ml-1",
        name: "Google Colab GPU Workflow & Hugging Face `datasets`",
        usedInPhase: "Phase 3",
        estTime: "35 min",
        level: "Data & ML",
        whyItMatters: "Lets you leverage your Google AI Pro cloud GPUs without needing an expensive local GPU.",
        stopRule: "Stop once you can enable a GPU runtime, load a Hugging Face dataset, and save Parquet files."
      },
      {
        id: "sk-ml-2",
        name: "Pandas & NumPy Data Cleaning + Deduplication",
        usedInPhase: "Phase 3",
        estTime: "60 min",
        level: "Data & ML",
        whyItMatters: "80% of real ML engineering is clean data—messy duplicates silently ruin models.",
        stopRule: "Stop once you can inspect shapes, drop nulls/duplicates, and check class counts in Pandas."
      },
      {
        id: "sk-ml-3",
        name: "Stratified Train / Validation / Test Splits & Preventing Data Leakage",
        usedInPhase: "Phase 3",
        estTime: "40 min",
        level: "Data & ML",
        whyItMatters: "#1 concept ML interviewers test to filter out beginners from real practitioners.",
        stopRule: "Stop once you can explain WHY we need a separate Validation set and 3 ways data leakage happens."
      },
      {
        id: "sk-ml-4",
        name: "Supervised Classification: Logistic Regression & XGBoost",
        usedInPhase: "Phase 3",
        estTime: "60 min",
        level: "Data & ML",
        whyItMatters: "Logistic Regression + XGBoost solve a massive share of real production ML problems at sub-5ms CPU latency.",
        stopRule: "Stop once you can train both in Scikit-learn/XGBoost and compare them on a validation set."
      },
      {
        id: "sk-ml-5",
        name: "Evaluation Metrics: Confusion Matrix, Precision, Recall, F1 & ROC-AUC",
        usedInPhase: "Phase 3",
        estTime: "50 min",
        level: "Data & ML",
        whyItMatters: "Accuracy alone lies on imbalanced or asymmetric-cost problems—knowing why Hard-class Recall matters makes you sound like a pro.",
        stopRule: "Stop once you can read a Confusion Matrix and explain Precision vs Recall in plain English."
      },
      {
        id: "sk-ml-6",
        name: "Fine-Tuning a Compact Transformer (`DistilBERT`) on Colab GPU",
        usedInPhase: "Phase 3",
        estTime: "60 min",
        level: "Data & ML",
        whyItMatters: "Gives you genuine hands-on PyTorch / Hugging Face fine-tuning experience AND a real latency-vs-accuracy trade-off study!",
        stopRule: "Stop once you finish 1 fine-tuning run on Colab GPU and compare its F1 + CPU ms against XGBoost."
      },
      {
        id: "sk-ml-7",
        name: "Model Serialization (`joblib`) & Avoiding Training-Serving Skew",
        usedInPhase: "Phase 3",
        estTime: "30 min",
        level: "Production & Cloud",
        whyItMatters: "Bridging a Colab notebook into a live FastAPI server using shared feature code is pure ML Engineering.",
        stopRule: "Stop once your FastAPI server produces identical probability scores to Colab for the same prompt."
      }
    ]
  },
  {
    id: "pillar-data-obs",
    title: "6. SQL, Telemetry & Observability",
    tagline: "Measure everything—because unmeasured systems can't be improved",
    iconName: "Database",
    skills: [
      {
        id: "sk-sql-1",
        name: "SQL Essentials (`CREATE TABLE`, `INSERT`, `SELECT`, `WHERE`, `GROUP BY`, Indexes)",
        usedInPhase: "Phase 1 & CSE Minor",
        estTime: "60 min",
        level: "Core Foundation",
        whyItMatters: "Every Backend, Data, and AI role asks SQL—plus it directly helps your CSE Minor DBMS course!",
        stopRule: "Stop once you can query aggregate metrics (`COUNT`, `AVG`, `SUM`) grouped by `model_used`."
      },
      {
        id: "sk-sql-2",
        name: "SQLite / PostgreSQL & Parameterized Queries",
        usedInPhase: "Phase 1",
        estTime: "35 min",
        level: "Backend & Systems",
        whyItMatters: "Zero-setup SQLite locally, same SQL concepts scale directly to PostgreSQL in production.",
        stopRule: "Stop once all DB writes use `?` placeholders and you know why SQL injection happens."
      },
      {
        id: "sk-sql-3",
        name: "Tail Latency Metrics: Why p95 & p99 Beat Averages",
        usedInPhase: "Phase 1 & 4",
        estTime: "25 min",
        level: "Backend & Systems",
        whyItMatters: "An average of 200ms can hide 1 in 20 users waiting 4 seconds! Foreign tech companies LOVE candidates who speak in p50/p95.",
        stopRule: "Stop once you can explain p95 latency in 1 sentence and compute it from your DB logs."
      },
      {
        id: "sk-sql-4",
        name: "Interactive Dashboards with Streamlit & Plotly",
        usedInPhase: "Phase 5",
        estTime: "50 min",
        level: "Backend & Systems",
        whyItMatters: "Lets you turn backend JSON metrics into a live, clickable portfolio demo in hours instead of weeks.",
        stopRule: "Stop once your dashboard fetches `/metrics` + `/ask` and updates charts live."
      }
    ]
  },
  {
    id: "pillar-eval",
    title: "7. Benchmarking & AI Evaluation",
    tagline: "Prove your engineering claims with rigorous, honest experiments",
    iconName: "BarChart3",
    skills: [
      {
        id: "sk-ev-1",
        name: "Designing Realistic A/B Baselines & Held-Out Workloads",
        usedInPhase: "Phase 4",
        estTime: "35 min",
        level: "Data & ML",
        whyItMatters: "Saying '47% cheaper' means nothing unless you specify the exact baseline ('vs always-Flagship on 500 unseen mixed queries').",
        stopRule: "Stop once your benchmark script runs both Baseline and Gateway cleanly on the same 500 queries."
      },
      {
        id: "sk-ev-2",
        name: "Async Load Replay with `httpx.AsyncClient`",
        usedInPhase: "Phase 4",
        estTime: "30 min",
        level: "Backend & Systems",
        whyItMatters: "Tests your FastAPI server under realistic automated traffic instead of clicking Swagger 5 times.",
        stopRule: "Stop once your replay script logs all 500 responses into `results.json`."
      },
      {
        id: "sk-ev-3",
        name: "LLM-as-a-Judge & Position-Bias Mitigation",
        usedInPhase: "Phase 4",
        estTime: "40 min",
        level: "Data & ML",
        whyItMatters: "Industry-standard way AI teams evaluate free-text answers in 2026–2027 without manually grading 500 responses.",
        stopRule: "Stop once you can explain why randomizing A/B order prevents position bias."
      }
    ]
  },
  {
    id: "pillar-prod",
    title: "8. Docker, CI/CD, Cloud & System Design",
    tagline: "The final 20% that makes foreign tech recruiters take you seriously",
    iconName: "Cloud",
    skills: [
      {
        id: "sk-pr-1",
        name: "Docker (`Dockerfile`, `.dockerignore`, Images vs Containers)",
        usedInPhase: "Phase 5",
        estTime: "60 min",
        level: "Production & Cloud",
        whyItMatters: "Standard unit of deployment across almost every modern tech company worldwide.",
        stopRule: "Stop once you can build your gateway image and explain why `.dockerignore` + slim images matter."
      },
      {
        id: "sk-pr-2",
        name: "Multi-Container Orchestration with `docker-compose.yml`",
        usedInPhase: "Phase 5",
        estTime: "40 min",
        level: "Production & Cloud",
        whyItMatters: "Lets any recruiter spin up your entire Gateway + Dashboard with ONE command: `docker compose up`.",
        stopRule: "Stop once both services talk over the Compose network and pass healthchecks."
      },
      {
        id: "sk-pr-3",
        name: "CI/CD Pipelines with GitHub Actions",
        usedInPhase: "Phase 5",
        estTime: "35 min",
        level: "Production & Cloud",
        whyItMatters: "Automated testing on every git push shows true software engineering maturity.",
        stopRule: "Stop once `.github/workflows/ci.yml` runs `pytest` green on every push."
      },
      {
        id: "sk-pr-4",
        name: "Cloud Deployment & Secret Management (Render / Cloud Run / Vercel)",
        usedInPhase: "Phase 5",
        estTime: "45 min",
        level: "Production & Cloud",
        whyItMatters: "Shipping a real public HTTPS URL proves you can take code from localhost to production.",
        stopRule: "Stop once your live URL works from an incognito phone browser."
      },
      {
        id: "sk-pr-5",
        name: "Scaling Story (1 Server → 10,000 RPS System Design)",
        usedInPhase: "Phase 6",
        estTime: "45 min",
        level: "Production & Cloud",
        whyItMatters: "Interviewers ALWAYS ask 'How would you scale this if 10,000 users hit it at once?'",
        stopRule: "Stop once you can explain: Stateless FastAPI replicas + Shared Redis Vector/HNSW cache + ONNX/batched embeddings + Async telemetry queue (Kafka/SQS)."
      }
    ]
  }
];

export const ALL_SKILLS = SKILL_PILLARS.flatMap((p) => p.skills);
