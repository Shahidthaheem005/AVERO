// Shared domain and API types for AVERO (frontend + server).

export type Tone = "neutral" | "green" | "amber" | "demo" | (string & {});

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  accent?: boolean;
  count?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export type MetricTuple = [value: string, label: string, detail: string];
export type RowTuple = [title: string, detail: string, status: string, tone: Tone];

export interface ModulePage {
  eyebrow: string;
  description: string;
  metrics: MetricTuple[];
  focusTitle: string;
  focusText: string;
  focusAction: string;
  rowsTitle: string;
  rows: RowTuple[];
  sideTitle: string;
  sideItems: string[];
  visual?: "funnel" | "assistant";
}

export interface WorkflowRow {
  title: string;
  type: string;
  status: string;
  tone: Tone;
  bars: number[];
}

export interface ApprovalRow {
  id: string;
  initials: string;
  title: string;
  detail: string;
  time: string;
  amount: string;
}

export interface ApprovalItem extends ApprovalRow {
  done: boolean;
  deferred: boolean;
}

export type ActivityRow = [title: string, source: string, time: string, tone: Tone];

// ---------- Phase 2 (persistent workspace data) ----------

export interface BusinessProfile {
  name: string;
  website: string;
  category: string;
  token: string;
  objective: string;
  marketingObjective: string;
  secondaryObjectives: string[];
}

export interface MoonzeeProfile {
  format: "avero-profile";
  version: number;
  business: BusinessProfile;
  verifiedStatements: unknown[];
  projectStatements?: unknown[];
  unsupportedClaims?: string[];
  sources: unknown[];
  updatedAt: string | null;
}

export interface ProviderInfo {
  provider: string;
  status: string;
  model?: string;
  baseUrl?: string;
  models?: string[];
  externalDataConsentRequired?: boolean;
  error?: string;
}

export interface ResearchSource {
  title: string;
  url: string;
  retrievedAt?: string;
  excerpt?: string;
  status: string;
  error?: string;
}

export interface ResearchReport {
  id: string;
  question: string;
  createdAt: string;
  sources: ResearchSource[];
  evidenceNote?: string;
  searchError?: string | null;
  status: string;
  output: string | null;
  error: string | null;
  provider?: ProviderInfo;
}

export interface ContentDraft {
  id: string;
  platform: string;
  objective: string;
  audience: string;
  language: string;
  tone: string;
  content: string;
  status: string;
  languageStatus?: string;
  approved: boolean;
  createdAt: string;
  updatedAt: string;
  error: string | null;
  provider?: ProviderInfo;
  externalActionTaken?: boolean;
}

export interface ChatEntry {
  id: string;
  message: string;
  language: string;
  answer: string | null;
  error: string | null;
  languageStatus?: string;
  createdAt: string;
  provider?: ProviderInfo;
  externalActionTaken?: boolean;
}

export interface AuditEntry {
  id: string;
  action: string;
  timestamp: string;
  externalAction: boolean;
}

export interface Phase2State {
  format: "avero-phase2";
  version: number;
  profileUpdatedAt: string | null;
  research: ResearchReport[];
  drafts: ContentDraft[];
  campaigns: Record<string, unknown>[];
  conversations: ChatEntry[];
  audit: AuditEntry[];
}

export interface Phase2Status {
  profile?: MoonzeeProfile;
  provider?: ProviderInfo;
  counts?: {
    research: number;
    drafts: number;
    campaigns: number;
    audit: number;
  };
  integrations?: Record<string, string>;
}

// ---------- Frontend application state ----------

export type DetailTab = "Overview" | "Recent" | "Saved";
export type ChartPeriod = "Today" | "7 days" | "30 days";
export type ChartStyle = "dots" | "bars";

export interface AppState {
  /** Increments on every committed render to mirror the original app's full innerHTML re-render. */
  epoch: number;
  page: string;
  period: ChartPeriod;
  chartStyle: ChartStyle;
  collapsed: boolean;
  mobileSidebar: boolean;
  search: string;
  searchOpen: boolean;
  notificationsOpen: boolean;
  notificationsRead: boolean;
  businessOpen: boolean;
  businessMenuFor: "" | "sidebar" | "header";
  filterOpen: boolean;
  activeFilter: string;
  paused: boolean;
  business: string;
  detailTab: DetailTab;
  toast: string;
  approvals: ApprovalItem[];
  phase2Status: Phase2Status | null;
  phase2Loading: boolean;
  phase2Drafts: ContentDraft[];
  phase2Research: ResearchReport[];
  phase2Conversations: ChatEntry[];
}
