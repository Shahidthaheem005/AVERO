# AVERO migration report — vanilla JS/Node → Next.js

Date: 2026-12-30
Source: `E:\AVERO` (vanilla JS SPA + Node `server.mjs`)
Backup of source: `E:\AVERO-backup-20261230-135212` (original `E:\AVERO` left untouched)
Migrated repository: `C:\Users\Kinguser\Documents\GitHub\AVERO`
Remote: `https://github.com/Shahidthaheem005/AVERO.git` (branch `main`)
Target domain (prepared, not deployed): `https://avero.sperialhq.com`

## 1. Migration status

**Complete and verified locally.** The full platform — UI shell, theme, 15 modules, Phase 2 workbenches, APIs and business logic — has been migrated to Next.js 16.5.3 (App Router), React 19.3.1 and TypeScript on Node runtime route handlers. Lint, typecheck, production build, screenshot parity, API tests, storage-mode tests, AI-provider tests and browser E2E all pass. Nothing was committed or pushed to another project and the original source directory was not modified.

Not done by design/scope: Vercel deployment, domain/DNS attachment, and configuring a real external AI provider or paid service. GitHub push succeeded: migration commit `e5f8d3c93c33af4621c2b16af5fcad1bb527c4d9` was pushed to `origin/main` (`git ls-remote origin refs/heads/main` matches; no force-push). A follow-up docs-only commit updates this report with the push/commit record.

## 2. What was migrated

| Area | Original | Migrated |
| --- | --- | --- |
| Frontend | `index.html`, `src/app.js`, `src/screens.js`, `src/components.js`, `src/data.js` (template-string DOM + `innerHTML` re-render) | React 19 client components: `components/AveroApp.tsx`, `Shell.tsx`, `ui.tsx`, `screens/{OverviewScreen,ModuleScreen,Phase2Workbenches}.tsx`; static typed data in `lib/data.ts`, `lib/types.ts` |
| Styles | `styles.css` | `app/globals.css` — verbatim copy, including Liquid Glass, gradients, animations and responsive breakpoints |
| Server | `server.mjs` (http server, static files, API router, JSON store, Ollama/OpenAI-compatible provider, SSRF-guarded research fetcher) | `lib/server/{http,store,profile,ai,research}.ts` + App Router route handlers under `app/api/phase2/**/route.ts` |
| Persistence | JSON files in `data/phase2` | Same JSON documents through a storage adapter: file (atomic writes), Upstash Redis REST, or ephemeral `/tmp` fallback on Vercel |
| Branding/assets | `AVERO Logo.*`, `assets/*` | `public/` (same files); metadata/favicon configured in `app/layout.tsx` |
| Config | Hard-coded local endpoints | Env-driven (`NEXT_PUBLIC_SITE_URL`, `AVERO_*`, Upstash/KV). `.env.example` added; `.env*` git-ignored except the example |

### API routes

| Original `server.mjs` path | Next.js route | Methods |
| --- | --- | --- |
| `/api/phase2/status` | `app/api/phase2/status/route.ts` | GET |
| `/api/phase2/profile` | `app/api/phase2/profile/route.ts` | GET, PUT |
| `/api/phase2/research` | `app/api/phase2/research/route.ts` | GET, POST |
| `/api/phase2/chat` | `app/api/phase2/chat/route.ts` | GET, POST |
| `/api/phase2/drafts` | `app/api/phase2/drafts/route.ts` | GET, POST |
| `/api/phase2/drafts/:id` | `app/api/phase2/drafts/[id]/route.ts` | PATCH |

Response shapes, validation messages, status codes, SSRF guards, 1 MB body limit (`413`), `apiError` mapping, `Cache-Control: no-store`, Ollama/OpenAI-compatible request formats, response-language checks and audit records were ported from `server.mjs`.

## 3. UI/UX parity approach

1. **Verbatim CSS and markup structure.** Components reproduce the original class names and DOM hierarchy so the stylesheet applies unchanged.
2. **Full re-render semantics.** The original app set `app.innerHTML = template` on every state change. This resets scroll positions, replays `screen-in` animation, drops focus, resets uncontrolled controls and affects text rasterisation. The React port bumps an `epoch` field in state on every commit and keys the window (`app-window`), the active screen and the toast with it. This reproduces the original DOM replacement inside React while keeping the persistent `desktop-stage` event root.
3. **State and handlers.** Delegated click/keydown logic, search result navigation, Cmd/Ctrl+K, Escape rules, mobile outside-click early return, toast timer (3400 ms), draft edit debounce (600 ms), export filename and Phase 2 fetch payloads follow the original `app.js`.
4. **Backend parity.** Route handlers use the same validation, text cleaning, prompt construction (business context, untrusted source warning, language instructions), result fields and audit actions as `server.mjs`.
5. **Pixel comparison harness.** Playwright (system Chrome) captures both original (`127.0.0.1:4173`) and migrated production server (`next start`) at desktop 1440×1000 and mobile 390×844 with reduced motion. The harness parks the pointer away from controls and waits for the toast timer before later shots so captures are deterministic. Each pair is compared pixel-by-pixel with `pngjs`.

### Preserved original quirks

These were reproduced intentionally and documented rather than fixed (they are pre-existing behaviour of `E:\AVERO`):

- `loadPhase2State()` is only triggered by an `input` event on the global search field, never on initial mount. Phase 2 workbenches show seed/default state only after the user types in global search.
- Global search loses focus after each change because the original DOM was replaced on every input event.
- Collapsing the sidebar hides the collapse button until reload.
- Draft textarea edits are debounced 600 ms and PATCHed; rendering during draft creation resets the brief form defaults; `.workspace__body` scroll resets to top on every state change.
- Chat and research composers are cleared by the post-send re-render; a toast timeout firing later also re-renders and resets any unsaved composer/selector values, as in the original.

### Intentional deviations (infrastructure/safety only)

| Change | Reason |
| --- | --- |
| Bundled seed fallback (`data/seed/*.json`) when the store document is missing | Original returned empty arrays when `data/phase2` was absent, which would lose pilot data on a fresh Vercel deploy. Local `data/phase2` is still writable and is seeded from the same documents. |
| On Vercel without `AVERO_OLLAMA_URL`, `providerStatus()` returns `unavailable` with `baseUrl: ""` and does not probe localhost | Local Ollama does not exist in serverless; avoids pointless localhost fetches. Outside Vercel the original `http://127.0.0.1:11434` default is kept. |
| `cache: "no-store"` added to server-side Ollama/research fetches | Prevent Next.js fetch caching of provider status and public pages. |
| `readLimitedBody(response, 1_000_000)` in `searchPublicWeb` | Original read search HTML response without a cap; 1 MB cap matches the page-fetch size guard intent. |
| `AVERO_DATA_DIR`, `AVERO_STORAGE`, Upstash/KV env support | Enables env-based local/production storage and serverless durability; file-mode default and response shapes unchanged. |
| `AVERO_AI_PROVIDER`, `AVERO_AI_API_KEY`, `AVERO_AI_BASE_URL`, `AVERO_AI_MODEL`, `AVERO_EXTERNAL_AI_APPROVED` env names preserved | Same provider contract as original `server.mjs`. |

## 4. Build and static checks

Run in `C:\Users\Kinguser\Documents\GitHub\AVERO` after the final code edits:

| Command | Result |
| --- | --- |
| `npm install` | 347 packages installed |
| `npm run lint` | Passed — 0 errors, 0 warnings |
| `npm run typecheck` | Passed (`tsc --noEmit`) |
| `npm run build` | Passed — Next.js 16.5.3 (Turbopack), compiled in ~7 s, TypeScript OK; `/` prerendered static, 6 API routes dynamic (`ƒ`) |

Production server command used for verification: `node .\node_modules\next\dist\bin\next start -p 4174 -H 127.0.0.1`.

## 5. Screenshot comparison (original vs migrated)

- Captures: 40 original PNGs in `screenshots/original/`, 40 migrated PNGs in `screenshots/migrated/`.
- Capture logs: 40 screenshots each; 0 console warnings/errors, 0 page errors, 0 failed requests for both runs (`capture-log.json` in each folder).
- Pixel comparison: `screenshots/pixel-compare.json`; red diff overlays for the 15 non-identical pairs in `screenshots/diffs/`.
- Result: **25/40 pixel-identical**, 15/40 differ only in subpixel rasterisation/antialiasing (largest differing area 0.622% on mobile-sidebar-open, max channel delta 3 there; desktop diffs are ≤0.048% of pixels except one 0.622% mobile shot). Visual inspection of diffs shows no layout, colour, content or spacing changes — only glyph/edge antialiasing.
- Earlier captures in `screenshots/legacy/` are historical and not part of the comparison.

| Screenshot | Result | Max channel Δ |
| --- | --- | --- |
| 01-overview-desktop.png | identical | 0 |
| 02-research-desktop.png | 82 px (0.006%) | 27 |
| 04-viral-desktop.png | identical | 0 |
| 05-content-desktop.png | identical | 0 |
| 06-creative-desktop.png | identical | 0 |
| 07-social-desktop.png | 51 px (0.004%) | 14 |
| 08-campaigns-desktop.png | identical | 0 |
| 09-seo-desktop.png | 34 px (0.002%) | 27 |
| 10-growth-desktop.png | identical | 0 |
| 11-analytics-desktop.png | 26 px (0.002%) | 28 |
| 12-leads-desktop.png | 98 px (0.007%) | 27 |
| 13-presale-desktop.png | identical | 0 |
| 14-assistant-desktop.png | identical | 0 |
| 15-activity-desktop.png | identical | 0 |
| 16-settings-desktop.png | identical | 0 |
| interaction-business-menu.png | identical | 0 |
| interaction-filter-demo.png | identical | 0 |
| interaction-filter-menu.png | identical | 0 |
| interaction-notifications-read.png | identical | 0 |
| interaction-notifications.png | identical | 0 |
| interaction-overview-30days.png | 3 px (0.000%) | 1 |
| interaction-overview-7days.png | 105 px (0.007%) | 64 |
| interaction-overview-approved.png | identical | 0 |
| interaction-overview-bars.png | identical | 0 |
| interaction-overview-paused.png | 3 px (0.000%) | 1 |
| interaction-presale-saved.png | identical | 0 |
| interaction-search-open.png | 5 px (0.000%) | 1 |
| interaction-sidebar-collapsed.png | identical | 0 |
| interaction-tab-recent.png | identical | 0 |
| loaded-assistant-workbench.png | 580 px (0.040%) | 53 |
| loaded-content-workbench.png | 664 px (0.046%) | 64 |
| loaded-research-workbench.png | 691 px (0.048%) | 46 |
| mobile-assistant.png | identical | 0 |
| mobile-content.png | identical | 0 |
| mobile-overview.png | 4 px (0.001%) | 3 |
| mobile-presale.png | identical | 0 |
| mobile-sidebar-open.png | 2046 px (0.622%) | 3 |
| research-workbench.png | 82 px (0.006%) | 27 |
| workbench-assistant.png | identical | 0 |
| workbench-content.png | identical | 0 |

Observed causes of the 15 non-identical pairs:

- `02/07/09/11/12-*`: window-title glyph antialiasing in `AVERO · <page>`.
- `interaction-overview-*`, `interaction-search-open`: large-numeral/hero-label antialiasing and a few subpixel edges (max Δ ≤ 64; 3–5 px on three shots).
- `loaded-*-workbench`, `research-workbench`: antialiasing in loaded workbench copy/textarea and sidebar labels.
- `mobile-overview`, `mobile-sidebar-open`: mobile edge/overlay rasterisation (max Δ 3).

Screens to review first: `screenshots/original/01-overview-desktop.png` vs `screenshots/migrated/01-overview-desktop.png`; interaction set (`interaction-*.png`); workbench set (`*workbench*.png`); mobile set (`mobile-*.png`).

## 6. Functional verification

All test scripts ran against the migrated production server with temporary data directories so repository runtime data was not mutated. Results are stored in `docs/migration/*-test-results.json`.

### 6.1 API and storage (`api-test-results.json`) — 65/65 passed

Fresh empty `AVERO_DATA_DIR`, file storage, provider unavailable (no Ollama running):

- GET `/status`, `/profile`, `/drafts`, `/research`, `/chat` returned 200 with `Cache-Control: no-store`; response keys match original GET responses; fresh store served bundled seed data without writing files.
- PUT `/profile` merged fields, set ISO `updatedAt`, persisted across requests, bumped audit count; response shape preserved.
- Invalid JSON and array JSON → `400 {"error":"Invalid JSON body."}`; body > 1 MB → `413` on POST/PUT/PATCH.
- POST `/research`: empty question → 400 with original message. SSRF checks: `http://127.0.0.1/` rejected as non-HTTPS, `https://localhost/` rejected as local network, `https://[::1]/` and `https://169.254.169.254/...` rejected as non-public IP; none retrieved. `https://moonzee.xyz/` was retrieved successfully (title `MoonZee | Solana Web3 Project, MNZ Tokenomics & Roadmap`); report status was `no-sources` for all-failed sources and `needs-provider` for a plain question with retrieved search results. Report fields and list persistence verified.
- POST `/chat`: missing message → 400; invalid language → 400; English, Urdu and Roman Urdu entries saved in order with `externalActionTaken: false`; with no provider, `answer: null`, `languageStatus: "not-generated"`, error `"No Ollama model is installed or selected."`.
- POST `/drafts`: invalid platform, missing objective, invalid language → 400 with original messages; valid request created a `needs-provider` draft with empty content and error; entry shape verified.
- PATCH `/drafts/:id`: invalid action → 400; non-string content → 400; edit trims and sets `status: "draft"`, `languageStatus: "human-edited"`, `approved: false`; approve sets `approved: true`, `status: "approved"`; editing to empty unapproves; approving empty → 400 `"A draft needs content before it can be approved."`; unknown id → 404; invalid JSON → 400; >1 MB → 413.
- Disk: `state.json` and `moonzee-profile.json` written atomically (no `.tmp` leftovers), audit count 18 after all mutations, collections preserve seed records.
- Restart persistence (manual): after stopping/restarting the temp-data server, `GET /status` returned `research: 4, drafts: 2, audit: 18`, profile `MoonZee Test` with the same `updatedAt`, and the edited/approved draft state.

### 6.2 Redis / Vercel storage (`redis-test-results.json`) — 12/12 passed

Executed with `VERCEL=1`, `AVERO_STORAGE` unset (auto), Upstash-compatible env pointing at a local mock Upstash REST server recording commands and bearer token:

- Auto-selected Redis mode; absent keys served bundled seed with only `GET` commands (no premature seed overwrite).
- `PUT /profile`, `POST /drafts`, `PATCH` edit and approve wrote single `SET` commands for `avero:phase2:moonzee-profile.json` and `avero:phase2:state.json`; stored JSON contained updated profile, approved draft and audit entries.
- Subsequent GETs read the updated documents from the store, not the seed.
- Vercel provider status with no `AVERO_OLLAMA_URL` returned `unavailable`, `baseUrl: ""`, `error: "Ollama is not responding."` and made no localhost probe.

### 6.3 Ephemeral Vercel fallback (manual)

With `VERCEL=1`, no Redis env and no `AVERO_DATA_DIR`: GET `/status` served seed data; PUT `/profile` persisted to `${TEMP}/avero-phase2` (`moonzee-profile.json`, `state.json`); GET reflected the update; repo `data/phase2` stayed untouched. This mode is explicitly non-durable.

### 6.4 AI provider flows (`ai-provider-test-results.json`) — 16/16 passed

Executed against a local mock OpenAI-compatible endpoint (no paid service, no real secret):

- Without `AVERO_EXTERNAL_AI_APPROVED=true`: status `approval-required`, chat saved consent error with `answer: null`, **zero** provider calls.
- With approval: status `configured`; API key/base URL not exposed in status (`baseUrl: "configured securely on server"`).
- Chat in English returned a saved answer with `owner-review-required`; Urdu script returned `native-review-required`; Roman Urdu (Latin script) returned `native-review-required`.
- Draft generation via provider produced `status: "draft"` with content, which could be approved; an Urdu draft response that came back in English was rejected as `language-mismatch` / `generation-failed` with empty content.
- Research with a retrieved source and provider produced `status: "generated"` with output text.
- Provider calls all used `Authorization: Bearer …`, configured model and `/v1/chat/completions`; 6 calls for 6 approved requests; prompts contained platform/objective/audience/tone, business context and untrusted-source evidence markers.

### 6.5 Browser UI E2E (`ui-test-results.json`) — 34/34 passed

Playwright + system Chrome against a temp-data production server:

- All 15 nav items render; Overview shows 340 growth runs; title `AVERO · Growth intelligence`.
- Preserved quirk: before any search input, opening Content studio makes no Phase 2 API calls and shows the empty workbench; typing in global search triggers all four GETs and seed draft then appears.
- Search input blurs after typing (preserved); search opens 5 results for `a`; clicking a result navigates to Growth center and clears/closes search.
- Generate draft sends POST and shows a `needs-provider` draft + error toast; assistant send POSTs, displays message/error, clears composer; research POSTs, shows report with question/status, clears input.
- Notifications open/mark read clears indicator and shows toast; header business menu opens with MoonZee option; Overview 7-day and bars toggles mark active.
- Mobile: sidebar off-canvas initially, opens with overlay, navigates to MoonZee presale and closes.
- Desktop and mobile: 0 console warnings/errors, 0 page errors, 0 failed requests.

### 6.6 Configuration audit

- Source scan for `localhost` / `127.0.0.1` / old ports found only: the documented local Ollama default in `lib/server/ai.ts` (skipped on Vercel) and the SSRF guard in `lib/server/research.ts`.
- No secrets or `.env` files were created/committed; `.env.example` contains empty placeholders only.

## 7. Repository and deployment readiness

- Remote: `origin https://github.com/Shahidthaheem005/AVERO.git`, branch `main`; no force-push used.
- Migration commit: `e5f8d3c93c33af4621c2b16af5fcad1bb527c4d9` (`Migrate AVERO platform to Next.js 16 with verified parity and tests`), pushed to `origin/main` and verified with `git ls-remote origin refs/heads/main`; local `main` and `origin/main` match with 0 ahead / 0 behind after fetch.
- Committed: application source, config, `public/`, `data/seed/`, `README.md`, `.env.example`, `.gitignore`, `docs/migration/` (screenshots, diff images, test result JSON, report).
- Excluded by `.gitignore`: `node_modules/`, `.next/`, `next-env.d.ts`, `*.tsbuildinfo`, `.env*` except `.env.example`, `data/phase2/` runtime store, `.vercel/`, logs/OS files.
- Vercel readiness: code/build/config compatible; `NEXT_PUBLIC_SITE_URL` defaults to `https://avero.sperialhq.com`; `vercel.json` not required. Needs Upstash Redis/KV env for durable storage and either no AI or an approved external provider.

## 8. Remaining blockers and risks

1. **Vercel deployment not performed** (explicitly out of scope for this migration) — no Vercel project, environment variables, build hook or domain attachment for `avero.sperialhq.com` exists yet.
2. **Durable Vercel storage dependency** — Upstash Redis (or Vercel KV) credentials must be configured in Vercel; otherwise the app falls back to ephemeral `/tmp` and data is lost across cold starts/instances. Local `file` storage requires a persistent disk if self-hosted.
3. **AI provider** — no local Ollama is running in this environment and no external provider/key/owner approval was supplied. The UI and APIs work and record `needs-provider` errors; real generation on Vercel requires an approved OpenAI-compatible provider (or Ollama on a self-hosted/persistent server). No paid service was configured.
4. **GitHub push** - completed; migration commit `e5f8d3c93c33af4621c2b16af5fcad1bb527c4d9` is on `origin/main` and verified via `git ls-remote`. No blocker remains here.
5. **Residual pixel differences** — 15/40 screenshot pairs have subpixel antialiasing differences only (details in section 5); there are no functional or layout discrepancies.
6. **External network dependency for research search** — public web search and source retrieval rely on DuckDuckGo HTML and target sites being reachable; failures are recorded per source without failing the request, as in the original.

## 9. Handy commands

```powershell
# Build and serve locally
npm install
npm run build
node .\node_modules\next\dist\bin\next start -p 3000 -H 127.0.0.1

# Verification scripts (kept outside the repo in the migration workspace)
node capture.mjs <baseUrl> <outDir> <label>
node compare.mjs <originalDir> <migratedDir> <diffDir>
node test-api.mjs <baseUrl> <originalBaseUrl> <tempDataDir> <report.json>
node test-redis.mjs <baseUrl> <mockLog> <mockMemory> <report.json>
node test-ai.mjs <approvedBaseUrl> <unapprovedBaseUrl> <mockLog> <report.json>
node test-ui.mjs <baseUrl> <report.json>
```
