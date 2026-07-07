// Agent workflow types — mirrors plan.md data structures

// ─── Stage ───────────────────────────────────────────────────

export type Stage =
  | "INIT"
  | "GENERATING_SPEC"
  | "AWAITING_SPEC_REVIEW"
  | "RETRIEVING_ASSETS"
  | "MATCHING_ASSETS"
  | "AWAITING_MATCH_REVIEW"
  | "GENERATING_PLAN"
  | "AWAITING_PLAN_REVIEW"
  | "GENERATING_TASKS"
  | "AWAITING_TASKS_REVIEW"
  | "IMPLEMENTING"
  | "VALIDATING"
  | "REPAIRING"
  | "BLOCKED"
  | "PUSHING"
  | "COMPLETED"
  | "CANCELLED";

export type WSStatus = "connecting" | "connected" | "disconnected" | "reconnecting";

// ─── Stage 1: Structured Requirement ─────────────────────────

export interface RequiredComponent {
  name: string;
  purpose: string;
  existing_candidates: string[];
  candidate_asset_ids?: string[];
  reuse_possible: boolean;
  reason: string;
}

export interface RequiredTemplate {
  name: string;
  purpose: string;
  existing_candidates: string[];
  candidate_asset_ids?: string[];
  suggested_layout: string;
}

export interface RequiredApi {
  endpoint: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "UNKNOWN";
  purpose: string;
  candidate_api_ids?: string[];
}

export interface RequiredApiCapability {
  capability: string;
  purpose: string;
  required_by?: string[];
  data_needed?: string[];
}

export interface StructuredRequirement {
  business_type: "EFICC" | "Daohe" | "General" | "道合" | "通用" | string;
  required_components: RequiredComponent[];
  required_templates: RequiredTemplate[];
  required_apis?: RequiredApi[];
  candidate_asset_ids?: string[];
  required_api_capabilities: Array<string | RequiredApiCapability>;
  ui_elements: string[];
  confidence: number;
  analysis: string;
}

// ─── Stage 2: Asset Retrieval ────────────────────────────────

export interface CandidateAsset {
  name: string;
  path: string;
  type: "component" | "template";
}

export interface CandidateAssets {
  components?: CandidateAsset[];
  templates?: CandidateAsset[];
  apis?: { endpoint: string; method: string }[];
  source?: string;
  business_type?: string;
  selected_asset_ids?: string[];
  asset_details?: Record<string, unknown>;
  business_apis?: Record<string, unknown>;
}

// ─── Stage 3: Match Result ───────────────────────────────────

export interface DimensionScores {
  function: number;
  interface: number;
  ui: number;
  extend: number;
  risk: number;
}

export interface MatchedComponent {
  requirement_name: string;
  candidate_name: string;
  candidate_asset_id?: string;
  scores: DimensionScores;
  total: number;
  decision: "use" | "extend" | "create" | "skip";
  modifications_needed: string[];
}

export interface MatchedTemplate {
  requirement_name: string;
  candidate_name: string;
  candidate_asset_id?: string;
  scores: DimensionScores;
  total: number;
  decision: "use" | "extend" | "create" | "skip";
  modifications_needed: string[];
}

export interface MatchedApi {
  capability?: string;
  api_id?: string;
  endpoint: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  status: "available" | "missing";
  mock_required: boolean;
}

export interface AssetGap {
  type: "component" | "template" | "api";
  requirement_name: string;
  description: string;
  severity: "high" | "medium" | "low";
  suggestion: string;
}

export interface MatchResult {
  matched_components: MatchedComponent[];
  matched_templates: MatchedTemplate[];
  matched_apis: MatchedApi[];
  gaps: AssetGap[];
  recommendation: string;
}

// ─── Stage 4: Plan ───────────────────────────────────────────

export interface PlanStep {
  step: number;
  action: string;
  details: string;
  files_to_create: string[];
  files_to_modify: string[];
  dependencies_to_add: string[];
  estimated_hours: number;
}

export interface RiskItem {
  level: "high" | "medium" | "low";
  step: number;
  description: string;
  mitigation: string;
  fallback: string;
}

export interface PreCheckItem {
  item: string;
  how_to_verify: string;
}

export interface Plan {
  overview: string;
  development_steps: PlanStep[];
  files_to_create: string[];
  files_to_modify: string[];
  dependencies: string[];
  risks: RiskItem[];
  pre_checks: PreCheckItem[];
  estimated_effort: string;
}

// ─── Log & Correction ────────────────────────────────────────

export interface LogEntry {
  content: string;
  level: "info" | "warn" | "error";
  timestamp: number;
}

export interface CorrectionEntry {
  index: number;
  opinion: string;
  timestamp: number;
}

// ─── WebSocket Events ────────────────────────────────────────

export type WSEventType = "stage_change" | "log" | "result" | "error" | "snapshot";

export interface WSEvent {
  type: WSEventType;
  [key: string]: unknown;
}

export interface StageChangeEvent extends WSEvent {
  type: "stage_change";
  stage: Stage;
  timestamp: number;
}

export interface LogEvent extends WSEvent {
  type: "log";
  content: string;
  level: "info" | "warn" | "error";
  timestamp: number;
}

export interface ResultEvent extends WSEvent {
  type: "result";
  stage: Stage;
  data: Record<string, unknown>;
}

export interface ErrorEvent extends WSEvent {
  type: "error";
  message: string;
}

// ─── API ─────────────────────────────────────────────────────

export interface CreateTaskResponse {
  task_id: string;
}

export interface TaskStateSnapshot {
  task_id: string;
  stage: Stage;
  stage_history: { from: string; to: string; action: string; timestamp: number }[];
  structured_requirement: StructuredRequirement | null;
  candidate_assets: CandidateAssets | null;
  match_result: MatchResult | null;
  plan: Plan | null;
  tasks_markdown: string;
  corrections: CorrectionEntry[];
  error: string | null;
}

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}
