# AVERO · Growth intelligence

Production-ready **Next.js 16 (App Router) + React 19 + TypeScript** migration of the AVERO / MoonZee growth workspace (originally a vanilla JS SPA served by a single Node `server.mjs`).

The preserved AVERO workspace (Liquid Glass styling, animations, responsive layout, 15 modules, Phase 2 workbenches and the `/api/phase2/*` backend) now lives at **`/workspace`**. The root **`/`** and the other public routes are the Phase 3 public website (design preview, local only, pending owner approval). See [`docs/migration/REPORT.md`](docs/migration/REPORT.md) for the migration report and [`docs/design/REPORT.md`](docs/design/REPORT.md) for the public website design report.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
# or production
npm run build
npm run start        # http://localhost:3000
```

Requirements: **Node.js >= 20.9** (tested on Node 26). No environment variables are required for local use; everything has a safe default.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build (`next start`) |
| `npm run lint` | ESLint (`eslint .`) |
| `npm run typecheck` | `tsc --noEmit` |

## Environment configuration

Copy `.env.example` to `.env.local` for local overrides. Never commit real secrets (`.env*` is git-ignored except `.env.example`).

| Variable | Default | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://avero.sperialhq.com` | Metadata base URL |
| `AVERO_AI_PROVIDER` | `ollama` | `ollama` or `openai-compatible` |
| `AVERO_OLLAMA_URL` | `http://127.0.0.1:11434` locally; unset on Vercel | Local Ollama endpoint |
| `AVERO_OLLAMA_MODEL` | first installed model | Optional model override |
| `AVERO_AI_API_KEY` / `AVERO_AI_BASE_URL` / `AVERO_AI_MODEL` | empty | OpenAI-compatible provider credentials (server-side only) |
| `AVERO_EXTERNAL_AI_APPROVED` | `false` | Must be exactly `true` before any data is sent to an external AI provider |
| `AVERO_STORAGE` | `auto` | `auto`, `file`, `redis`, or `ephemeral` |
| `AVERO_DATA_DIR` | `./data/phase2` | Override local file-store directory |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | empty | Upstash Redis REST (or `KV_REST_API_URL` / `KV_REST_API_TOKEN`) |

No application code contains hard-coded deployment URLs. The only localhost reference left is the documented default local Ollama endpoint (`lib/server/ai.ts`), which is skipped when running on Vercel.

## Storage

Runtime workspace data lives in two JSON documents: `state.json` (research, drafts, campaigns, conversations, audit) and `moonzee-profile.json` (MoonZee business profile).

| Mode | When selected | Location | Durable |
| --- | --- | --- | --- |
| `redis` | `AVERO_STORAGE=redis`, or `auto` with Upstash/KV env configured | Upstash REST keys `avero:phase2:state.json`, `avero:phase2:moonzee-profile.json` | Yes |
| `file` | `AVERO_STORAGE=file`, or `auto` outside Vercel without Redis | `data/phase2/` or `AVERO_DATA_DIR` (atomic write + rename) | Yes on a persistent disk |
| `ephemeral` | `auto` on Vercel without Redis | `${os.tmpdir()}/avero-phase2` | No — per-instance, resets on redeploy/cold start |

- `data/seed/state.json` and `data/seed/moonzee-profile.json` are committed seed documents bundled with the server and used whenever the selected store has no document yet (so a fresh deployment still shows the pilot workspace).
- `data/phase2/` is the local runtime copy and is git-ignored; it is never committed.
- Writes are atomic (temporary file + rename in file mode, single `SET` command in Redis mode).

## AI provider

- **Local Ollama (default):** the app calls `${AVERO_OLLAMA_URL}/api/tags` and `/api/chat`. When Ollama is not running, Phase 2 still loads and records requests with `needs-provider` / an error message, as in the original app.
- **Vercel:** no local Ollama exists there, so without `AVERO_OLLAMA_URL` the provider reports `unavailable` without probing localhost. Configure an owner-approved OpenAI-compatible provider (`AVERO_AI_PROVIDER=openai-compatible` plus key/base URL/model and `AVERO_EXTERNAL_AI_APPROVED=true`) to enable generation.
- External providers require the explicit approval flag; without it the status is `approval-required` and no data leaves the server.

## Vercel readiness

The project is Vercel-compatible (`next build`, Node runtime route handlers, dynamic API routes, `maxDuration = 60`, no local-only APIs). The Phase 1/2 migration was deployed and verified at `https://avero.sperialhq.com` (commit `121fc95`, Vercel project `avero`). **The Phase 3 public website redesign is intentionally local and uncommitted/unpushed until the owner approves the design — do not deploy it yet.**

To deploy later:

1. Import `https://github.com/Shahidthaheem005/AVERO` in Vercel and set `NEXT_PUBLIC_SITE_URL=https://avero.sperialhq.com`.
2. Add a free Upstash Redis (Vercel Marketplace/KV) integration so `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_*`) are set. **Required for durable data**; without it writes go to ephemeral `/tmp` and are lost between instances/redeploys.
3. Do not set `AVERO_OLLAMA_URL` on Vercel. Either leave AI unavailable (messages are still saved with an error) or configure an approved external provider with `AVERO_EXTERNAL_AI_APPROVED=true`.
4. Point the `avero.sperialhq.com` domain at the project in Vercel.

## Architecture

```
app/
  layout.tsx              Root metadata (title, favicon, metadataBase from NEXT_PUBLIC_SITE_URL) + #app wrapper
  globals.css             Verbatim original dashboard stylesheet (untouched by Phase 3)
  workspace/page.tsx      Renders <AveroApp /> — the preserved dashboard (moved verbatim from app/page.tsx)
  (site)/                 Public website route group (own layout + metadata per page)
    layout.tsx            PublicNav + RevealOnScroll + PublicFooter, imports app/site.css
    page.tsx              /            Home (premium landing, authentic workspace preview)
    growth/page.tsx       /growth      7 categories / 36 capabilities
    pricing/page.tsx      /pricing     Proposed plans (design-only), comparison, FAQs
    about/page.tsx        /about       Mission, vision, philosophy, technology, direction
    login/page.tsx        /login       Auth design preview (design-only, no auth)
    register/page.tsx     /register    Registration design preview (design-only)
    terms/page.tsx        /terms       Placeholder legal page (Pending)
    privacy/page.tsx      /privacy     Placeholder legal page (Pending)
  site.css                Public design system, scoped under .av-site / .av-* (never targets #app)
  api/phase2/
    status/route.ts       GET status (profile, provider, counts, integrations)
    profile/route.ts      GET, PUT MoonZee profile
    research/route.ts     GET, POST public-source research
    chat/route.ts         GET, POST assistant messages
    drafts/route.ts       GET, POST content drafts
    drafts/[id]/route.ts  PATCH edit/approve draft
components/
  AveroApp.tsx            Root client component: state, delegated click/key handlers, API calls
  Shell.tsx               Window chrome, icon rail, sidebar, header, search, notifications, toast
  ui.tsx                  Shared icons and small presentational helpers
  screens/
    OverviewScreen.tsx    Overview dashboard and chart/approval interactions
    ModuleScreen.tsx      The 14 non-overview modules (growth, presale, tabs, tables, etc.)
    Phase2Workbenches.tsx Assistant, research and content-studio workbenches
  app-context.ts          Context for shell-to-screen callbacks
  site/                   Public website components (PublicNav, PublicFooter, GrowthPulse, GlobeVisual,
                          GrowthCategoryNav, PricingPlans, AuthShell, AuthForm, SiteIcon, SiteLogo, RevealOnScroll)
lib/
  types.ts, data.ts       Types and static navigation/content data
  site-data.ts            Public website content (nav, 8 intelligence cards, workflow, 7/36 growth map, plans, FAQs)
  server/http.ts          JSON responses (Cache-Control: no-store), 1 MB body limit, error mapping
  server/store.ts         Storage adapter (file / Redis / ephemeral) + seed fallback
  server/ai.ts            Ollama / OpenAI-compatible provider resolution and language checks
  server/research.ts      HTTPS-only, public-IP-only page fetcher and public web search
  server/profile.ts       Default/loaded MoonZee profile
data/
  seed/                   Committed seed documents (bundled fallback for empty stores)
  phase2/                 Git-ignored local runtime store
public/                   Original logos and app icons
public/assets/site/       dashboard-preview.png — authentic capture of the real /workspace window (1480x960)
docs/migration/           Screenshots (original/migrated/diffs), test results, report
docs/design/              Phase 3 design report, verification JSON, screenshots (desktop + mobile)
```

## Phase 3 public website (design preview)

All public routes share the original AVERO brand only — original logo (`public/assets/avero-symbol.png`), soft glass canvas, carbon black, lime accent and blue precision accent, Inter / Segoe UI, Liquid Glass surfaces and the original stroke-icon language. No new logo, palette or external template was introduced.

| Route | Purpose | Status |
| --- | --- | --- |
| `/` | Premium landing page: tagline, platform, 8 Growth Intelligence cards, workflow, authentic workspace preview, opportunities, global intelligence, capabilities, AI workflow concepts, final CTA | Design preview |
| `/growth` | All Growth Solutions: 7 categories, 36 capabilities, sticky category navigation, availability legend and honest notices | Capability map |
| `/pricing` | Free / Pro / Business **proposed** plans, monthly/yearly toggle (design-only), comparison table, FAQs | Prices/limits are placeholders; no payments |
| `/about` | Introduction, Mission, Vision, Growth philosophy, Technology, Autonomous intelligence vision, Organic growth approach, Future development direction | Independent platform; MoonZee is the initial pilot workspace only |
| `/login`, `/register` | Auth screens as **design previews** — uncontrolled forms, `method="post"`, submit/social/forgot buttons only show an inline notice; nothing is sent or stored | No real authentication |
| `/terms`, `/privacy` | Real placeholder pages labelled "Legal · Pending" / "In preparation" | No legal text invented |
| `/workspace` | The complete preserved dashboard (15 modules, 3 workbenches, charts, APIs) | Accessible for owner testing; not protected by auth |

Honesty rules baked into the copy and data: availability labels are `In workspace today`, `In development`, `On the roadmap`; no capability is claimed to guarantee traffic, followers, sales, conversions or viral results; no fabricated stats, customers, partnerships or testimonials; no claim of live integrations or autonomous agents today; `/workspace` is demo/illustrative data and is **not** represented as secure. Auth/legal pages set `robots: { index: false, follow: true }`.

The public stylesheet is scoped under `.av-site` / `.av-*` and the root layout and `app/globals.css` were not modified, so the dashboard is pixel-identical to before the move.

### API summary

All routes use the Node.js runtime, return `Cache-Control: no-store`, enforce a 1 MB JSON body limit (`413`), reject non-object JSON (`400 Invalid JSON body.`), and never trigger external publishing actions.

| Route | Methods | Notes |
| --- | --- | --- |
| `/api/phase2/status` | GET | Profile, AI provider status, collection counts, integration flags |
| `/api/phase2/profile` | GET, PUT | PUT merges `name`, `website`, `objective`, `marketingObjective`; audits the update |
| `/api/phase2/research` | GET, POST | Public search + up to 3 HTTPS source URLs; SSRF/private-IP protection; records failures |
| `/api/phase2/chat` | GET, POST | Validates message and language (`English`, `Urdu`, `Roman Urdu`), saves entry even when the provider is unavailable |
| `/api/phase2/drafts` | GET, POST | Validates platform (`X`, `Instagram`, `Facebook`, `TikTok`, `YouTube`), objective, language; saves `draft` / `needs-provider` / `generation-failed` |
| `/api/phase2/drafts/[id]` | PATCH | `{action:"edit", content}` or `{action:"approve"}`; approval requires non-empty content |

## Preserved original behaviour (including known quirks)

The migration deliberately keeps the original UI/UX and existing quirks instead of silently changing behaviour:

- **Full re-render semantics:** the original replaced the whole `#app` DOM on every state change. The migrated app bumps a render epoch and keys the window/Toast on it, so animations replay, scroll positions reset, focus is lost and unsaved input values reset exactly like the original.
- **Phase 2 load trigger:** `loadPhase2State()` is only called from the global search `input` handler, not on initial mount. Workbenches therefore show empty/default Phase 2 state until the user types in the search box (this is pre-existing behaviour).
- **Search-box focus:** the global search loses focus after each change because the original DOM was replaced on every input event.
- **Sidebar collapse:** collapsing hides the collapse control until the page is reloaded.
- **Draft textarea edits:** saved with a 600 ms debounce; draft generation resets the brief form to its defaults because the original re-rendered on load start.
- **Chat/research composers:** cleared by the full re-render after sending.

Deliberate infrastructure deviations (documented in the report): seed fallback for empty stores, no implicit localhost Ollama probe on Vercel, `cache: "no-store"` on server-side fetches, and a 1 MB read cap on public web search responses.

## Verification

Run on the migrated production build (`node node_modules/next/dist/bin/next start`):

- `npm run lint` — 0 errors, 0 warnings
- `npm run typecheck` — passed
- `npm run build` — passed (Next.js 16.5.3, Turbopack; `/` static, 6 dynamic API routes)
- Screenshot parity — 40 original vs 40 migrated views: **25/40 pixel-identical**, remaining 15 differ only in subpixel text/AA rasterisation (max 0.622% of pixels; all visually identical). See `docs/migration/screenshots/pixel-compare.json` and `diffs/`.
- API/backend tests — **65/65 passed** (`docs/migration/api-test-results.json`): seed fallback, profile update, validation errors, 413, SSRF/private-IP rejection, official HTTPS source retrieval, chat/draft/research persistence, draft edit/approve, audit + atomic file writes, restart persistence.
- Redis storage tests (mock Upstash REST) — **12/12 passed** (`docs/migration/redis-test-results.json`), including auto-selection on Vercel with Upstash env.
- AI provider tests (mock OpenAI-compatible endpoint) — **16/16 passed** (`docs/migration/ai-provider-test-results.json`): approval gate blocks calls, approved chat (English/Urdu/Roman Urdu), draft generation + language mismatch guard, research generation.
- Browser UI E2E (Playwright + Chrome) — **34/34 passed** (`docs/migration/ui-test-results.json`), desktop + mobile, zero console warnings/errors, page errors or failed requests.

### Phase 3 public website verification (local production build, `http://127.0.0.1:4180`)

- `npm run lint` — 0 errors, 0 warnings; `npm run typecheck` — passed; `npm run build` — passed (Next.js 16.5.3: 11 static pages + 6 dynamic API routes, `/workspace` still static).
- Responsive matrix — **803/803 passed** (`docs/design/verification/site-matrix.json`): 9 routes (`/`, `/growth`, `/pricing`, `/about`, `/login`, `/register`, `/terms`, `/privacy`, `/workspace`) × 5 widths (1920, 1440, 1024, 768, 390): HTTP 200, no horizontal overflow or visible overflow offenders, single H1 (public), loaded images/logo, all scroll-reveal elements revealed, accessible control names, robots rules, zero console/page errors, failed requests or HTTP ≥ 400, and 16 internal links all resolving 200.
- Interaction flows — **151/151 passed** (`docs/design/verification/site-flows.json`): desktop SPA nav tour with active indicators and scroll reset, logo home link, mobile menu (open/Escape/scroll-lock/navigation/CTA), pricing billing toggle + FAQ + CTAs, growth anchor + scroll-spy (7 categories, 36 capabilities, 6/6/5/5/5/5/4), auth design-only behavior (show/hide toggle, inline notices, zero network requests, no browser storage), legal placeholders and About honesty checks.
- Dashboard preservation — `app/workspace/page.tsx` is byte-identical to `HEAD:app/page.tsx`; `app/globals.css`, `app/layout.tsx`, `components/`, `lib/server/`, `app/api/`, `next.config.ts`, `vercel.json`, `package.json` have zero diffs. Workspace flow run — **49/50** (`docs/design/verification/workspace-flow.json`); the single failure is the Vercel-only `x-matched-path` header check, inapplicable to a local server. Pixel parity vs the Phase 2 production dashboard baseline — **byte-identical** desktop (1440×1000) and mobile (390×844), 0 differing pixels (`docs/design/verification/workspace-pixel-parity.json`).
- API smoke — **10/10 passed** (`docs/design/verification/api-smoke.json`): GET status/profile/research/chat/drafts return seeded data with `no-store`, invalid POST/PATCH bodies rejected (400), unknown draft → 404, PATCH-only draft route → 405 on GET.
- Screenshots — `docs/design/screenshots/desktop/` (1440×900) and `docs/design/screenshots/mobile/` (390×844): full-page captures of the six public pages plus terms/privacy and the preserved workspace, with `capture-log.json`.

## Migration docs

- [`docs/migration/REPORT.md`](docs/migration/REPORT.md) — full migration report, deviations, test matrix, blockers
- `docs/migration/screenshots/original/` — original platform screenshots (40)
- `docs/migration/screenshots/migrated/` — migrated platform screenshots (40)
- `docs/migration/screenshots/diffs/` — pixel diff images for the 15 non-identical pairs
- `docs/migration/screenshots/pixel-compare.json` — per-screenshot pixel comparison data
