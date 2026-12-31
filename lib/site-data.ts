export interface SiteLink {
  href: string;
  label: string;
}

export const siteNav: SiteLink[] = [
  { href: "/", label: "Home" },
  { href: "/growth", label: "All Growth Solutions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About Us" }
];

export const brandTagline = "Intelligence That Drives Growth.";
export const brandDescription =
  "AVERO brings research, market intelligence, organic growth strategy and business automation together in one intelligent platform.";

export type Availability = "workspace" | "development" | "roadmap";

export const availabilityLabels: Record<Availability, string> = {
  workspace: "In workspace today",
  development: "In development",
  roadmap: "On the roadmap"
};

/* ------------------------------------------------------------------ */
/* Home · 8 Growth Intelligence cards                                   */
/* ------------------------------------------------------------------ */

export interface IntelligenceCard {
  title: string;
  icon: string;
  tag: string;
  description: string;
  href: string;
  planned?: boolean;
}

export const intelligenceCards: IntelligenceCard[] = [
  {
    title: "Deep AI Research",
    icon: "research",
    tag: "Research",
    description:
      "Structured research briefs that gather public sources, surface patterns and keep evidence traceable for review.",
    href: "/growth#research-intelligence"
  },
  {
    title: "Deep Market Analysis",
    icon: "globe",
    tag: "Markets",
    description:
      "Understand categories, demand signals and the forces shaping your market before you commit resources.",
    href: "/growth#research-intelligence"
  },
  {
    title: "Organic Growth Intelligence",
    icon: "growth",
    tag: "Organic growth",
    description:
      "Find compounding, non-paid paths to visibility — across search, content, community and brand.",
    href: "/growth#organic-growth"
  },
  {
    title: "Audience Growth",
    icon: "leads",
    tag: "Audience",
    description:
      "Map who your growth depends on, what they care about and where meaningful attention can be earned.",
    href: "/growth#research-intelligence"
  },
  {
    title: "Content Intelligence",
    icon: "content",
    tag: "Content",
    description:
      "Turn audience questions and market signals into clear content themes, formats and review-ready briefs.",
    href: "/growth#content-creative"
  },
  {
    title: "SEO & Google Growth",
    icon: "seo",
    tag: "Search",
    description:
      "Organize keyword research, on-page opportunities and search visibility planning in one focused view.",
    href: "/growth#search-visibility"
  },
  {
    title: "Campaign Intelligence",
    icon: "campaigns",
    tag: "Campaigns",
    description:
      "Plan organic-first campaigns with clear objectives, owner review gates and measurable learning loops.",
    href: "/growth#campaigns-conversion"
  },
  {
    title: "Growth Automation",
    icon: "workflow",
    tag: "Automation",
    description:
      "Design repeatable workflows where routine research, reporting and preparation can run with your approval.",
    href: "/growth#autonomous-intelligence",
    planned: true
  }
];

/* ------------------------------------------------------------------ */
/* Home · How AVERO Works                                               */
/* ------------------------------------------------------------------ */

export interface WorkflowStep {
  step: string;
  title: string;
  icon: string;
  status: Availability;
  summary: string;
  detail: string;
}

export const workflowSteps: WorkflowStep[] = [
  {
    step: "01",
    title: "Research",
    icon: "research",
    status: "workspace",
    summary: "Ask a focused question and gather public sources into a structured, reviewable brief.",
    detail: "The AI Research workbench is in the prototype today; AI generation requires a configured model provider."
  },
  {
    step: "02",
    title: "Analyze",
    icon: "analytics",
    status: "development",
    summary: "Read research, competitor and audience signals together to understand what is really happening.",
    detail: "Current analytics and module views use illustrative demo data. Live data connectors are planned."
  },
  {
    step: "03",
    title: "Strategize",
    icon: "compass",
    status: "roadmap",
    summary: "Turn insight into prioritized growth opportunities, clear messages and a practical plan.",
    detail: "Strategy briefs and opportunity prioritization workflows are being designed."
  },
  {
    step: "04",
    title: "Execute",
    icon: "content",
    status: "development",
    summary: "Draft content and prepare campaigns in a brand-aware workspace with owner review.",
    detail: "The Content Studio draft workbench is available now; publishing and campaign delivery are not connected."
  },
  {
    step: "05",
    title: "Measure",
    icon: "growth",
    status: "workspace",
    summary: "Track activity and outcomes in one place once verified data sources are connected.",
    detail: "The Overview pulse, analytics and report views exist as demo interfaces with sample data."
  },
  {
    step: "06",
    title: "Optimize",
    icon: "refresh",
    status: "roadmap",
    summary: "Let continuous learning loops suggest the next experiment — with a person approving every action.",
    detail: "Autonomous optimization is part of the long-term vision, not a capability of the current product."
  }
];

/* ------------------------------------------------------------------ */
/* Growth Solutions · 7 categories, 36 capabilities                     */
/* ------------------------------------------------------------------ */

export interface Capability {
  name: string;
  icon: string;
  status: Availability;
  description: string;
  note?: string;
}

export interface GrowthCategory {
  id: string;
  index: string;
  name: string;
  shortName: string;
  icon: string;
  tagline: string;
  description: string;
  statusNote?: string;
  capabilities: Capability[];
}

export const growthCategories: GrowthCategory[] = [
  {
    id: "research-intelligence",
    index: "01",
    name: "Research & Intelligence",
    shortName: "Research & Intelligence",
    icon: "research",
    tagline: "Know the ground before you move.",
    description:
      "Structured research that turns scattered public information into clear, traceable market understanding.",
    capabilities: [
      {
        name: "Deep AI Research",
        icon: "research",
        status: "workspace",
        description:
          "Ask a focused question and gather public sources into a structured research brief with links and timestamps for review.",
        note: "Research workbench available; generation requires a configured AI provider."
      },
      {
        name: "Market Intelligence",
        icon: "globe",
        status: "roadmap",
        description:
          "Understand category dynamics, demand patterns and the forces shaping your market so decisions rest on context, not guesswork."
      },
      {
        name: "Competitor Analysis",
        icon: "target",
        status: "roadmap",
        description:
          "Compare competitor positioning, content, visibility and messaging to see where your business can differ meaningfully."
      },
      {
        name: "Audience Intelligence",
        icon: "leads",
        status: "roadmap",
        description:
          "Map audience segments, motivations, questions and preferred formats so messaging is grounded in real needs."
      },
      {
        name: "Trend Discovery",
        icon: "spark",
        status: "roadmap",
        description:
          "Spot emerging topics and shifting conversations early, with context on relevance and momentum for your business."
      },
      {
        name: "Growth Opportunity Discovery",
        icon: "growth",
        status: "workspace",
        description:
          "Bring research, content, lead and analytics signals into one view to surface practical next actions for review.",
        note: "Growth center module available with sample opportunities."
      }
    ]
  },
  {
    id: "organic-growth",
    index: "02",
    name: "Organic Growth",
    shortName: "Organic Growth",
    icon: "growth",
    tagline: "Earn attention that compounds.",
    description:
      "Capabilities focused on durable, non-paid growth across search, content, community and brand.",
    capabilities: [
      {
        name: "Organic Website Traffic",
        icon: "globe",
        status: "roadmap",
        description:
          "Identify the pages, topics and search intents that can earn qualified visitors over time — without depending on paid reach."
      },
      {
        name: "Organic Audience Growth",
        icon: "leads",
        status: "roadmap",
        description:
          "Build a deliberate path from first discovery to a loyal audience across the channels that matter to your business."
      },
      {
        name: "Social Media Growth",
        icon: "social",
        status: "workspace",
        description:
          "Plan channel focus, content themes and community activity in one organized social workspace.",
        note: "Social planning module available; live channel connections and publishing are not enabled."
      },
      {
        name: "Brand Awareness",
        icon: "viral",
        status: "roadmap",
        description:
          "Shape consistent messaging and recall so more people recognize what you stand for and who you help."
      },
      {
        name: "Global Market Expansion",
        icon: "map",
        status: "roadmap",
        description:
          "Evaluate new regions and language markets with localized research before committing time and budget."
      },
      {
        name: "Community Growth",
        icon: "users",
        status: "roadmap",
        description:
          "Design programs that turn customers and advocates into an engaged, contributing community."
      }
    ]
  },
  {
    id: "content-creative",
    index: "03",
    name: "Content & Creative",
    shortName: "Content & Creative",
    icon: "creative",
    tagline: "Make work people want to read, watch and share.",
    description:
      "From topic intelligence to drafts and visual concepts — a connected creative workflow with review at its centre.",
    capabilities: [
      {
        name: "Viral Content Intelligence",
        icon: "viral",
        status: "workspace",
        description:
          "Study why certain ideas spread and which formats suit your audience — insight to inform content choices, never a promise of viral results.",
        note: "Viral intelligence module available as a demo workspace."
      },
      {
        name: "AI Content Studio",
        icon: "content",
        status: "workspace",
        description:
          "Turn briefs into structured drafts for social posts, threads, scripts and more, saved in a review-ready workspace.",
        note: "Draft workbench available; nothing is published automatically."
      },
      {
        name: "AI Visual Studio",
        icon: "creative",
        status: "workspace",
        description:
          "Organize campaign concepts, brand assets and creative briefs in one calm visual library.",
        note: "Creative library preview available; image generation is not connected."
      },
      {
        name: "Content Strategy",
        icon: "compass",
        status: "roadmap",
        description:
          "Define editorial pillars, tone, formats and a publishing rhythm that connect business goals to genuinely useful content."
      },
      {
        name: "Platform-Specific Content Planning",
        icon: "layers",
        status: "roadmap",
        description:
          "Adapt one core idea into native formats for each channel, respecting platform norms and audience expectations."
      }
    ]
  },
  {
    id: "search-visibility",
    index: "04",
    name: "Search & Visibility",
    shortName: "Search & Visibility",
    icon: "seo",
    tagline: "Be found when it matters.",
    description:
      "Search intelligence and on-site clarity that help the right people discover and understand your business.",
    capabilities: [
      {
        name: "SEO Intelligence",
        icon: "seo",
        status: "workspace",
        description:
          "Bring keyword themes, content checks and technical notes into a structured SEO workspace.",
        note: "SEO workspace available with illustrative data; Google Search Console is not connected."
      },
      {
        name: "Google Growth",
        icon: "search",
        status: "workspace",
        description:
          "Plan organic search improvements around real user questions and Google’s emphasis on useful, trustworthy content.",
        note: "Search planning module available; no live Google data is used."
      },
      {
        name: "Keyword Research",
        icon: "filter",
        status: "workspace",
        description:
          "Organize keyword ideas by intent, topic and opportunity to guide content and page priorities.",
        note: "Keyword research views use sample lists in the current prototype."
      },
      {
        name: "Website Optimization",
        icon: "settings",
        status: "roadmap",
        description:
          "Turn on-page and technical findings into a prioritized checklist for clearer pages and stronger search foundations."
      },
      {
        name: "Search Performance Analysis",
        icon: "analytics",
        status: "roadmap",
        description:
          "Track how pages and queries perform once verified sources are connected, and learn what deserves iteration."
      }
    ]
  },
  {
    id: "campaigns-conversion",
    index: "05",
    name: "Campaigns & Conversion",
    shortName: "Campaigns & Conversion",
    icon: "campaigns",
    tagline: "Turn interest into considered action.",
    description:
      "Plan campaigns with clear objectives and review gates, then improve how prospects move from interest to action.",
    capabilities: [
      {
        name: "Campaign Management",
        icon: "campaigns",
        status: "workspace",
        description:
          "Plan organic-first campaigns with audience, region, channel, objectives and owner approval gates in one brief.",
        note: "Campaign planning module available; no campaigns launch and no ad spend is enabled."
      },
      {
        name: "Lead Generation",
        icon: "leads",
        status: "workspace",
        description:
          "Organize potential leads and follow-up context so outreach stays relevant, permitted and intentional.",
        note: "Lead pipeline preview available; no scraping or outreach is enabled."
      },
      {
        name: "Conversion Optimization",
        icon: "target",
        status: "roadmap",
        description:
          "Find friction across pages and journeys, then test clearer messaging, offers and paths to action."
      },
      {
        name: "Customer Acquisition Strategy",
        icon: "compass",
        status: "roadmap",
        description:
          "Connect positioning, channels and offers into a practical acquisition plan that respects margin and brand."
      },
      {
        name: "Campaign Performance Analysis",
        icon: "analytics",
        status: "workspace",
        description:
          "Review campaign plans and sample performance views side by side to learn what to repeat and refine.",
        note: "Campaign performance views use illustrative data; no live sources are connected."
      }
    ]
  },
  {
    id: "autonomous-intelligence",
    index: "06",
    name: "Autonomous Intelligence",
    shortName: "Autonomous Intelligence",
    icon: "workflow",
    tagline: "AI that prepares the work — people decide.",
    description:
      "Planned agentic capabilities designed to handle routine research, preparation and monitoring with explicit human approval.",
    statusNote:
      "Every capability in this category is planned. No AI agents are running or taking actions in the current prototype.",
    capabilities: [
      {
        name: "AI Agents",
        icon: "assistant",
        status: "roadmap",
        description:
          "Specialized assistants designed to take on focused roles — research, analysis, drafting or monitoring — each with clear limits."
      },
      {
        name: "Growth Automation",
        icon: "workflow",
        status: "roadmap",
        description:
          "Turn repeatable growth routines into reliable workflows that prepare work for review instead of acting unilaterally."
      },
      {
        name: "Autonomous Research",
        icon: "research",
        status: "roadmap",
        description:
          "Research agents designed to monitor topics and compile sourced briefs on a schedule, ready for a person to review."
      },
      {
        name: "Intelligent Workflow Planning",
        icon: "layers",
        status: "roadmap",
        description:
          "Describe a growth goal and have AVERO propose the steps, inputs and checkpoints needed to reach it."
      },
      {
        name: "Continuous Growth Optimization",
        icon: "refresh",
        status: "roadmap",
        description:
          "Ongoing experiment loops designed to observe outcomes, suggest adjustments and wait for owner approval."
      }
    ]
  },
  {
    id: "analytics-reporting",
    index: "07",
    name: "Analytics & Reporting",
    shortName: "Analytics & Reporting",
    icon: "analytics",
    tagline: "Measure what matters, then decide.",
    description:
      "Clear views of growth activity and progress that stay honest about where the data comes from.",
    capabilities: [
      {
        name: "Growth Analytics",
        icon: "analytics",
        status: "workspace",
        description:
          "Explore audience, traffic, campaign and content metrics in one analysis workspace.",
        note: "Analytics module available with sample charts; no live sources are connected."
      },
      {
        name: "Performance Monitoring",
        icon: "activity",
        status: "workspace",
        description:
          "Keep a steady pulse on growth activity with an overview designed for quick, focused reviews.",
        note: "Overview module available; activity shown is illustrative sample data."
      },
      {
        name: "Business Intelligence",
        icon: "overview",
        status: "roadmap",
        description:
          "Connect commercial context with growth signals to understand what is really driving results."
      },
      {
        name: "Growth Reports",
        icon: "file",
        status: "roadmap",
        description:
          "Generate clear, shareable reports that summarize progress, decisions and next steps for stakeholders."
      }
    ]
  }
];

export const growthCategoryCount = growthCategories.length;
export const growthCapabilityCount = growthCategories.reduce(
  (total, category) => total + category.capabilities.length,
  0
);

/* ------------------------------------------------------------------ */
/* Pricing · proposed placeholders                                     */
/* ------------------------------------------------------------------ */

export type BillingPeriod = "monthly" | "yearly";

export interface PricingPlan {
  id: "free" | "pro" | "business";
  name: string;
  badge: string;
  audience: string;
  summary: string;
  price: string;
  monthlyNote: string;
  yearlyNote: string;
  featured?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    badge: "Proposed",
    audience: "For individuals exploring AVERO",
    summary:
      "A proposed starting point for exploring the workspace, research tools and content planning on a single business.",
    price: "0",
    monthlyNote: "Free tier proposed · final terms pending",
    yearlyNote: "Free tier proposed · yearly billing not applicable",
    ctaLabel: "Create free account",
    ctaHref: "/register",
    features: [
      "Overview workspace & core modules (demo data)",
      "AI research workbench · allowance TBD",
      "Content drafts · limit TBD",
      "AI assistant · allowance TBD",
      "1 business workspace (proposed)",
      "Community support (proposed)"
    ]
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Proposed focus",
    audience: "For founders & growing teams",
    summary:
      "A proposed plan for teams that want deeper research, broader growth intelligence and higher AI allowances across a business.",
    price: "XX",
    monthlyNote: "Billed monthly · placeholder",
    yearlyNote: "Billed yearly · annual total $XXX placeholder",
    featured: true,
    ctaLabel: "Get started with Pro",
    ctaHref: "/register",
    features: [
      "Everything in Free (proposed)",
      "Expanded growth intelligence modules · scope TBD",
      "Higher AI research & drafting allowances · TBD",
      "Multiple business workspaces · count TBD",
      "Priority AI processing · TBD",
      "Priority support (proposed)"
    ]
  },
  {
    id: "business",
    name: "Business",
    badge: "Proposed",
    audience: "For companies operating across markets",
    summary:
      "A proposed plan for organizations that need multi-market intelligence, team collaboration and autonomous workflow capabilities as they arrive.",
    price: "XX",
    monthlyNote: "Billed monthly · placeholder",
    yearlyNote: "Billed yearly · annual total $XXX placeholder",
    ctaLabel: "Register interest",
    ctaHref: "/register",
    features: [
      "Everything in Pro (proposed)",
      "Team workspaces & roles · TBD",
      "Global market intelligence · planned",
      "Autonomous workflows & AI agents · planned",
      "Custom onboarding · terms TBD",
      "Dedicated support · terms TBD"
    ]
  }
];

export interface ComparisonRow {
  feature: string;
  free: string;
  pro: string;
  business: string;
}

export interface ComparisonGroup {
  title: string;
  rows: ComparisonRow[];
}

export const comparisonGroups: ComparisonGroup[] = [
  {
    title: "Workspace",
    rows: [
      {
        feature: "Business workspaces",
        free: "1 · proposed",
        pro: "Multiple · TBD",
        business: "Multiple · TBD"
      },
      {
        feature: "Overview & core modules",
        free: "yes",
        pro: "yes",
        business: "yes"
      },
      {
        feature: "AI research workbench",
        free: "Included · limit TBD",
        pro: "Higher limit · TBD",
        business: "Custom · TBD"
      },
      {
        feature: "Content studio drafts",
        free: "Included · limit TBD",
        pro: "Higher limit · TBD",
        business: "Custom · TBD"
      },
      {
        feature: "AI assistant",
        free: "Included · allowance TBD",
        pro: "Higher allowance · TBD",
        business: "Custom · TBD"
      }
    ]
  },
  {
    title: "Growth intelligence",
    rows: [
      {
        feature: "Deep AI Research",
        free: "Included",
        pro: "Advanced · TBD",
        business: "Advanced · TBD"
      },
      {
        feature: "Market & competitor intelligence",
        free: "Roadmap",
        pro: "Roadmap",
        business: "Priority · planned"
      },
      {
        feature: "Global market intelligence",
        free: "no",
        pro: "no",
        business: "Planned"
      },
      {
        feature: "Viral content intelligence",
        free: "Included · demo",
        pro: "Included",
        business: "Included"
      }
    ]
  },
  {
    title: "Automation & control",
    rows: [
      {
        feature: "Growth automation",
        free: "no",
        pro: "Roadmap",
        business: "Roadmap"
      },
      {
        feature: "AI agents",
        free: "no",
        pro: "no",
        business: "Roadmap"
      },
      {
        feature: "Human approval gates",
        free: "Planned",
        pro: "Planned",
        business: "Planned"
      }
    ]
  },
  {
    title: "Support & billing",
    rows: [
      {
        feature: "Support level",
        free: "Community · TBD",
        pro: "Priority · TBD",
        business: "Dedicated · TBD"
      },
      {
        feature: "Billing options",
        free: "Free only",
        pro: "Monthly or yearly · TBD",
        business: "Monthly or yearly · TBD"
      },
      {
        feature: "Early access to new modules",
        free: "no",
        pro: "TBD",
        business: "TBD"
      }
    ]
  }
];

export interface PricingFaq {
  question: string;
  answer: string;
}

export const pricingFaqs: PricingFaq[] = [
  {
    question: "Is this pricing final?",
    answer:
      "No. Every price, limit and plan inclusion on this page is a placeholder for design review. Final pricing and commercial terms have not been decided yet."
  },
  {
    question: "Can I subscribe or pay today?",
    answer:
      "No. There is no checkout, payment provider or subscription system connected. The monthly and yearly toggle is a design preview only."
  },
  {
    question: "What will the Free plan include?",
    answer:
      "The proposed Free plan is intended for exploring the workspace on a single business. Its final feature set and usage limits will be confirmed before any launch."
  },
  {
    question: "How will AI usage limits work?",
    answer:
      "AI features depend on a configured model provider. Allowances, fair-use rules and any overage terms are still to be defined and will be shown clearly before billing exists."
  },
  {
    question: "What is the difference between Pro and Business?",
    answer:
      "Pro is proposed for founders and growing teams, while Business is proposed for organizations operating across markets and teams. Specific inclusions are placeholders until the plans are finalized."
  },
  {
    question: "Does AVERO guarantee growth results?",
    answer:
      "No. AVERO is designed to support better research, decisions and execution. No platform can guarantee traffic, followers, sales, conversions or viral outcomes."
  },
  {
    question: "When will paid plans be available?",
    answer:
      "No launch date has been set. Plans will only be announced after pricing, billing, authentication and security reviews are complete."
  },
  {
    question: "Can I use the workspace today?",
    answer:
      "Yes — the existing workspace prototype is available at /workspace with illustrative demo data. It is not yet protected by production authentication, so please do not enter sensitive information."
  }
];
