export type ThemeMode = "dark" | "light";

export type LogCategory =
  | "Project Build"
  | "Skill Study"
  | "C++ DSA"
  | "Backlog Prep"
  | "Interview Prep";

export interface ChunkTiming {
  startDate: string; // YYYY-MM-DD or ""
  endDate: string; // YYYY-MM-DD or ""
  actualMinutes: number; // total minutes spent on this chunk
}

export interface BuildLogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  category: LogCategory;
  phaseRef: string;
  durationMins: number;
  title: string;
  notes: string;
  blockers?: string;
  createdAt: string;
}

export interface ResourceLink {
  id: string;
  label: string;
  url: string;
  tag: "GitHub" | "Colab" | "Live Demo" | "Docs" | "Other";
}

export interface BenchmarkMetrics {
  costSavedPct: string;
  p95LatencyBeforeMs: string;
  p95LatencyAfterMs: string;
  cacheHitRatePct: string;
  falsePositivePct: string;
  qualityRetainedPct: string;
  totalQueriesTested: string;
}

export interface TrackerState {
  version: number;
  theme: ThemeMode;
  handbookDone: Record<string, boolean>;
  handbookNotes: Record<string, string>;
  chunkTimings: Record<string, ChunkTiming>;
  skillsDone: Record<string, boolean>;
  blueprintDone: Record<string, boolean>;
  interviewDone: Record<string, boolean>;
  logs: BuildLogEntry[];
  links: ResourceLink[];
  metrics: BenchmarkMetrics;
  updatedAt: string;
}

export interface ProjectChunk {
  id: string;
  phaseId: string;
  order: number;
  title: string;
  estMinutes: number;
  difficulty: "Beginner" | "Intermediate" | "Stretch";
  whatIsImplemented: string;
  beginnerExplanation: string;
  cppAnalogy?: string;
  skillsToLearn: string[];
  miniSteps: string[];
  verifyCommand: string;
  commonPitfall: string;
  architectureSpec: string;
  buzzwords: string[];
  acceptanceCriteria: string[];
  masterPrompt: string;
  recommendedAgentMode: "Solo Agent" | "Builder + Reviewer" | "Swarm / Parallel";
}

export interface ProjectPhase {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  goal: string;
  weekTarget: string;
  accentColor: "sky" | "indigo" | "cyan" | "emerald" | "amber" | "violet" | "rose";
  chunks: ProjectChunk[];
}

export interface SkillItem {
  id: string;
  name: string;
  usedInPhase: string;
  estTime: string;
  level:
    | "Core Foundation"
    | "Backend & Systems"
    | "Data & ML"
    | "Production & Cloud";
  whyItMatters: string;
  cppBridge?: string;
  stopRule: string;
}

export interface SkillPillar {
  id: string;
  title: string;
  tagline: string;
  iconName: string;
  skills: SkillItem[];
}

export interface InterviewQuestion {
  id: string;
  phase: string;
  difficulty: "Standard" | "Deep Dive" | "System Design";
  question: string;
  whatInterviewerTests: string;
  modelAnswer: string;
}
