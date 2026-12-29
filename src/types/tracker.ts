export type ThemeMode = "dark" | "light";

export type LogCategory = "Project Build" | "Skill Study" | "C++ DSA" | "Backlog Prep" | "Interview Prep";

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
  // Section 1: Beginner Handbook fields
  whatIsImplemented: string;
  beginnerExplanation: string;
  cppAnalogy?: string;
  skillsToLearn: string[];
  miniSteps: string[];
  verifyCommand: string;
  commonPitfall: string;
  // Section 3: Technical Prompt Blueprint fields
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
  accentColor: "indigo" | "cyan" | "emerald" | "amber" | "violet" | "rose" | "sky";
  chunks: ProjectChunk[];
}

export interface SkillItem {
  id: string;
  name: string;
  usedInPhase: string;
  estTime: string;
  level: "Core Foundation" | "Backend & Systems" | "Data & ML" | "Production & Cloud";
  whyItMatters: string;
  cppBridge?: string;
  stopRule: string; // 20/80 rule: exact point to stop watching tutorials and start coding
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
