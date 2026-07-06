import { create } from "zustand";
import type {
  Stage,
  WSStatus,
  StructuredRequirement,
  CandidateAssets,
  MatchResult,
  Plan,
  LogEntry,
  CorrectionEntry,
} from "../types/agent";

// ─── Store Shape ─────────────────────────────────────────────

interface AgentStore {
  // Task identity
  taskId: string | null;

  // Current stage
  stage: Stage;
  stageHistory: { from: string; to: string; action: string; timestamp: number }[];

  // Stage outputs
  structuredRequirement: StructuredRequirement | null;
  candidateAssets: CandidateAssets | null;
  matchResult: MatchResult | null;
  plan: Plan | null;
  tasksMarkdown: string;

  // Interaction state
  corrections: CorrectionEntry[];
  logs: LogEntry[];
  wsStatus: WSStatus;
  error: string | null;

  // Actions
  setTaskId: (id: string) => void;
  setStage: (stage: Stage) => void;
  addStageHistory: (entry: { from: string; to: string; action: string; timestamp: number }) => void;
  setStructuredRequirement: (data: StructuredRequirement) => void;
  setCandidateAssets: (data: CandidateAssets) => void;
  setMatchResult: (data: MatchResult) => void;
  setPlan: (data: Plan) => void;
  setTasksMarkdown: (markdown: string) => void;
  addCorrection: (entry: CorrectionEntry) => void;
  addLog: (entry: LogEntry) => void;
  setWSStatus: (status: WSStatus) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

// ─── Initial State ───────────────────────────────────────────

const initialState = {
  taskId: null,
  stage: "INIT" as Stage,
  stageHistory: [],
  structuredRequirement: null,
  candidateAssets: null,
  matchResult: null,
  plan: null,
  tasksMarkdown: "",
  corrections: [],
  logs: [],
  wsStatus: "disconnected" as WSStatus,
  error: null,
};

// ─── Store ───────────────────────────────────────────────────

export const useAgentStore = create<AgentStore>((set) => ({
  ...initialState,

  setTaskId: (id) => set({ taskId: id }),

  setStage: (stage) => set({ stage }),

  addStageHistory: (entry) =>
    set((s) => ({ stageHistory: [...s.stageHistory, entry] })),

  setStructuredRequirement: (data) => set({ structuredRequirement: data }),

  setCandidateAssets: (data) => set({ candidateAssets: data }),

  setMatchResult: (data) => set({ matchResult: data }),

  setPlan: (data) => set({ plan: data }),

  setTasksMarkdown: (markdown) => set({ tasksMarkdown: markdown }),

  addCorrection: (entry) =>
    set((s) => ({ corrections: [...s.corrections, entry] })),

  addLog: (entry) =>
    set((s) => ({ logs: [...s.logs, entry] })),

  setWSStatus: (status) => set({ wsStatus: status }),

  setError: (error) => set({ error }),

  reset: () => set(initialState),
}));
