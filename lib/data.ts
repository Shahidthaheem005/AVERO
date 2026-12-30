import type { ActivityRow, ApprovalRow, ModulePage, NavGroup, WorkflowRow } from "@/lib/types";

export const navigation: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      { id: "overview", label: "Overview", icon: "overview" },
      { id: "research", label: "AI Research", icon: "research" },
      { id: "viral", label: "Viral intelligence", icon: "viral" },
      { id: "content", label: "Content studio", icon: "content" },
      { id: "creative", label: "Visual studio", icon: "creative" }
    ]
  },
  {
    label: "Growth",
    items: [
      { id: "social", label: "Social media", icon: "social" },
      { id: "campaigns", label: "Campaigns", icon: "campaigns" },
      { id: "seo", label: "SEO & Google", icon: "seo" },
      { id: "growth", label: "Growth center", icon: "growth" },
      { id: "analytics", label: "Analytics", icon: "analytics" },
      { id: "leads", label: "Leads & clients", icon: "leads" },
      { id: "presale", label: "MoonZee presale", icon: "presale", accent: true }
    ]
  },
  {
    label: "Manage",
    items: [
      { id: "assistant", label: "AI assistant", icon: "assistant" },
      { id: "activity", label: "Activity & approvals", icon: "activity", count: "3" },
      { id: "settings", label: "Settings", icon: "settings" }
    ]
  }
];

export const modulePages: Record<string, ModulePage> = {
  research: {
    eyebrow: "Intelligence",
    description: "Explore markets, audiences and competitor signals before choosing your next move.",
    metrics: [
      ["15", "Saved reports", "Demo library"],
      ["08", "Signals to review", "Sample insights"],
      ["04", "Markets watched", "Illustrative"]
    ],
    focusTitle: "Research workspace",
    focusText: "Bring market, Web3 and Solana ecosystem research into one considered view.",
    focusAction: "Start a research brief",
    rowsTitle: "Research collections",
    rows: [
      ["Solana ecosystem pulse", "Market research", "Updated for demo", "green"],
      ["Web3 audience landscape", "Audience research", "Sample report", "neutral"],
      ["Regional opportunity scan", "Market expansion", "Draft · demo", "amber"],
      ["Competitor content review", "Competitor research", "Saved research", "neutral"]
    ],
    sideTitle: "Research paths",
    sideItems: ["Market & category signals", "Solana ecosystem", "Audience segments", "Country opportunity"]
  },
  viral: {
    eyebrow: "Content intelligence",
    description: "Spot relevant conversations and turn them into thoughtful content opportunities.",
    metrics: [
      ["12", "Topics tracked", "Sample signals"],
      ["06", "Ideas to review", "Demo workspace"],
      ["03", "Platforms watched", "Not connected"]
    ],
    focusTitle: "Opportunity finder",
    focusText: "A curated preview of topics that could be relevant to the MoonZee community.",
    focusAction: "Explore topic signals",
    rowsTitle: "Trending topic signals",
    rows: [
      ["On-chain community tools", "Solana · conversation", "Rising · sample", "green"],
      ["Founder transparency", "Web3 · discussion", "Steady · sample", "neutral"],
      ["Wallet onboarding UX", "Product · discussion", "Emerging · sample", "amber"],
      ["Community-led launches", "Launch · discussion", "Demo signal", "neutral"]
    ],
    sideTitle: "Content opportunities",
    sideItems: ["Explain a common misconception", "Show a behind-the-scenes process", "Answer a community question", "Compare onboarding patterns"]
  },
  content: {
    eyebrow: "Content studio",
    description: "Plan drafts and approvals in a single, brand-aware workspace.",
    metrics: [
      ["08", "Draft concepts", "Demo only"],
      ["04", "Awaiting review", "Sample queue"],
      ["12", "Calendar slots", "Illustrative"]
    ],
    focusTitle: "Create with a clear brief",
    focusText: "Choose a format, add campaign context and review a draft before anything is published.",
    focusAction: "Open draft brief",
    rowsTitle: "Drafts & approvals",
    rows: [
      ["MoonZee weekly update", "X thread · draft", "Needs review", "amber"],
      ["Wallet safety basics", "Instagram · concept", "Demo draft", "neutral"],
      ["Community progress note", "Facebook · draft", "Approved in demo", "green"],
      ["Short-form launch story", "Video script · concept", "Needs review", "amber"]
    ],
    sideTitle: "Format shortcuts",
    sideItems: ["Social caption", "X / Twitter thread", "Short-form video script", "Headline & hashtags"]
  },
  creative: {
    eyebrow: "Visual & creative",
    description: "A calm home for campaign concepts, brand assets and creative review.",
    metrics: [
      ["18", "Library assets", "Demo library"],
      ["05", "Campaign concepts", "Sample only"],
      ["02", "Review requests", "Demo queue"]
    ],
    focusTitle: "Creative library",
    focusText: "Keep visual concepts and reusable MoonZee brand materials organized by campaign.",
    focusAction: "Browse brand assets",
    rowsTitle: "Recent creative",
    rows: [
      ["MNZ presale explainer", "Campaign graphic", "Concept · demo", "green"],
      ["Community milestone", "Social card", "Brand asset", "neutral"],
      ["Wallet journey", "Infographic", "Needs review", "amber"],
      ["Short-form thumbnail", "Video concept", "Sample creative", "neutral"]
    ],
    sideTitle: "Creative briefs",
    sideItems: ["Campaign graphic", "Promotional banner", "Explainer infographic", "Video thumbnail concept"]
  },
  social: {
    eyebrow: "Social workspace",
    description: "Review channel status and organize social activity without live connections.",
    metrics: [
      ["06", "Channels listed", "Not connected"],
      ["03", "Demo profiles", "Preview only"],
      ["08", "Planned posts", "Sample calendar"]
    ],
    focusTitle: "Channel overview",
    focusText: "Account connections and publishing are not enabled in this prototype.",
    focusAction: "Review channel setup",
    rowsTitle: "Channels",
    rows: [
      ["Instagram", "MoonZee · demo profile", "Demo", "neutral"],
      ["X / Twitter", "No live account", "Disconnected", "amber"],
      ["Facebook", "No live account", "Disconnected", "amber"],
      ["TikTok · YouTube · Telegram", "Not connected", "Disconnected", "amber"]
    ],
    sideTitle: "Publishing queue",
    sideItems: ["Weekly community update · draft", "Presale explainer · review", "No live publishing configured", "All dates are illustrative"]
  },
  campaigns: {
    eyebrow: "Campaign management",
    description: "Plan organic and optional paid campaigns with clear objectives and review gates.",
    metrics: [
      ["04", "Campaign plans", "Sample plans"],
      ["02", "Awaiting approval", "Demo queue"],
      ["01", "Budget plan", "No spend enabled"]
    ],
    focusTitle: "Campaign planner",
    focusText: "Build a brief around audience, region, platform and success measures before launch.",
    focusAction: "Create campaign brief",
    rowsTitle: "Campaign plans",
    rows: [
      ["MNZ community education", "Organic · awareness", "Planning · demo", "green"],
      ["Presale explainer series", "Organic · education", "Draft · sample", "neutral"],
      ["Regional opportunity test", "Paid option · owner approval required", "Not launched", "amber"],
      ["Founder Q&A week", "Organic · community", "Review · demo", "neutral"]
    ],
    sideTitle: "Owner guardrails",
    sideItems: ["Paid spend requires explicit owner approval", "No ads are connected or running", "Budgets shown are planning only", "No campaign is published from this prototype"]
  },
  seo: {
    eyebrow: "Search visibility",
    description: "Organize SEO research and technical checks without implying live Google data.",
    metrics: [
      ["12", "Keyword ideas", "Sample list"],
      ["07", "Content checks", "Illustrative"],
      ["—", "Search Console", "Disconnected"]
    ],
    focusTitle: "SEO workspace",
    focusText: "Search data and rankings are not live. Connect a verified source in a later phase.",
    focusAction: "Review SEO checklist",
    rowsTitle: "Optimization checklist",
    rows: [
      ["Clarify product page titles", "On-page content", "Suggested · demo", "green"],
      ["Review technical crawl basics", "Technical SEO", "Not checked live", "amber"],
      ["Map audience questions", "Keyword research", "Sample ideas", "neutral"],
      ["Search Console connection", "Google integration", "Disconnected", "amber"]
    ],
    sideTitle: "Research areas",
    sideItems: ["Keyword research", "Competitor SEO notes", "Content optimization", "Indexing status · not verified"]
  },
  growth: {
    eyebrow: "Growth center",
    description: "Coordinate insight across the platform and shape the next practical growth actions.",
    metrics: [
      ["05", "Opportunities", "Sample signals"],
      ["03", "Actions to review", "Demo plan"],
      ["01", "Priority market", "Illustrative"]
    ],
    focusTitle: "Growth, with intent",
    focusText: "The Growth Center brings research, content, leads and analytics together for owner review.",
    focusAction: "Review growth plan",
    rowsTitle: "Growth opportunities",
    rows: [
      ["Improve first-visit clarity", "Conversion optimization", "Priority · sample", "green"],
      ["Build an educational content loop", "Organic reach growth", "Suggested · demo", "neutral"],
      ["Explore regional communities", "Global market expansion", "Research needed", "amber"],
      ["Define a lead qualification path", "Lead generation", "Draft · sample", "neutral"]
    ],
    sideTitle: "Continuous improvement",
    sideItems: ["Observe a signal", "Review evidence", "Choose an owner-approved action", "Measure after verified data exists"]
  },
  analytics: {
    eyebrow: "Growth analytics",
    description: "Explore sample chart layouts and comparison controls; no live data is connected.",
    metrics: [
      ["—", "Audience change", "No live data"],
      ["—", "Website sessions", "No live data"],
      ["—", "Lead conversion", "No live data"]
    ],
    focusTitle: "Analytics preview",
    focusText: "Charts use clearly labelled demo data. Connect verified sources before interpreting performance.",
    focusAction: "Open report preview",
    rowsTitle: "Report views",
    rows: [
      ["Audience growth", "Social · demo chart", "Sample data", "neutral"],
      ["Website traffic", "Visits · demo chart", "No source connected", "amber"],
      ["Campaign comparison", "Organic · sample view", "Illustrative", "neutral"],
      ["Presale funnel", "Stage definitions", "See MoonZee workspace", "green"]
    ],
    sideTitle: "Compare by",
    sideItems: ["Date range", "Business profile", "Platform", "Campaign objective"]
  },
  leads: {
    eyebrow: "Client acquisition",
    description: "Organize potential leads and follow-up context; no scraping or outreach is enabled.",
    metrics: [
      ["09", "Sample profiles", "Demo data"],
      ["04", "Needs qualification", "Illustrative"],
      ["03", "Follow-ups planned", "No messages sent"]
    ],
    focusTitle: "Lead pipeline",
    focusText: "Keep discovery, qualification and follow-up intentional. This prototype does not contact anyone.",
    focusAction: "Review lead criteria",
    rowsTitle: "Pipeline preview",
    rows: [
      ["Community partner A", "Potential partner", "Research needed", "amber"],
      ["Creator profile B", "Community creator", "Qualified · sample", "green"],
      ["Regional contact C", "Potential customer", "Follow-up planned", "neutral"],
      ["Project profile D", "Ecosystem partner", "Demo record", "neutral"]
    ],
    sideTitle: "Qualification signals",
    sideItems: ["Relevant audience fit", "Clear permission to contact", "Useful context recorded", "Owner review before outreach"]
  },
  presale: {
    eyebrow: "MoonZee · pilot workspace",
    description: "A staged view of the MNZ presale journey and its owner-defined growth objective.",
    metrics: [
      ["1,240", "Visitors", "Sample"],
      ["184", "Interested prospects", "Sample"],
      ["42", "Wallet connections", "Sample"],
      ["17", "Transaction attempts", "Sample"],
      ["09", "Verified purchases", "Sample"]
    ],
    focusTitle: "MNZ presale growth",
    focusText: "The 50% presale-sales milestone is an owner goal, not a forecast or guaranteed outcome.",
    focusAction: "Review presale stages",
    rowsTitle: "Funnel stages · illustrative demo data",
    rows: [
      ["Visitors", "1,240 sample visits", "Illustrative", "neutral"],
      ["Interested prospects", "184 sample prospects", "Illustrative", "neutral"],
      ["Wallet connections", "42 sample connections", "Not a sale", "amber"],
      ["Transaction attempts", "17 sample attempts", "Not a sale", "amber"],
      ["Verified successful purchases", "09 sample purchases", "Verified stage · sample", "green"]
    ],
    sideTitle: "Growth opportunities",
    sideItems: ["Clarify presale steps", "Review referral sources", "Explain wallet safety", "No wallet or contract actions in Phase 1"],
    visual: "funnel"
  },
  assistant: {
    eyebrow: "AVERO assistant",
    description: "A context-aware MoonZee workspace with live local-provider status.",
    metrics: [
      ["01", "Business context", "MoonZee pilot"],
      ["04", "Suggested prompts", "Available"],
      ["—", "Model connection", "Live status"]
    ],
    focusTitle: "A workspace for better questions",
    focusText: "Chat, research and content drafts use a reachable local model. External AI providers require explicit owner approval.",
    focusAction: "View assistant layout",
    rowsTitle: "Suggested starting points",
    rows: [
      ["Summarize saved research", "Uses retrieved source links and saved reports", "Available", "neutral"],
      ["Explore an audience opportunity", "Requires public evidence; model analysis is not verified fact", "Available", "neutral"],
      ["Review the presale funnel", "Uses labelled sample stages until a backend is connected", "Sample only", "amber"],
      ["Create a social content draft", "AI drafts are saved locally; no publishing", "Available", "green"]
    ],
    sideTitle: "Context panel",
    sideItems: ["Business: MoonZee pilot", "Research: public sources and saved reports", "External provider: owner approval required", "Social publishing: not connected"],
    visual: "assistant"
  },
  activity: {
    eyebrow: "Activity center",
    description: "Review recent prototype activity, pending approvals and system connection states.",
    metrics: [
      ["03", "Pending approvals", "Demo queue"],
      ["08", "Recent events", "Sample activity"],
      ["02", "Connection alerts", "Disconnected"]
    ],
    focusTitle: "Needs your attention",
    focusText: "Approval actions are local demo interactions only; nothing is sent, published or purchased.",
    focusAction: "Review approval queue",
    rowsTitle: "Recent activity",
    rows: [
      ["Research brief saved", "AI Research · 12 min", "Demo event", "neutral"],
      ["Campaign draft needs review", "MoonZee · 34 min", "Approval needed", "amber"],
      ["Social account status checked", "Instagram · 1 hr", "Demo only", "neutral"],
      ["SEO connection unavailable", "Google · 2 hr", "Disconnected", "amber"]
    ],
    sideTitle: "Notifications",
    sideItems: ["Campaign draft ready for review", "Google Search Console disconnected", "Demo approval reminder", "All timestamps are illustrative"]
  },
  settings: {
    eyebrow: "Workspace settings",
    description: "Manage prototype preferences, business context and future-ready permission surfaces.",
    metrics: [
      ["01", "Business profile", "MoonZee · demo"],
      ["01", "Workspace owner", "Local prototype"],
      ["—", "Team access", "Not configured"]
    ],
    focusTitle: "Business & brand",
    focusText: "This local prototype stores no customer data and has no connected external services.",
    focusAction: "Review business profile",
    rowsTitle: "Settings areas",
    rows: [
      ["Business profiles", "MoonZee · demo", "Preview", "green"],
      ["Brand identity", "AVERO + MoonZee", "Local assets", "neutral"],
      ["Connected accounts", "No live connections", "Disconnected", "amber"],
      ["Security & permissions", "Approval surfaces preview", "Not configured", "neutral"]
    ],
    sideTitle: "Preferences",
    sideItems: ["Profile & notifications", "Business context", "Team roles · preview", "Security settings · preview"]
  }
};

export const workflowRows: WorkflowRow[] = [
  { title: "Community sentiment scan", type: "Research", status: "Healthy", tone: "green", bars: [35, 54, 42, 72, 49, 84, 61, 93] },
  { title: "Content opportunity digest", type: "Content", status: "Waiting on you", tone: "amber", bars: [55, 37, 68, 51, 79, 63, 88, 59] },
  { title: "Presale funnel review", type: "MoonZee", status: "Next · 11:05", tone: "neutral", bars: [28, 44, 35, 62, 47, 74, 52, 69] },
  { title: "Search checklist preview", type: "SEO", status: "Not connected", tone: "amber", bars: [46, 34, 57, 41, 66, 52, 72, 58] }
];

export const approvalRows: ApprovalRow[] = [
  { id: "brief", initials: "AR", title: "Review Solana audience brief", detail: "AI Research · MoonZee", time: "12m", amount: "Review" },
  { id: "creative", initials: "CR", title: "Approve presale explainer draft", detail: "Content Studio · demo", time: "34m", amount: "Review" },
  { id: "region", initials: "MR", title: "Confirm regional test plan", detail: "Campaigns · owner gate", time: "1h", amount: "Review" }
];

export const activityRows: ActivityRow[] = [
  ["Audience brief saved", "AI Research", "12 min ago", "neutral"],
  ["Presale explainer needs review", "Content Studio", "34 min ago", "amber"],
  ["Search connection checked", "SEO & Google", "1 hr ago", "amber"],
  ["Growth plan updated", "Growth Center", "2 hrs ago", "green"]
];
