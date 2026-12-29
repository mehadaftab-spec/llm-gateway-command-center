import type { ProjectPhase } from "@/types/tracker";

export const PROJECT_PHASES: ProjectPhase[] = [
  {
    id: "phase-0",
    number: "00",
    title: "Machine Setup & Developer Foundations",
    subtitle: "Zero to a clean Python + Git workspace on Windows",
    goal: "Get Python 3.12, Git, VS Code, a virtual environment, and your GitHub repo running with zero friction.",
    weekTarget: "Days 1–3",
    accentColor: "sky",
    chunks: [
      {
        id: "p0-1",
        phaseId: "phase-0",
        order: 1,
        title: "Install Python 3.12, Git & VS Code on Windows",
        estMinutes: 30,
        difficulty: "Beginner",
        whatIsImplemented:
          "Your local developer toolkit: Python runtime, Git version control, and VS Code editor properly registered in Windows PATH.",
        beginnerExplanation:
          "Before writing any AI or backend code, your laptop needs Python (to run code) and Git (to save checkpoints of your code like game save-files). Right now Windows only has a fake Store shortcut for Python—installing the real Python 3.12 fixes that permanently.",
        cppAnalogy:
          "Installing Python + pip is like installing g++/MinGW for C++, except Python runs directly without a manual compile step.",
        skillsToLearn: ["Windows PowerShell basics", "PATH environment variable", "Checking CLI versions"],
        miniSteps: [
          "Open Windows PowerShell as normal user and run: winget install Python.Python.3.12",
          "Run: winget install Git.Git (keep default options).",
          "Close PowerShell completely and open a NEW PowerShell window so PATH refreshes.",
          "Configure your Git identity once: git config --global user.name \"Your Name\" and git config --global user.email \"your@email.com\"."
        ],
        verifyCommand: "python --version; pip --version; git --version",
        commonPitfall:
          "If `python --version` still opens the Microsoft Store, search 'App execution aliases' in Windows Settings and turn OFF python.exe and python3.exe.",
        architectureSpec:
          "Reproducible local dev workstation on Python 3.12+ with isolated runtime tooling and authenticated Git CLI.",
        buzzwords: ["Python 3.12", "CLI Tooling", "PATH Resolution", "Git Identity", "Reproducible Dev Env"],
        acceptanceCriteria: [
          "`python --version` outputs Python 3.12.x without launching Microsoft Store",
          "`pip --version` resolves to the 3.12 site-packages path",
          "`git --version` and `git config --list` show valid user.name and user.email"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Help me verify and finish setting up Python 3.12, pip, and Git on Windows PowerShell. Run version checks, diagnose any Windows App Execution Alias conflicts, and confirm my git user.name and user.email are configured cleanly."
      },
      {
        id: "p0-2",
        phaseId: "phase-0",
        order: 2,
        title: "Python-for-C++ Devs & Virtual Environment (venv)",
        estMinutes: 45,
        difficulty: "Beginner",
        whatIsImplemented:
          "An isolated Python virtual environment (`.venv`) and a 30-line warm-up script translating your C++ DSA knowledge into clean Python.",
        beginnerExplanation:
          "Never install project packages globally on your laptop—they conflict across projects! A virtual environment (`.venv`) is a clean bubble just for THIS project. Since you already know C++, you'll also practice Python's equivalents of `vector`, `unordered_map`, and `struct`.",
        cppAnalogy:
          "`list` = `std::vector`, `dict` = `std::unordered_map`, `@dataclass` = `struct`, `def` = function, indentation replaces `{ }` braces.",
        skillsToLearn: ["Python venv & pip", "Python dicts, lists & type hints", "Dataclasses & f-strings"],
        miniSteps: [
          "Create your project folder `smart-llm-gateway` and enter it.",
          "Create a virtual environment: python -m venv .venv",
          "Activate it in PowerShell: .\\.venv\\Scripts\\Activate.ps1 (you should see `(.venv)` at the start of your prompt).",
          "Write a tiny `warmup.py` practicing a typed `@dataclass`, a `dict` lookup, and a `try/except` block."
        ],
        verifyCommand: "python -c \"import sys; print(sys.prefix)\"  # Should point to .venv",
        commonPitfall:
          "PowerShell may block Activate.ps1 the first time. Fix once with: Set-ExecutionPolicy -Scope CurrentUser RemoteSigned",
        architectureSpec:
          "Isolated `.venv` dependency sandbox with strict PEP 484 type hints and pinned dependency workflow.",
        buzzwords: ["venv Isolation", "PEP 484 Type Hints", "Dataclasses", "Dependency Hygiene", "requirements.txt"],
        acceptanceCriteria: [
          "Virtual environment `.venv` activates cleanly and is listed in `.gitignore`",
          "`sys.executable` resolves inside `.venv`",
          "Warmup script uses type annotations and passes without errors"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Create a clean Python 3.12 virtual environment `.venv` inside `smart-llm-gateway`, explain what each command does using C++ analogies, and write a short 30-line typed Python warmup script demonstrating dataclasses, dicts, list comprehensions, and async/await so I can review it before building the gateway."
      },
      {
        id: "p0-3",
        phaseId: "phase-0",
        order: 3,
        title: "GitHub Repo, Clean Folder Layout & Safe `.env` Keys",
        estMinutes: 35,
        difficulty: "Beginner",
        whatIsImplemented:
          "Your public `smart-llm-gateway` GitHub repo with professional modular folders (`app/`, `ml/`, `benchmarks/`, `tests/`), `.gitignore`, and a free Gemini API key safely stored in `.env`.",
        beginnerExplanation:
          "Recruiters judge your GitHub repo in the first 10 seconds by its folder cleanliness. And NEVER push API keys to GitHub—putting `.env` inside `.gitignore` keeps your secret Gemini API key safe on your laptop while `.env.example` shows others what keys are needed.",
        cppAnalogy:
          "Splitting code into `app/`, `ml/`, `tests/` is just like separating `.h` headers, `.cpp` modules, and unit tests in a clean C++ project.",
        skillsToLearn: ["Git init / add / commit / push", "`.gitignore` & secret hygiene", "`.env` environment variables"],
        miniSteps: [
          "Get a free Gemini API key from aistudio.google.com/apikey.",
          "Create `.env` with `GEMINI_API_KEY=your_key_here` and `.env.example` with `GEMINI_API_KEY=`.",
          "Add `.env`, `.venv/`, `__pycache__/`, and `*.db` to `.gitignore`.",
          "Initialize Git, create a new GitHub repo `smart-llm-gateway`, and make your very first commit!"
        ],
        verifyCommand: "git status  # Confirm .env and .venv are NOT listed as untracked",
        commonPitfall:
          "Accidentally committing `.env` to GitHub! Always check `git status` BEFORE running `git add .`.",
        architectureSpec:
          "Modular production repository layout (`app/core`, `app/services`, `ml/`, `benchmarks/`, `tests/`) with 12-Factor environment configuration and secret scanning hygiene.",
        buzzwords: ["12-Factor Config", "Secret Hygiene", "Modular Monolith", "Conventional Commits", "Pydantic Settings"],
        acceptanceCriteria: [
          "Repository initialized with clean `app/`, `ml/`, `benchmarks/`, `tests/` layout",
          "`.env` is gitignored and `.env.example` documents all required env vars",
          "Settings loaded via `pydantic-settings` with explicit defaults and mock-mode toggle",
          "Initial commit pushed to `main` on GitHub"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Scaffold the `smart-llm-gateway` project structure (`app/api`, `app/core`, `app/services`, `ml`, `benchmarks`, `tests`), add a strict `.gitignore`, `.env.example`, `requirements.txt`, and `app/core/config.py` using `pydantic-settings` (including a `MOCK_LLM=true` toggle for free offline testing). Verify `.env` is ignored before committing."
      }
    ]
  },
  {
    id: "phase-1",
    number: "01",
    title: "Core FastAPI Gateway + Cost & Latency Telemetry",
    subtitle: "Build a real backend API server that tracks every millisecond and rupee/cent",
    goal: "Create an async FastAPI gateway with `/ask`, dual-tier Gemini routing (plus offline mock mode), exact token/cost accounting, and SQLite telemetry logging.",
    weekTarget: "Days 4–8",
    accentColor: "indigo",
    chunks: [
      {
        id: "p1-1",
        phaseId: "phase-1",
        order: 4,
        title: "Your First FastAPI Server (`/health` & `/ask`)",
        estMinutes: 45,
        difficulty: "Beginner",
        whatIsImplemented:
          "A live local REST API server built with FastAPI + Pydantic input/output validation and auto-generated Swagger UI docs at `/docs`.",
        beginnerExplanation:
          "FastAPI turns normal Python functions into web API endpoints! When someone sends a JSON question to `POST /ask`, FastAPI automatically checks that the JSON is valid (using Pydantic), runs your function, and returns clean JSON. Best part: visit `/docs` in your browser to test your API visually without writing any frontend yet!",
        cppAnalogy:
          "Pydantic `BaseModel` is like a strict C++ `struct` that automatically validates incoming JSON types and throws a neat 422 error if a field is missing.",
        skillsToLearn: ["HTTP GET vs POST", "FastAPI routes & Uvicorn", "Pydantic v2 request/response schemas"],
        miniSteps: [
          "Install `fastapi` and `uvicorn` inside your `.venv`.",
          "Create `app/schemas.py` with `AskRequest(prompt: str, max_tokens: int = 512)` and `AskResponse`.",
          "Create `app/main.py` with `GET /health` and `POST /ask` returning a placeholder response.",
          "Run `uvicorn app.main:app --reload` and open `http://127.0.0.1:8000/docs` in your browser!"
        ],
        verifyCommand: "uvicorn app.main:app --reload  # Then test POST /ask at /docs",
        commonPitfall:
          "Forgetting to activate `.venv` before running `uvicorn` causes 'uvicorn not recognized'. Always check for `(.venv)` in your terminal.",
        architectureSpec:
          "Async ASGI FastAPI microservice with strict Pydantic v2 DTO contracts, structured error handlers, request IDs, and OpenAPI 3.1 auto-docs.",
        buzzwords: ["ASGI / Uvicorn", "FastAPI", "Pydantic v2 DTOs", "OpenAPI / Swagger", "Async I/O", "Request Correlation ID"],
        acceptanceCriteria: [
          "`GET /health` returns `{status: 'ok', version, uptime_s}` in <5ms",
          "`POST /ask` validates non-empty prompt (1–8000 chars) via Pydantic v2",
          "Every response includes `request_id`, `model_used`, `cache_hit`, `latency_ms`, and `estimated_cost_usd`",
          "Zero unhandled 500s on malformed payloads"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Implement Chunk 1.1 of `smart-llm-gateway`: create `app/schemas.py` (strict Pydantic v2 `AskRequest`, `AskResponse`, `HealthResponse`) and `app/main.py` with async `GET /health` and `POST /ask` plus a request-ID middleware. Include clean type hints and a quick unit test using FastAPI's `TestClient`."
      },
      {
        id: "p1-2",
        phaseId: "phase-1",
        order: 5,
        title: "Dual-Tier Gemini Client + Free Offline Mock Mode",
        estMinutes: 50,
        difficulty: "Beginner",
        whatIsImplemented:
          "A clean LLM provider client supporting two model tiers (`cheap`: Gemini Flash-Lite vs `flagship`: Gemini Pro) PLUS a realistic Mock Mode so you never burn API quota during testing.",
        beginnerExplanation:
          "Our whole project saves money by sending easy questions to a cheap/fast model and hard questions to a smart/expensive model. Building a `MockProvider` right now means you can test 1,000 requests for FREE while coding, then flip one `.env` switch (`MOCK_LLM=false`) to call the real Gemini API!",
        cppAnalogy:
          "Use a Python Protocol / Abstract Base Class (`LLMProvider`) with two implementations (`GeminiProvider` and `MockProvider`)—exactly like a C++ virtual interface / polymorphism!",
        skillsToLearn: ["Official `google-genai` Python SDK", "Interface / Strategy pattern", "Timeouts & clean retries"],
        miniSteps: [
          "Install `google-genai` and `python-dotenv`.",
          "Create `app/services/llm_client.py` with a common `LLMResult` dataclass (`text`, `input_tokens`, `output_tokens`, `model`).",
          "Implement `GeminiClient` calling `gemini-2.5-flash-lite` (tier=cheap) and `gemini-2.5-pro` (tier=flagship).",
          "Implement `MockLLMClient` simulating realistic latencies (350ms for cheap, 1400ms for flagship) so tests work offline."
        ],
        verifyCommand: "pytest tests/test_llm_client.py -v",
        commonPitfall:
          "Using the old deprecated `google-generativeai` package instead of the official modern `google-genai` SDK (`from google import genai`).",
        architectureSpec:
          "Pluggable `LLMProvider` abstraction supporting dual-tier Gemini (`flash-lite` vs `pro`), bounded timeouts, exponential-backoff retries on 429/503, and deterministic mock fallback.",
        buzzwords: ["Strategy Pattern", "google-genai SDK", "Model Tiering", "Exponential Backoff", "Graceful Fallback", "Circuit Breaker"],
        acceptanceCriteria: [
          "Abstract `LLMProvider` interface decouples gateway routes from vendor SDK",
          "Supports `tier='cheap'` and `tier='flagship'` with per-tier configurable model IDs",
          "Automatic retry with jitter on transient HTTP 429/503 errors + fallback from flagship to cheap if configured",
          "`MOCK_LLM=true` mode produces deterministic token counts and realistic latency simulation"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Implement Chunk 1.2: build `app/services/llm_client.py` using the modern `google-genai` SDK behind a clean `LLMProvider` protocol with two tiers (`cheap`: `gemini-2.5-flash-lite`, `flagship`: `gemini-2.5-pro`), bounded timeouts, exponential backoff on 429/5xx, and a `MockLLMProvider` toggled via `MOCK_LLM`. Wire it into `/ask` and write pytest unit tests."
      },
      {
        id: "p1-3",
        phaseId: "phase-1",
        order: 6,
        title: "Exact Token Pricing Calculator & High-Precision Latency Timer",
        estMinutes: 40,
        difficulty: "Beginner",
        whatIsImplemented:
          "A pricing & timing module that measures exact end-to-end latency in milliseconds and computes both actual cost AND 'baseline cost' (what you WOULD have paid using only the flagship model).",
        beginnerExplanation:
          "To prove your gateway saves money, every request needs two numbers: (1) Actual Cost (e.g., $0.0001 on Flash-Lite or $0 on Cache Hit), and (2) Baseline Cost (what Pro would have cost). Subtracting them gives exact `dollars_saved` on every single call!",
        cppAnalogy:
          "`time.perf_counter()` in Python is identical to `std::chrono::steady_clock::now()` in C++—monotonic and immune to system clock jumps.",
        skillsToLearn: ["Token-based LLM pricing math", "Monotonic timers (`perf_counter`)", "Counterfactual savings calculation"],
        miniSteps: [
          "Create `app/services/pricing.py` with a pricing table per 1M input/output tokens for each model.",
          "Write `compute_cost(model, input_tokens, output_tokens)` and `compute_savings(actual_cost, baseline_cost)`.",
          "Wrap `/ask` execution with `time.perf_counter()` to record exact `latency_ms` and `routing_overhead_ms`.",
          "Return `actual_cost_usd`, `baseline_cost_usd`, and `saved_usd` in every `/ask` JSON response."
        ],
        verifyCommand: "pytest tests/test_pricing.py -v",
        commonPitfall:
          "Using `time.time()` instead of `time.perf_counter()` for measuring durations—always use monotonic timers so latency is never negative.",
        architectureSpec:
          "Config-driven per-million-token pricing registry with counterfactual baseline savings calculation and sub-millisecond stage-level timing breakdown (`cache_ms`, `router_ms`, `llm_ms`, `total_ms`).",
        buzzwords: ["Unit Economics", "Counterfactual Baseline", "Monotonic Clock", "Stage-Level Telemetry", "Token Accounting"],
        acceptanceCriteria: [
          "Pricing table externalized in config (per-1M input & output token rates)",
          "Every response breaks down `cache_ms`, `router_ms`, `llm_ms`, and `total_ms`",
          "Computes `baseline_cost_usd` (flagship equivalent) and `cost_saved_usd` accurately to 6 decimal places",
          "100% unit test coverage on pricing edge cases (0 tokens, cache hits)"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Implement Chunk 1.3: create `app/services/pricing.py` with a config-driven per-1M token pricing registry and counterfactual savings calculator (`actual_cost_usd`, `baseline_cost_usd`, `saved_usd`). Instrument `/ask` with `time.perf_counter()` to return granular stage timings (`cache_ms`, `router_ms`, `llm_ms`, `total_ms`). Add unit tests."
      },
      {
        id: "p1-4",
        phaseId: "phase-1",
        order: 7,
        title: "SQLite Request Logger & `/metrics` Summary Endpoint",
        estMinutes: 50,
        difficulty: "Beginner",
        whatIsImplemented:
          "A lightweight SQLite database logging every gateway request + a `GET /metrics` endpoint returning live Cache Hit Rate, Total Savings, Average Latency, and **p95 Latency**.",
        beginnerExplanation:
          "SQLite is a real SQL database stored in a single file (`gateway.db`)—zero installation needed! Storing every request lets us answer real engineering questions like: 'What is our p95 latency?' (meaning 95% of users got a response faster than X ms—companies care way more about p95 than average!).",
        cppAnalogy:
          "Computing p95 latency is literally sorting an array of latencies and grabbing index `int(0.95 * (n - 1))`—pure DSA applied to real systems!",
        skillsToLearn: ["Basic SQL (CREATE TABLE, INSERT, SELECT)", "SQLite in Python", "p50 vs p95 latency math"],
        miniSteps: [
          "Create `app/services/telemetry.py` that initializes a `requests_log` SQLite table on app startup.",
          "Log every `/ask` call (timestamp, prompt hash, route decision, cache_hit, latencies, costs, similarity score).",
          "Build `GET /metrics` returning total requests, cache hit %, tier split %, total saved ($), p50 and p95 latency.",
          "Send 5 test requests via `/docs` and inspect `GET /metrics`!"
        ],
        verifyCommand: "curl http://127.0.0.1:8000/metrics",
        commonPitfall:
          "Never store raw sensitive user prompts unhashed if unnecessary, and always use parameterized SQL queries (`?`)—never string-format user text into SQL (SQL injection!).",
        architectureSpec:
          "Async SQLite telemetry repository (`aiosqlite`) with indexed timestamp/route columns, parameterized queries, and real-time percentile aggregation (`p50`, `p95`, `p99`, hit rate, cost reduction %).",
        buzzwords: ["SQLite / aiosqlite", "Parameterized SQL", "p50 / p95 / p99 Latency", "Observability API", "Indexed Telemetry"],
        acceptanceCriteria: [
          "Database auto-initializes schema cleanly on FastAPI lifespan startup",
          "All writes use parameterized SQL (zero SQL injection risk) and never crash the main `/ask` response",
          "`GET /metrics` computes accurate p50/p95 latency, cache hit rate, model tier distribution, and cumulative cost savings",
          "`GET /logs?limit=50` returns recent decisions for dashboard display"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Implement Chunk 1.4: build an async SQLite telemetry store (`app/services/telemetry.py`) initialized via FastAPI lifespan hooks, logging every `/ask` request safely with parameterized SQL. Expose `GET /metrics` (total requests, cache hit rate, tier breakdown, p50/p95 latency, cumulative USD savings) and `GET /logs?limit=50`. Add integration tests."
      }
    ]
  },
  {
    id: "phase-2",
    number: "02",
    title: "Semantic Cache & The 'Near-Duplicate Trap'",
    subtitle: "Answer paraphrased questions in <50ms for $0—without returning wrong answers",
    goal: "Add local sentence embeddings, FAISS cosine similarity lookup, TTL eviction, and an intent/entity guardrail that prevents false-positive cache collisions.",
    weekTarget: "Days 9–14",
    accentColor: "cyan",
    chunks: [
      {
        id: "p2-1",
        phaseId: "phase-2",
        order: 8,
        title: "Sentence Embeddings Setup (`all-MiniLM-L6-v2`)",
        estMinutes: 45,
        difficulty: "Beginner",
        whatIsImplemented:
          "A fast local embedding service that converts any English prompt into a normalized 384-dimensional meaning vector in ~10ms on CPU (zero API cost!).",
        beginnerExplanation:
          "An embedding turns text into coordinates in space. Sentences with similar meaning land close together: 'How do I reset my password?' and 'Forgot password, how to change it?' end up at ~0.91 cosine similarity, while 'Best pizza recipe' is at ~0.05. We use a tiny 80MB local model so embedding is completely FREE and fast!",
        cppAnalogy:
          "An embedding is just a `std::vector<float>` of length 384. When L2-normalized (length = 1), cosine similarity is literally a dot product `sum(a[i] * b[i])`!",
        skillsToLearn: ["What text embeddings are", "Cosine similarity & L2 normalization", "`sentence-transformers` basics"],
        miniSteps: [
          "Install `sentence-transformers` and `numpy` in `.venv`.",
          "Create `app/services/embedder.py` loading `all-MiniLM-L6-v2` once at startup (singleton—never reload per request!).",
          "L2-normalize output vectors so inner product equals exact cosine similarity.",
          "Write a quick test script printing similarity between 3 pairs: exact paraphrase, unrelated topic, and a near-duplicate trap!"
        ],
        verifyCommand: "pytest tests/test_embedder.py -v",
        commonPitfall:
          "Loading the embedding model inside the `/ask` endpoint! That reloads 80MB on every request (3+ seconds). Always load ONCE at app startup.",
        architectureSpec:
          "Singleton CPU-optimized dense embedding service (`all-MiniLM-L6-v2`, 384-dim, L2-normalized float32 vectors) warmed up during FastAPI lifespan startup.",
        buzzwords: ["Dense Embeddings", "all-MiniLM-L6-v2", "L2 Normalization", "Cosine Similarity", "Singleton Warmup", "NumPy float32"],
        acceptanceCriteria: [
          "Model loads once at startup (zero per-request cold load)",
          "Outputs contiguous `np.float32` L2-normalized 384-dim vectors (`||v||_2 == 1.0`)",
          "Single-query encoding completes in <30ms on CPU after warmup",
          "Unit test verifies paraphrase similarity > 0.80 and unrelated similarity < 0.25"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Implement Chunk 2.1: create `app/services/embedder.py` wrapping `sentence-transformers` (`all-MiniLM-L6-v2`) as a singleton initialized at startup, returning L2-normalized `np.float32` 384-dim embeddings. Write `tests/test_embedder.py` asserting vector norm == 1.0, fast inference, and expected similarity ordering across paraphrase vs unrelated pairs."
      },
      {
        id: "p2-2",
        phaseId: "phase-2",
        order: 9,
        title: "Sub-15ms Vector Search Index with FAISS",
        estMinutes: 50,
        difficulty: "Intermediate",
        whatIsImplemented:
          "An in-memory FAISS vector index (`IndexFlatIP`) paired with metadata storage so searching 10,000 cached prompts takes only a few milliseconds.",
        beginnerExplanation:
          "If you have 10,000 cached prompts, looping through them one-by-one in pure Python is slow. FAISS (built by Meta) runs optimized C++/SIMD vector math under the hood! Because our vectors are L2-normalized, `IndexFlatIP` (Inner Product) gives exact cosine similarity instantly.",
        cppAnalogy:
          "FAISS is literally a C++ SIMD-accelerated nearest-neighbor data structure wrapped in Python—way faster than a manual `for` loop!",
        skillsToLearn: ["Vector Search & Nearest Neighbors", "FAISS `IndexFlatIP`", "Index-to-metadata ID mapping"],
        miniSteps: [
          "Install `faiss-cpu`.",
          "Create `app/services/semantic_cache.py` holding a `faiss.IndexFlatIP(384)` and a list/dict of cached entries (`prompt`, `response`, `created_at`, `hit_count`).",
          "Implement `lookup(embedding, top_k=3)` returning top matches with their cosine similarity scores.",
          "Implement `store(prompt, embedding, response)` with thread/async safety."
        ],
        verifyCommand: "pytest tests/test_semantic_cache.py -v",
        commonPitfall:
          "Forgetting to reshape a 1D vector `(384,)` into a 2D batch `(1, 384)` before passing it to FAISS—FAISS always expects shape `(N, dim)` float32!",
        architectureSpec:
          "In-memory `faiss.IndexFlatIP` exact inner-product vector index (with optional disk snapshot persistence & clean interface ready to swap for Redis/pgvector) supporting top-k retrieval.",
        buzzwords: ["FAISS IndexFlatIP", "SIMD Vector Search", "Top-K Retrieval", "ANN vs Exact Search", "Repository Abstraction"],
        acceptanceCriteria: [
          "Supports `lookup(vector, threshold, top_k)` and `store(entry)` cleanly",
          "Handles empty index gracefully without crashing",
          "Lookup latency stays <15ms with 1,000 synthetic vectors benchmarked in pytest",
          "Supports disk save/load snapshot so cache survives server restarts"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Implement Chunk 2.2: build `app/services/semantic_cache.py` using `faiss-cpu` (`IndexFlatIP`) with L2-normalized vectors, top-k retrieval, metadata storage, async lock safety, and JSON/FAISS persistence across restarts. Add unit tests verifying empty-index handling, exact paraphrase hit, and <15ms search latency across 1,000 vectors."
      },
      {
        id: "p2-3",
        phaseId: "phase-2",
        order: 10,
        title: "Wire Semantic Cache into `/ask` + TTL & LRU Eviction",
        estMinutes: 45,
        difficulty: "Intermediate",
        whatIsImplemented:
          "Full cache-first request pipeline inside `/ask`, plus automatic expiration (TTL—e.g. 24 hours) and max-size eviction so RAM never grows infinitely.",
        beginnerExplanation:
          "Now `/ask` checks your Semantic Cache FIRST! On a Cache Hit, it skips the LLM completely ($0 cost, <50ms!). Adding TTL (Time-To-Live) ensures stale answers (like time-sensitive news) eventually expire, and Max Entries prevents memory leaks.",
        cppAnalogy:
          "TTL + Max Size eviction is just like the classic **LRU Cache** problem in C++ DSA (LeetCode 146)!",
        skillsToLearn: ["Cache-Aside pattern", "TTL expiration", "LRU eviction & memory bounds", "Cache bypass flags"],
        miniSteps: [
          "Add `ttl_seconds` and `max_entries` settings to `config.py`.",
          "Skip expired entries during lookup and evict oldest/least-used entries when `size > max_entries`.",
          "Add an optional `bypass_cache: bool = False` flag to `AskRequest` (vital for benchmarking!).",
          "Test via `/docs`: ask a question once (~500ms), then ask a rephrased version (~25ms, `cache_hit: true`, `$0` cost!)."
        ],
        verifyCommand: "pytest tests/test_cache_integration.py -v",
        commonPitfall:
          "Caching time-sensitive queries like 'What is today's Bitcoin price?'—add a lightweight keyword bypass (`today`, `latest`, `current price`, `now`) so live-fact prompts skip the cache!",
        architectureSpec:
          "Cache-aside middleware integrated into `/ask` with configurable TTL, bounded LRU capacity, temporal-query bypass heuristics, and `X-Cache: HIT|MISS` response telemetry.",
        buzzwords: ["Cache-Aside Pattern", "TTL Expiration", "LRU Eviction", "Temporal Bypass Guard", "Sub-50ms p95"],
        acceptanceCriteria: [
          "Paraphrased repeat prompt returns `cache_hit: true`, `actual_cost_usd: 0.0`, `total_ms < 50`",
          "Expired entries (past TTL) trigger a fresh cache miss and update",
          "Time-sensitive queries (`today`, `right now`, `latest`) bypass cache writes/reads automatically",
          "`bypass_cache: true` flag cleanly forces upstream execution for baseline testing"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Implement Chunk 2.3: integrate `SemanticCache` into `POST /ask` using the cache-aside pattern. Add configurable TTL expiration, bounded max-size eviction, a temporal-query bypass detector (e.g., 'today', 'latest', 'current price'), and a `bypass_cache` request flag. Verify end-to-end with integration tests."
      },
      {
        id: "p2-4",
        phaseId: "phase-2",
        order: 11,
        title: "Solve the 'Near-Duplicate Trap' (Collision Guardrail)",
        estMinutes: 60,
        difficulty: "Intermediate",
        whatIsImplemented:
          "An intelligent second-stage verification guardrail that catches **false-positive semantic collisions**—your #1 most impressive interview talking point!",
        beginnerExplanation:
          "Here's the secret trap most student caches fail: 'How do I cancel my ORDER?' and 'How do I cancel my SUBSCRIPTION?' have a 0.93 vector similarity—even though they need completely different answers! Same with 'Convert 10 USD to INR' vs 'Convert 500 USD to INR'. Adding a fast entity/number + negation/intent check catches these traps and keeps false positives under 1%!",
        cppAnalogy:
          "Think of it like a hash table collision check: FAISS finds a candidate bucket fast (`O(1)`-like), and your guardrail verifies exact key compatibility before returning the value!",
        skillsToLearn: ["False positives vs false negatives", "Precision-Recall threshold tuning", "Entity/number & negation conflict checks"],
        miniSteps: [
          "Create a mini test suite of 20 tricky 'trap pairs' (different numbers, opposite words like `enable` vs `disable`, different nouns like `Python` vs `Java`, `order` vs `subscription`).",
          "Build `app/services/cache_guard.py`: verifies (a) all numbers/currencies/code-languages match, (b) negation words (`not`, `don't`, `without`, `except`) match, and (c) high-salience nouns don't conflict (or optionally run a fast cross-encoder reranker on borderline 0.85–0.94 scores!).",
          "Measure False Positive Rate BEFORE and AFTER adding your guardrail!",
          "Log `guardrail_blocked_collision` in telemetry so recruiters can see it working!"
        ],
        verifyCommand: "pytest tests/test_collision_guard.py -v",
        commonPitfall:
          "Setting the cosine threshold to 0.99 to avoid collisions—that drops your cache hit rate to almost 0%! The right engineering solution is a smart threshold (~0.88–0.92) + lightweight collision guardrail.",
        architectureSpec:
          "Two-stage semantic verification pipeline: Stage 1 FAISS recall (`sim >= 0.86`) → Stage 2 deterministic entity/numeric/negation + optional Cross-Encoder (`ms-marco-MiniLM-L-6-v2`) precision gate targeting <1% false-positive collision rate.",
        buzzwords: ["Semantic Collision Guardrail", "Two-Stage Verification", "Precision-Recall Tradeoff", "Threshold Tuning", "Cross-Encoder Reranking", "False Positive Rate (<1%)"],
        acceptanceCriteria: [
          "Passes 20+ adversarial near-duplicate trap tests (numeric diffs, language swaps, antonym swaps, negation flips)",
          "Still hits true paraphrases ('reset password' vs 'forgot password how to change') with high recall",
          "Logs `collision_prevented` metric whenever Stage 1 matches but Stage 2 rejects",
          "README-ready before/after collision rate numbers generated by test suite"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Implement Chunk 2.4: build `app/services/cache_guard.py` to solve the semantic cache near-duplicate trap. Implement Stage 2 verification checking numeric/unit mismatches, negation polarity mismatches, programming-language/entity swaps, plus optional borderline threshold tuning. Build an adversarial test suite of 20 trap pairs + 20 valid paraphrase pairs reporting Hit Rate and False-Positive Collision Rate."
      }
    ]
  },
  {
    id: "phase-3",
    number: "03",
    title: "ML Prompt-Difficulty Router in Google Colab GPU",
    subtitle: "Train your own real ML model on real data to route Easy vs. Hard prompts",
    goal: "Use your Google AI Pro Colab GPU to build a labeled prompt dataset, train & evaluate an XGBoost / DistilBERT router, export the model, and wire dynamic routing into FastAPI.",
    weekTarget: "Days 15–21",
    accentColor: "emerald",
    chunks: [
      {
        id: "p3-1",
        phaseId: "phase-3",
        order: 12,
        title: "Build a Clean Easy-vs-Hard Prompt Dataset in Google Colab",
        estMinutes: 60,
        difficulty: "Beginner",
        whatIsImplemented:
          "A reproducible Google Colab notebook (`ml/01_dataset_prep.ipynb`) combining real open-source Hugging Face datasets into a balanced ~4,000-prompt dataset labeled `0 = Easy (Cheap Tier)` vs `1 = Hard (Flagship Tier)`.",
        beginnerExplanation:
          "An ML model is only as smart as its data! Open Google Colab (using your Google AI Pro plan) and pull real public prompts: simple Q&A/summarization/grammar tasks (`0 = Easy`) vs multi-step math (`GSM8K`), coding (`MBPP`/`HumanEval`), and deep reasoning (`MMLU-Pro` / `ARC-Challenge`) (`1 = Hard`). Clean duplicates and split cleanly into Train (70%), Validation (15%), and Test (15%)!",
        cppAnalogy:
          "A Pandas DataFrame is like a typed 2D table/vector of structs with supercharged SQL-like filtering and deduplication built in.",
        skillsToLearn: ["Google Colab GPU basics", "Hugging Face `datasets` library", "Pandas cleaning & deduplication", "Why Train/Val/Test split prevents data leakage"],
        miniSteps: [
          "Open colab.research.google.com and switch Runtime → Change runtime type → T4 or L4 GPU.",
          "Load balanced subsets: Easy (e.g., `databricks/databricks-dolly-15k` simple closed-QA/classification/summarization) vs Hard (`openai/gsm8k`, `google-research-datasets/mbpp`, `allenai/ai2_arc` Challenge).",
          "Deduplicate exact & near-duplicate prompts BEFORE splitting (crucial—prevents data leakage!).",
          "Save stratified `train.parquet`, `val.parquet`, `test.parquet` and inspect class balance & prompt lengths."
        ],
        verifyCommand: "Verify class balance is ~50/50 and zero overlap exists between train & test sets",
        commonPitfall:
          "Splitting BEFORE deduplicating or fitting your scaler/vectorizer on the whole dataset! Interviewers ALWAYS ask 'How did you prevent data leakage?'—now you'll nail it.",
        architectureSpec:
          "Stratified, deduplicated multi-benchmark prompt difficulty corpus (Easy: closed-QA/rewrite/FAQ vs Hard: GSM8K/MBPP/ARC-Challenge) with leakage-free train/val/test splits.",
        buzzwords: ["Hugging Face Datasets", "Stratified Split", "Data Leakage Prevention", "Class Balance", "EDA", "Parquet"],
        acceptanceCriteria: [
          "Reproducible Colab notebook with fixed random seed (`seed=42`)",
          "At least 3,000–5,000 balanced labeled prompts across diverse domains",
          "Zero exact-text overlap asserted between train, val, and test splits",
          "Dataset statistics & sample rows documented clearly"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Create `ml/01_dataset_prep.py` (and Colab-ready cells) that loads balanced Easy vs Hard prompts from public Hugging Face datasets (Dolly simple tasks vs GSM8K, MBPP, ARC-Challenge), deduplicates before splitting, performs stratified 70/15/15 train/val/test split with `seed=42`, asserts zero leakage between splits, and prints dataset EDA statistics."
      },
      {
        id: "p3-2",
        phaseId: "phase-3",
        order: 13,
        title: "Feature Engineering + Baseline ML Router (LogReg & XGBoost)",
        estMinutes: 60,
        difficulty: "Intermediate",
        whatIsImplemented:
          "Your first trained ML router combining **384-dim sentence embeddings + hand-crafted structural features** (prompt length, code/math symbol ratio, multi-step markers) trained with Logistic Regression and XGBoost.",
        beginnerExplanation:
          "Always start with a fast, strong baseline before jumping to giant neural nets! Since our gateway ALREADY computes the 384-dim embedding for the Semantic Cache, reusing that SAME vector for our XGBoost/Logistic Regression router adds **almost zero extra latency (<2ms!)**. That's real systems + ML synergy!",
        cppAnalogy:
          "Reusing the cache's embedding vector inside the ML router is classic **memoization / shared computation**—compute once, use twice!",
        skillsToLearn: ["Feature Engineering", "Scikit-learn Pipelines", "XGBoost binary classification", "Precision, Recall, F1 & ROC-AUC"],
        miniSteps: [
          "Extract lightweight structural features: char length, word count, code block/symbol density (`{}`, `=>`, `def`, `O(n)`), math operators, question count, reasoning cue words (`prove`, `optimize`, `debug`, `step by step`).",
          "Concatenate `[384-dim embedding, structural features]` (392 features total).",
          "Train Baseline 1 (`LogisticRegression`) and Baseline 2 (`XGBClassifier`) ONLY on `train`, tune on `val`.",
          "Compare ROC-AUC, F1, Confusion Matrix, and single-query inference latency (ms) on `val`!"
        ],
        verifyCommand: "Check val ROC-AUC >= 0.90 and single-prompt router latency < 5ms",
        commonPitfall:
          "Evaluating on the `test` set repeatedly while tweaking hyperparameters! Only touch `test` ONCE at the very end for your final honest score.",
        architectureSpec:
          "Zero-redundant-embedding hybrid feature pipeline (reusing Stage 1 384-dim L2 embeddings + 8 engineered syntactic/complexity features) benchmarked across Logistic Regression and XGBoost.",
        buzzwords: ["Shared Embedding Reuse", "Feature Engineering", "XGBoost", "ROC-AUC", "Confusion Matrix", "Sub-5ms Inference"],
        acceptanceCriteria: [
          "Reuses exact same `all-MiniLM-L6-v2` embedding computed by the semantic cache",
          "Compares Logistic Regression vs XGBoost on Validation Precision, Recall, F1, ROC-AUC, and inference latency",
          "Saves clean evaluation plots (ROC curve + Confusion Matrix) for README",
          "Final locked evaluation run ONCE on held-out test set"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Create `ml/02_train_router.py` (Colab-ready) that extracts 8 lightweight prompt-complexity features, concatenates them with `all-MiniLM-L6-v2` embeddings, trains LogisticRegression and XGBoost classifiers on `train`, compares them on `val` (ROC-AUC, F1, Precision, Recall, inference latency), and saves confusion matrix + ROC curve plots."
      },
      {
        id: "p3-3",
        phaseId: "phase-3",
        order: 14,
        title: "Colab GPU Stretch: DistilBERT Comparison & Probability Calibration",
        estMinutes: 60,
        difficulty: "Stretch",
        whatIsImplemented:
          "A GPU-trained **fine-tuned DistilBERT** comparison in Colab + **threshold & probability calibration** so you know the exact cost-vs-quality Pareto curve!",
        beginnerExplanation:
          "This is where your Google AI Pro Colab GPU really shines! Fine-tune a small Transformer (`distilbert-base-uncased`) on your dataset in ~4 minutes on GPU, then compare it directly against your fast XGBoost router: Does DistilBERT give +2% accuracy at +25ms extra latency? Writing that honest **Latency vs. Accuracy trade-off table** in your README makes senior ML interviewers smile immediately!",
        skillsToLearn: ["Fine-tuning a Hugging Face Transformer on GPU", "Probability Calibration", "Threshold tuning (Cost vs Quality trade-off)"],
        miniSteps: [
          "Fine-tune `distilbert-base-uncased` for 2–3 epochs on Colab T4/L4 GPU.",
          "Build a comparison table: `LogReg` vs `XGBoost` vs `Fine-tuned DistilBERT` (Test F1, ROC-AUC, Model Size MB, CPU Latency ms).",
          "Plot the **Threshold Sweep**: as difficulty threshold goes from 0.3 → 0.5 → 0.7, see how % routed to Cheap vs Hard-Misclassification Rate changes!",
          "Pick your production winner (usually calibrated XGBoost for <3ms CPU speed, or DistilBERT if you want max accuracy) and export it!"
        ],
        verifyCommand: "Verify exported model artifact loads cleanly and matches Colab test predictions",
        commonPitfall:
          "Treating a Hard prompt as Easy (False Negative) hurts answer quality way more than treating an Easy prompt as Hard (False Positive)! Tune your threshold to favor high Recall on Hard prompts.",
        architectureSpec:
          "Model selection & threshold calibration study comparing Embedding+XGBoost vs Fine-tuned DistilBERT on Colab GPU, optimizing Hard-class Recall under a strict <10ms CPU routing latency budget.",
        buzzwords: ["DistilBERT Fine-Tuning", "Pareto Trade-off", "Asymmetric Error Cost", "Probability Calibration", "Threshold Sweep", "Model Serialization"],
        acceptanceCriteria: [
          "Honest 3-model comparison table (LogReg vs XGBoost vs DistilBERT) with F1, ROC-AUC, size, and CPU latency",
          "Explicit asymmetric threshold choice protecting Hard-prompt recall (>=92%)",
          "Production model + scaler/metadata cleanly exported to `ml/artifacts/router_model.joblib` + `router_meta.json`"
        ],
        recommendedAgentMode: "Swarm / Parallel",
        masterPrompt:
          "Create `ml/03_colab_gpu_distilbert_eval.py` to fine-tune `distilbert-base-uncased` on Colab GPU, compare it against our Embedding+XGBoost router on Test F1, Hard-class Recall, ROC-AUC, disk size, and CPU latency, run a routing-threshold sweep (0.3 to 0.7), and export the best calibrated production artifact to `ml/artifacts/`."
      },
      {
        id: "p3-4",
        phaseId: "phase-3",
        order: 15,
        title: "Wire Dynamic ML Router into FastAPI `/ask`",
        estMinutes: 45,
        difficulty: "Intermediate",
        whatIsImplemented:
          "Live dynamic routing inside your FastAPI gateway: Cache Miss → Shared Embedding → Trained ML Router predicts `difficulty_score` → routes to Cheap or Flagship tier with full explanation!",
        beginnerExplanation:
          "Plug the trained model file from Colab into your FastAPI server! Now every `/ask` response tells you: `difficulty_score: 0.87`, `route_reason: 'High complexity (code/reasoning) -> flagship tier'`, and lets users adjust the `routing_threshold` slider live!",
        skillsToLearn: ["Serving trained ML models inside FastAPI", "Graceful heuristic fallback if model file missing", "Returning explainable routing metadata"],
        miniSteps: [
          "Create `app/services/router.py` that loads `ml/artifacts/router_model.joblib` once at startup (with a clean rule-based fallback if the artifact isn't downloaded yet).",
          "Compute the exact same 8 structural features + shared 384-dim embedding.",
          "Return `difficulty_score`, `selected_tier`, `router_ms`, and human-readable `route_reason`.",
          "Test `/ask` with 3 prompts: (1) 'Capital of Japan?', (2) 'Prove Dijkstra fails with negative weights & write C++ Bellman-Ford', (3) paraphrase of #1!"
        ],
        verifyCommand: "pytest tests/test_router_service.py -v",
        commonPitfall:
          "Training-serving skew! Make sure the exact same feature extraction function (`extract_features(prompt)`) is imported by BOTH the Colab training script AND the FastAPI router service.",
        architectureSpec:
          "Shared feature-extractor module (`app/services/features.py`) eliminating training-serving skew, serving calibrated ML router inference in <5ms inside `/ask` with configurable threshold override.",
        buzzwords: ["Training-Serving Skew", "Model Serving", "Shared Feature Module", "Dynamic Model Routing", "Confidence Threshold"],
        acceptanceCriteria: [
          "Single source of truth `extract_features(prompt)` shared between training & serving",
          "Router loads once at startup and executes in <5ms per query",
          "Clean fallback mode works if artifact file is absent during CI tests",
          "API returns `difficulty_score`, `selected_tier`, and `route_reason` on every cache miss"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Implement Chunk 3.4: refactor the 8 structural prompt features into a shared `app/services/features.py` (preventing training-serving skew), create `app/services/router.py` to load `ml/artifacts/router_model.joblib` at startup with a heuristic fallback, and wire dynamic difficulty routing into `POST /ask` with integration tests."
      }
    ]
  },
  {
    id: "phase-4",
    number: "04",
    title: "Production Benchmarking & Quality Evaluation",
    subtitle: "Generate the hard, honest numbers that belong on your resume & GitHub README",
    goal: "Run an automated 500-query benchmark comparing 'Always Flagship' vs 'Your Smart Gateway' on Cost, p50/p95 Latency, Cache Collision Rate, and Quality Retention.",
    weekTarget: "Days 22–26",
    accentColor: "amber",
    chunks: [
      {
        id: "p4-1",
        phaseId: "phase-4",
        order: 16,
        title: "Build the 500-Query Realistic Traffic Benchmark Suite",
        estMinutes: 45,
        difficulty: "Intermediate",
        whatIsImplemented:
          "A realistic 500-query traffic replay dataset (`benchmarks/eval_queries.json`) simulating real startup traffic: unique easy queries, unique hard queries, true paraphrases, and adversarial near-duplicate traps.",
        beginnerExplanation:
          "A real company's traffic isn't 100% unique and isn't 100% identical—typically ~25–35% are repeated/paraphrased FAQs, ~45% are easy tasks, ~20% are hard reasoning tasks, plus sneaky traps! Building this realistic mix lets you prove your system works in the real world.",
        skillsToLearn: ["Designing realistic ML/systems benchmarks", "Traffic mix modeling", "Reproducible JSON evaluation fixtures"],
        miniSteps: [
          "Create `benchmarks/build_eval_set.py` assembling 500 queries from your held-out test split (never training data!): 35% Easy unique, 25% Hard unique, 30% Paraphrased repeats, 10% Near-duplicate collision traps.",
          "Label each query with `expected_tier`, `should_cache_hit`, and `is_trap`.",
          "Save to `benchmarks/eval_queries.json` and commit it to GitHub for full transparency!"
        ],
        verifyCommand: "python benchmarks/build_eval_set.py --verify",
        commonPitfall:
          "Accidentally including queries from `train.parquet` inside your benchmark! Always sample strictly from your unseen `test.parquet` split.",
        architectureSpec:
          "Reproducible 500-query workload fixture mirroring realistic production traffic distribution (unique easy/hard + paraphrases + adversarial trap pairs) strictly disjoint from training splits.",
        buzzwords: ["Workload Simulation", "Held-Out Evaluation", "Adversarial Trap Set", "Reproducible Benchmarks"],
        acceptanceCriteria: [
          "500 labeled queries stored in `benchmarks/eval_queries.json`",
          "Explicit traffic mix: ~35% Easy, ~25% Hard, ~30% Paraphrase Repeats, ~10% Near-Duplicate Traps",
          "Zero overlap with training set verified programmatically"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Implement Chunk 4.1: write `benchmarks/build_eval_set.py` to generate a reproducible 500-query realistic traffic benchmark (`benchmarks/eval_queries.json`) strictly from held-out test prompts, covering Easy unique, Hard unique, Paraphrase repeats, and Adversarial Near-Duplicate traps, with ground-truth flags (`expected_tier`, `should_cache_hit`, `is_trap`)."
      },
      {
        id: "p4-2",
        phaseId: "phase-4",
        order: 17,
        title: "Automated Cost, p95 Latency & Collision Benchmark Runner",
        estMinutes: 55,
        difficulty: "Intermediate",
        whatIsImplemented:
          "An automated Python benchmark script (`benchmarks/run_benchmark.py`) that replays all 500 queries in Baseline Mode vs Smart Gateway Mode and exports a clean Markdown table + charts!",
        beginnerExplanation:
          "This single script produces the crown jewels of your resume! It runs all 500 queries against (A) Always Flagship without cache and (B) Your Smart Gateway, then calculates exact **Cost Reduction %**, **p50/p95 Latency Drop**, **Cache Hit Rate**, and **False-Positive Collision Rate**.",
        skillsToLearn: ["Async HTTP load benchmarking (`httpx`)", "Percentile computation (p50/p95/p99)", "Generating comparison charts (`matplotlib`)"],
        miniSteps: [
          "Write `benchmarks/run_benchmark.py` using `httpx.AsyncClient` against your running FastAPI server.",
          "Run Pass A (`bypass_cache=true`, `force_tier='flagship'`) and Pass B (Smart Gateway enabled).",
          "Compute and print a formatted Markdown comparison table + save PNG charts (Latency Distribution + Cost Breakdown) into `docs/assets/`.",
          "Paste your REAL numbers into Section 4's Resume Bullet Builder on this site!"
        ],
        verifyCommand: "python benchmarks/run_benchmark.py --output benchmarks/results.json",
        commonPitfall:
          "Measuring cold-start first request inside p95 without noting warmup! Run 5 warmup queries first so measurements reflect steady-state production performance.",
        architectureSpec:
          "Automated A/B benchmark harness (`httpx` async client) measuring steady-state p50/p95/p99 latency, token spend per 1,000 requests, cache hit precision/recall, and trap-collision rate.",
        buzzwords: ["A/B Baseline Benchmarking", "p50/p95/p99 Distribution", "Cost per 1K Requests", "Steady-State Warmup", "False-Positive Rate"],
        acceptanceCriteria: [
          "Compares Baseline (Always Flagship) vs Smart Gateway across identical 500 queries",
          "Outputs structured `benchmarks/results.json`, Markdown summary table, and latency/cost charts",
          "Measures true Cache Hit Rate AND Trap False-Positive Collision Rate (<1% target)",
          "Works in both Mock Mode (fast CI) and Live Gemini API Mode (real numbers)"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Implement Chunk 4.2: write `benchmarks/run_benchmark.py` using `httpx.AsyncClient` to replay `eval_queries.json` in Baseline Mode vs Smart Gateway Mode (after 5 warmup calls). Output `results.json`, a clean Markdown table comparing Cost/1k queries, p50/p95 latency, Cache Hit Rate, and Trap Collision Rate, plus 2 clean matplotlib PNG charts."
      },
      {
        id: "p4-3",
        phaseId: "phase-4",
        order: 18,
        title: "LLM-as-a-Judge Answer Quality Retention Audit",
        estMinutes: 45,
        difficulty: "Stretch",
        whatIsImplemented:
          "An automated quality evaluator (`benchmarks/quality_judge.py`) verifying that routing easy queries to the cheap model did NOT ruin answer accuracy!",
        beginnerExplanation:
          "A sharp interviewer will immediately ask: 'Sure you saved 45% cost—but did your answers get worse?' This script samples 50–100 paired answers (Flagship answer vs Gateway answer) and uses a strict rubric judge to prove you retained **~94–97% answer quality** while cutting nearly half the cost!",
        skillsToLearn: ["LLM-as-a-Judge evaluation pattern", "Blind A/B pairwise judging (position bias mitigation)", "Quality-vs-Cost reporting"],
        miniSteps: [
          "Take 50 diverse prompt pairs where Baseline and Gateway returned answers.",
          "Write a strict scoring rubric (1–5 on Correctness, Completeness, Helpfulness) with randomized A/B ordering to prevent position bias!",
          "Compute average quality score for Baseline vs Smart Gateway → calculate Quality Retention %.",
          "Add Quality Retention % right next to Cost Saved % in your benchmark table!"
        ],
        verifyCommand: "python benchmarks/quality_judge.py --sample 50",
        commonPitfall:
          "Always putting your Gateway answer in position 'A'—LLM judges have position bias! Randomize A/B order and un-shuffle when tallying scores.",
        architectureSpec:
          "Position-debiased pairwise LLM-as-a-Judge evaluation pipeline computing structured 1–5 rubric scores and Quality Retention % across routed traffic.",
        buzzwords: ["LLM-as-a-Judge", "Position Bias Mitigation", "Quality Retention %", "Rubric Evaluation", "Pareto Frontier"],
        acceptanceCriteria: [
          "Evaluates >=50 blind A/B answer pairs with randomized order to eliminate position bias",
          "Uses structured JSON judge output (scores + brief rationale)",
          "Reports overall Quality Retention % and specifically audits quality on Hard queries"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Implement Chunk 4.3: build `benchmarks/quality_judge.py` to evaluate 50 sampled pairs of Baseline vs Smart Gateway responses using a position-debiased blind LLM-as-a-Judge rubric (JSON output: correctness, completeness, winner). Output Quality Retention % overall and split by Easy vs Hard prompts."
      }
    ]
  },
  {
    id: "phase-5",
    number: "05",
    title: "Live Playground Dashboard, Docker & Cloud Deployment",
    subtitle: "Make it clickable in 5 seconds for any recruiter on Earth",
    goal: "Build a sleek live playground & observability dashboard, package everything with Docker Compose + CI tests, and deploy it to a public live URL.",
    weekTarget: "Days 27–33",
    accentColor: "violet",
    chunks: [
      {
        id: "p5-1",
        phaseId: "phase-5",
        order: 19,
        title: "Interactive Observability Dashboard & Live Playground",
        estMinutes: 60,
        difficulty: "Beginner",
        whatIsImplemented:
          "A clean live web UI (Streamlit or Next.js) where anyone can type prompts, click 1-click preset demos (Easy / Hard / Paraphrase / Collision Trap), tweak the routing threshold slider, and watch live cost & latency charts!",
        beginnerExplanation:
          "Recruiters rarely clone repos to test them—they click ONE live link! Give them 4 one-click preset buttons right on the homepage: (1) Easy FAQ, (2) Paraphrased Repeat (watch Cache Hit in 25ms!), (3) Near-Duplicate Trap (watch Guardrail block the collision!), and (4) Hard Coding/Math (watch ML Router escalate to Pro!).",
        skillsToLearn: ["Calling your own FastAPI backend from a UI", "Interactive Plotly charts", "Demo-driven UX design"],
        miniSteps: [
          "Build `dashboard/app.py` (Streamlit + Plotly) talking to your FastAPI URL via `GATEWAY_API_URL` env var.",
          "Add 4 KPI cards at top: Total Saved ($ & %), Cache Hit Rate, p95 Latency, Collisions Prevented.",
          "Add the Live Playground with 4 one-click demo buttons + a live Difficulty Threshold slider.",
          "Display the recent request log table + Latency Comparison chart + Route Distribution pie/bar chart."
        ],
        verifyCommand: "streamlit run dashboard/app.py",
        commonPitfall:
          "Hardcoding `http://127.0.0.1:8000` in the frontend—always read `GATEWAY_API_URL` from an environment variable so it works seamlessly once deployed!",
        architectureSpec:
          "Decoupled observability & interactive playground frontend consuming FastAPI REST telemetry (`/ask`, `/metrics`, `/logs`) with preset adversarial demo flows and live threshold tuning.",
        buzzwords: ["Observability Dashboard", "Decoupled Frontend/API", "Live Threshold Controls", "Interactive Telemetry", "Plotly"],
        acceptanceCriteria: [
          "Displays live KPIs from `GET /metrics` (Savings $, Hit Rate, p95 Latency, Tier Split)",
          "Includes 4 one-click demo prompts: Easy, Paraphrase Hit, Near-Duplicate Trap, Hard Reasoning",
          "Shows live visual decision badge (`CACHE HIT`, `GUARDRAIL BLOCKED`, `CHEAP TIER`, `FLAGSHIP TIER`) + timing breakdown",
          "Configurable API base URL via env var"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Implement Chunk 5.1: create a sleek dark-themed Streamlit observability dashboard (`dashboard/app.py`) connected to `GATEWAY_API_URL`. Include top KPI cards from `/metrics`, a Live Playground with 4 one-click demo presets (Easy, Paraphrase, Collision Trap, Hard Coding), threshold slider, stage latency bar chart, and live request log table."
      },
      {
        id: "p5-2",
        phaseId: "phase-5",
        order: 20,
        title: "Dockerize (`Dockerfile` + `docker-compose.yml`) + GitHub Actions CI",
        estMinutes: 55,
        difficulty: "Intermediate",
        whatIsImplemented:
          "One-command `docker compose up` spinning up your FastAPI Gateway + Dashboard together, PLUS a GitHub Actions workflow that automatically runs all `pytest` tests on every push!",
        beginnerExplanation:
          "Docker packs your code + Python + exact library versions into a portable box so it runs identically on your laptop, a recruiter's Mac, or a cloud server ('works on my machine' solved forever!). GitHub Actions adds a green checkmark badge on every commit proving your tests pass!",
        skillsToLearn: ["Dockerfile basics (`FROM`, `COPY`, `RUN`, `CMD`)", "Multi-service `docker-compose.yml`", "GitHub Actions YAML CI workflow"],
        miniSteps: [
          "Write a lean multi-stage `Dockerfile` (python:3.12-slim) with a `.dockerignore` excluding `.venv`, `.env`, and `.git`.",
          "Write `docker-compose.yml` running `gateway` (port 8000) and `dashboard` (port 8501) with healthchecks.",
          "Add `.github/workflows/ci.yml` that installs deps and runs `pytest` on every push/PR (using `MOCK_LLM=true` so CI needs zero secrets!).",
          "Push to GitHub and watch your green CI checkmark light up!"
        ],
        verifyCommand: "docker compose up --build  # Or check GitHub Actions tab for green CI",
        commonPitfall:
          "Copying `.env` or `.venv` into the Docker image! Always create a `.dockerignore` file first.",
        architectureSpec:
          "Multi-stage slim containerization with Docker Compose orchestration, container healthchecks, and automated GitHub Actions CI running unit, guardrail, and API integration tests.",
        buzzwords: ["Docker", "Multi-Stage Build", "Docker Compose", "Container Healthcheck", "GitHub Actions CI", "Automated Testing"],
        acceptanceCriteria: [
          "Clean `Dockerfile` + `.dockerignore` using `python:3.12-slim`",
          "`docker-compose.yml` boots both gateway & dashboard with internal networking and `/health` dependency",
          "`.github/workflows/ci.yml` runs `pytest` on every push and passes green in `MOCK_LLM=true` mode"
        ],
        recommendedAgentMode: "Swarm / Parallel",
        masterPrompt:
          "Implement Chunk 5.2: create `.dockerignore`, a lean `Dockerfile` (`python:3.12-slim`), a `docker-compose.yml` wiring `gateway` (8000) and `dashboard` (8501) with healthchecks, and `.github/workflows/ci.yml` running `pytest` cleanly in `MOCK_LLM=true` mode on every push to `main`."
      },
      {
        id: "p5-3",
        phaseId: "phase-5",
        order: 21,
        title: "Deploy Live to the Cloud (Public Recruiter Demo URL)",
        estMinutes: 45,
        difficulty: "Intermediate",
        whatIsImplemented:
          "Your FastAPI Gateway + Dashboard live on the public internet with HTTPS, safe rate limiting, and your `GEMINI_API_KEY` stored securely in cloud env vars.",
        beginnerExplanation:
          "Deploy the FastAPI backend (on Render / Railway / Google Cloud Run — free tier!) and the Dashboard (Streamlit Community Cloud or Vercel), and add a simple rate limit (e.g., 20 requests/min per IP) so nobody abuses your free Gemini key!",
        skillsToLearn: ["Cloud environment variables", "Basic IP rate limiting", "CORS configuration", "Production smoke testing"],
        miniSteps: [
          "Add simple IP rate limiting (e.g., 20 req/min) + CORS settings in FastAPI.",
          "Deploy FastAPI backend using your `Dockerfile` to Render (free tier) or Google Cloud Run; set `GEMINI_API_KEY` in the dashboard.",
          "Deploy Streamlit Dashboard on Streamlit Community Cloud pointing `GATEWAY_API_URL` to your live backend URL.",
          "Open your live URL on your phone (incognito) and test all 4 preset demo buttons end-to-end!"
        ],
        verifyCommand: "curl https://<your-live-gateway>/health",
        commonPitfall:
          "Deploying without rate limiting on an LLM endpoint! Always cap max requests/minute and max prompt length so your API quota stays safe.",
        architectureSpec:
          "Public HTTPS deployment with token-bucket rate limiting, strict CORS, environment-managed secrets, and cold-start health verification.",
        buzzwords: ["Cloud Deployment", "Rate Limiting", "CORS", "HTTPS / TLS", "Production Smoke Test"],
        acceptanceCriteria: [
          "Live HTTPS backend `/health` responds 200 OK publicly",
          "Per-IP rate limiter protects `/ask` from quota abuse",
          "Live dashboard URL loads cleanly and completes all 4 demo flows without errors"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Implement Chunk 5.3: add lightweight per-IP rate limiting and configurable CORS to FastAPI, generate a `render.yaml` (and/or Cloud Run deploy command) for one-click backend deployment, and give me a crisp 5-step smoke-test checklist to verify the live production URL."
      }
    ]
  },
  {
    id: "phase-6",
    number: "06",
    title: "Resume Weaponization, GitHub Polish & Interview Mastery",
    subtitle: "Turn your finished project into interview calls from Indian & foreign companies",
    goal: "Craft a top-1% GitHub README with architecture diagram & benchmarks, metric-backed resume bullets, and drill every technical interview question until effortless.",
    weekTarget: "Days 34–38",
    accentColor: "rose",
    chunks: [
      {
        id: "p6-1",
        phaseId: "phase-6",
        order: 22,
        title: "Recruiter-Grade GitHub `README.md`, Architecture Diagram & Demo GIF",
        estMinutes: 50,
        difficulty: "Beginner",
        whatIsImplemented:
          "A jaw-dropping GitHub homepage with a live demo link at the very top, Mermaid architecture diagram, quantified benchmark table, design trade-offs section, and a 15-second screen recording GIF.",
        beginnerExplanation:
          "Hiring managers spend ~20 seconds scanning a GitHub repo. Put (1) Live Demo URL, (2) 15-second GIF showing a Cache Hit + Router escalation, (3) Mermaid Architecture Diagram, and (4) Your Benchmark Results Table right at the top—above the install instructions!",
        skillsToLearn: ["Technical documentation", "Mermaid architecture diagrams", "Recording clean demo GIFs (ScreenToGif / OBS)"],
        miniSteps: [
          "Record a crisp 15-second demo GIF showing: Easy prompt → Paraphrase Cache Hit (<40ms) → Trap Blocked → Hard prompt escalated to Pro.",
          "Write `README.md` with: Live Link badge, CI Passing badge, Mermaid Architecture Diagram, Quantified Benchmark Table (from Phase 4), Key Engineering Trade-offs (XGBoost vs DistilBERT + Near-Duplicate Trap), and `docker compose up` Quick Start.",
          "Pin `smart-llm-gateway` to the top of your GitHub profile!"
        ],
        verifyCommand: "Open your GitHub repo in an incognito browser tab and check it renders cleanly",
        commonPitfall:
          "Writing a generic README that only says 'How to install' with zero metrics, zero architecture diagram, and zero screenshots.",
        architectureSpec:
          "Executive-grade technical README featuring Mermaid system diagram, quantified evaluation table, design decision records (ADRs), and reproducible quickstart.",
        buzzwords: ["Mermaid Architecture Diagram", "Quantified Benchmarks", "ADR / Trade-off Analysis", "Technical Communication"],
        acceptanceCriteria: [
          "Live URL, CI badge, and 15-sec demo GIF visible above the fold",
          "Mermaid request-flow diagram renders cleanly on GitHub",
          "Benchmark table includes exact Cost Saved %, p50/p95 Latency, Hit Rate, Collision Rate, and Quality Retention %",
          "Dedicated 'Engineering Trade-offs' section explains XGBoost vs DistilBERT and Collision Guardrail"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Implement Chunk 6.1: draft a top-1% recruiter-ready `README.md` for `smart-llm-gateway` incorporating my real benchmark JSON from `benchmarks/results.json`, a clean Mermaid architecture diagram, a Model Trade-offs table (LogReg vs XGBoost vs DistilBERT), Near-Duplicate Guardrail explanation, and `docker compose up` quickstart."
      },
      {
        id: "p6-2",
        phaseId: "phase-6",
        order: 23,
        title: "Metric-Backed Resume Bullets & LinkedIn / Reddit Launch",
        estMinutes: 40,
        difficulty: "Beginner",
        whatIsImplemented:
          "3 punchy, ATS-optimized XYZ resume bullets (using your real measured numbers) + a concise LinkedIn build-in-public post that attracts startup founders & engineers.",
        beginnerExplanation:
          "Never write 'Made an AI project using Python'. Use Google's XYZ formula: 'Accomplished [X metric] as measured by [Y benchmark], by doing [Z engineering].' Use the Resume Bullet Generator inside Section 4 of this Command Center to generate yours from your real Phase 4 results!",
        skillsToLearn: ["Google XYZ resume bullet formula", "ATS keyword alignment", "Building in public on LinkedIn"],
        miniSteps: [
          "Enter your real Phase 4 benchmark metrics into Section 4's Resume Bullet Builder on this site.",
          "Update your 1-page LaTeX/Jake's Resume template with the 3 generated bullets + GitHub + Live Demo links.",
          "Write a short, humble LinkedIn post sharing your 15-sec GIF + the Near-Duplicate Trap insight you solved (engineering stories perform 10x better than 'I am excited to announce'!)."
        ],
        verifyCommand: "Read each resume bullet aloud: does EVERY bullet have a concrete action + tool + real number?",
        commonPitfall:
          "Exaggerating or fabricating metrics! Only put numbers you actually measured and can walk through in `benchmarks/results.json`.",
        architectureSpec:
          "XYZ-formatted, ATS-aligned resume bullets backed by reproducible benchmark artifacts + technical storytelling showcase.",
        buzzwords: ["Google XYZ Formula", "ATS Keywords", "Metric-Backed Impact", "Build-in-Public"],
        acceptanceCriteria: [
          "3 crisp resume bullets with real verified metrics from `benchmarks/results.json`",
          "Hyperlinked Live Demo and GitHub Repo directly on resume",
          "Zero unverified claims or buzzwords you cannot defend"
        ],
        recommendedAgentMode: "Solo Agent",
        masterPrompt:
          "Using my real metrics in `benchmarks/results.json`, write 3 concise Google-XYZ resume bullets tailored for Backend/AI-Infra internships (both Indian & foreign startups) plus a non-cringe, technical LinkedIn post highlighting the near-duplicate trap and XGBoost vs DistilBERT latency trade-off."
      },
      {
        id: "p6-3",
        phaseId: "phase-6",
        order: 24,
        title: "Deep Technical Interview Dry-Run (Own Every Single Line)",
        estMinutes: 60,
        difficulty: "Intermediate",
        whatIsImplemented:
          "Complete mastery of every architectural decision, failure mode, scaling bottleneck, and ML concept in your project—verified via a simulated 30-minute senior-engineer grill session.",
        beginnerExplanation:
          "This is what turns a great resume into an actual OFFER. Work through all 14 interview questions in Section 4's Interview Vault until you can answer every single one cleanly out loud without notes, then run a mock grill session with Antigravity (`/grill-me`)!",
        skillsToLearn: ["Explaining system architecture in 2 minutes", "Defending ML & latency trade-offs", "Scaling from 1 server → 10,000 req/sec"],
        miniSteps: [
          "Practice your 90-second project elevator pitch (Problem → 3-Stage Architecture → Near-Duplicate Guardrail → Real Benchmark Numbers).",
          "Work through all 14 questions in Section 4 → Interview Q&A Vault and tick each one once you can explain it from memory.",
          "Run a live 15-minute mock interview prompt where Antigravity acts as a tough Stripe/Google Backend+AI interviewer grilling your code!",
          "Celebrate finishing Project #1—then unlock Project #2 (AIOps Log Anomaly Engine) in Section 4!"
        ],
        verifyCommand: "All 14 questions ticked in Section 4 Interview Q&A Vault!",
        commonPitfall:
          "Memorizing scripted answers word-for-word instead of understanding *why*. If you know the trade-offs (e.g., FAISS vs Redis, why p95, why L2 norm), you can handle any follow-up!",
        architectureSpec:
          "End-to-end interview defense mastery covering architecture, ML generalization, data leakage, semantic collision edge cases, and horizontal scaling (Redis Vector / pgvector + Kafka telemetry).",
        buzzwords: ["Horizontal Scaling", "FAISS vs Redis/pgvector", "Data Leakage Defense", "SLA & Tail Latency", "Graceful Degradation"],
        acceptanceCriteria: [
          "Can draw and explain the full request lifecycle on a whiteboard in 2 minutes",
          "Can explain L2-normalized cosine similarity, training-serving skew, and p95 latency cleanly",
          "Can propose a clear scaling architecture for 10,000 req/sec (Redis Cluster + ONNX + async queue)"
        ],
        recommendedAgentMode: "Builder + Reviewer",
        masterPrompt:
          "Act as a strict senior Backend + AI Infrastructure interviewer at a top US tech company. Grill me one question at a time on my `smart-llm-gateway` project—covering FastAPI async internals, FAISS cosine similarity, near-duplicate collisions, ML data leakage, p95 latency, and scaling to 10k RPS. Grade each answer honestly and show me how to sharpen it."
      }
    ]
  }
];

export const ALL_CHUNKS = PROJECT_PHASES.flatMap((p) => p.chunks);
