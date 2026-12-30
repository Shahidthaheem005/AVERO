# AVERO · Growth intelligence

Production-ready **Next.js 16 (App Router) + React 19 + TypeScript** migration of the AVERO / MoonZee growth workspace (originally a vanilla JS SPA served by a single Node `server.mjs`).

The public look, Liquid Glass styling, animations, responsive layout, 15 modules, Phase 2 workbenches and the `/api/phase2/*` backend behaviour are preserved from the original platform. See [`docs/migration/REPORT.md`](docs/migration/REPORT.md) for the full migration and verification report.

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

The project is Vercel-compatible (`next build`, Node runtime route handlers, dynamic API routes, `maxDuration = 60`, no local-only APIs) and prepared for `https://avero.sperialhq.com`, but **was not deployed during this migration**.

To deploy later:

1. Import `https://github.com/Shahidthaheem005/AVERO` in Vercel and set `NEXT_PUBLIC_SITE_URL=https://avero.sperialhq.com`.
2. Add a free Upstash Redis (Vercel Marketplace/KV) integration so `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_*`) are set. **Required for durable data**; without it writes go to ephemeral `/tmp` and are lost between instances/redeploys.
3. Do not set `AVERO_OLLAMA_URL` on Vercel. Either leave AI unavailable (messages are still saved with an error) or configure an approved external provider with `AVERO_EXTERNAL_AI_APPROVED=true`.
4. Point the `avero.sperialhq.com` domain at the project in Vercel.

## Architecture

```
app/
  layout.tsx              Metadata (title, favicon, metadataBase from NEXT_PUBLIC_SITE_URL)
  page.tsx                Renders <AveroApp />
  globals.css             Verbatim original stylesheet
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
lib/
  types.ts, data.ts       Types and static navigation/content data
  server/http.ts          JSON responses (Cache-Control: no-store), 1 MB body limit, error mapping
  server/store.ts         Storage adapter (file / Redis / ephemeral) + seed fallback
  server/ai.ts            Ollama / OpenAI-compatible provider resolution and language checks
  server/research.ts      HTTPS-only, public-IP-only page fetcher and public web search
  server/profile.ts       Default/loaded MoonZee profile
data/
  seed/                   Committed seed documents (bundled fallback for empty stores)
  phase2/                 Git-ignored local runtime store
public/                   Original logos and app icons
docs/migration/           Screenshots (original/migrated/diffs), test results, report
```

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

## Migration docs

- [`docs/migration/REPORT.md`](docs/migration/REPORT.md) — full migration report, deviations, test matrix, blockers
- `docs/migration/screenshots/original/` — original platform screenshots (40)
- `docs/migration/screenshots/migrated/` — migrated platform screenshots (40)
- `docs/migration/screenshots/diffs/` — pixel diff images for the 15 non-identical pairs
- `docs/migration/screenshots/pixel-compare.json` — per-screenshot pixel comparison data
