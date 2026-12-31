# AVERO — Phase 3 Public Website Design Report

**Date:** 2026-12-31
**Scope:** Complete public website for AVERO (Independent AI Growth & Intelligence Platform) inside the existing Next.js 16 app, with the preserved dashboard relocated from `/` to `/workspace`.
**Status:** ✅ **Ready for owner design review — AWAITING APPROVAL.** Phase 3 is **local only**: nothing has been committed, pushed to GitHub, or deployed to Vercel. The live production site (`https://avero.sperialhq.com`, commit `121fc95`) remains untouched.

---

## 1. Local preview

A production build is being served locally at:

- **Preview:** `http://127.0.0.1:4180` (`next start` on the current production build; restart with `npm run build && npm run start` if needed)

| Page | Local URL | Production (after approval) |
| --- | --- | --- |
| Home | `http://127.0.0.1:4180/` | `https://avero.sperialhq.com/` |
| All Growth Solutions | `http://127.0.0.1:4180/growth` | `https://avero.sperialhq.com/growth` |
| Pricing (Proposed) | `http://127.0.0.1:4180/pricing` | `https://avero.sperialhq.com/pricing` |
| About Us | `http://127.0.0.1:4180/about` | `https://avero.sperialhq.com/about` |
| Log in (design preview) | `http://127.0.0.1:4180/login` | `https://avero.sperialhq.com/login` |
| Create account (design preview) | `http://127.0.0.1:4180/register` | `https://avero.sperialhq.com/register` |
| Terms placeholder | `http://127.0.0.1:4180/terms` | `https://avero.sperialhq.com/terms` |
| Privacy placeholder | `http://127.0.0.1:4180/privacy` | `https://avero.sperialhq.com/privacy` |
| **Workspace (preserved dashboard)** | **`http://127.0.0.1:4180/workspace`** | `https://avero.sperialhq.com/workspace` |

---

## 2. Design direction

- **Brand reuse only.** Original logo (`public/assets/avero-symbol.png`, 747×515 transparent), original palette and type:
  - canvas `#e7eaec` / soft glass `#ffffff` / carbon ink `#171a19`
  - lime `#a3d92e` → `#b8ed50` / `#c9f566` (accent, highlights, primary CTA on dark)
  - blue precision accent `#386bff` (info notices, focus rings, roadmap tags)
  - Inter, "Segoe UI", system sans
  - original stroke-icon language, extended with a few matching icons (`link`, `clock`, `file`) in `components/site/SiteIcon.tsx`; the dashboard's own `iconPaths` remain the source.
- **Liquid Glass surface system** (`.av-glass`, floating pill nav, bento/capability cards, glass window frames, dark carbon panels with lime/blue glow). Effects are restrained: soft inner highlights, hairline borders, layered shadows; no heavy gradients, no external UI kit, no template look.
- **Shared floating navbar** on every public page: logo + AVERO wordmark, Home / All Growth Solutions / Pricing / About Us, Log in, Get Started. Sticky glass pill, active indicator (lime dot + raised white pill) + `aria-current`, scroll-shrink state, animated hover, full-screen glass sheet on ≤920 px with index numbers, Escape close, scroll lock, focus-safe `inert` when closed.
- **Shared premium footer** (dark carbon): brand block, Explore links + "Workspace preview" tagged `Prototype`, 7 Growth Solution anchors, Account links, Legal links tagged `Pending`, copyright with dynamic year, demo-data note. No invented socials, legal text or contact details.
- **Micro-interactions & motion:** scroll-reveal via IntersectionObserver (`RevealOnScroll`) with visible content when JS is off (`@media (scripting: none)`) and full `prefers-reduced-motion` support; animated dot-matrix Growth Pulse chart, globe, orbit/vision art, hover lifts, nav underline/dot transitions, auth background orbs/rings.
- **Accessibility:** semantic landmarks, skip-to-content link, single H1 per public page, labeled form controls, visible `:focus-visible` rings, `role="status"` live regions for auth notices, strong ink-on-glass contrast, reduced-motion rules.

---

## 3. Pages delivered

### `/` — Home (premium landing)
1. **Hero** — exact tagline **“Intelligence That Drives Growth.”** and exact description (“AVERO brings research, market intelligence, organic growth strategy and business automation together in one intelligent platform.”); Get Started → `/register`; Explore Growth → `/growth`; animated dot-matrix Growth Pulse visual (labelled *Illustrative · Not live data*).
2. **Platform introduction** — “One intelligent platform for the whole growth journey.” + 4 pillars (Connected intelligence, Organic-first growth, Built for execution, Human oversight).
3. **8 Growth Intelligence cards** — Deep AI Research, Deep Market Analysis, Organic Growth Intelligence, Audience Growth, Content Intelligence, SEO & Google Growth, Campaign Intelligence, Growth Automation (planned) — each linking to its Growth Solutions category with an honest availability badge.
4. **How AVERO Works** — Research → Analyze → Strategize → Execute → Measure → Optimize with availability labels: Research/Measure *In workspace today*; Analyze/Execute *In development*; Strategize/Optimize *On the roadmap*, plus explanatory note.
5. **Authentic workspace preview** — real capture of the preserved `/workspace` window (`.app-window`, 1480×960 from a 1600×1020 viewport) in a glass window frame (`public/assets/site/dashboard-preview.png`), three fact cards, "Open workspace preview" → `/workspace`, and notice that it is accessible for owner testing, not yet protected by authentication.
6. **Business growth opportunities** — 6 opportunity areas + “Opportunity areas, not guarantees… does not guarantee traffic, followers, sales, conversions or viral results.”
7. **Global market intelligence** — dark carbon panel with animated dotted globe, Language / Culture / Search behaviour / Competition chips, "Planned direction" badge, caption that global intelligence is on the roadmap, link to `/growth#organic-growth`.
8. **Platform capabilities** — bento grid: Intelligence, Creation, Visibility, Automation, Analytics.
9. **AI workflow concepts** — 3 illustrative concept cards (Weekly growth review, Content intelligence loop, Market entry scan) each tagged Concept.
10. **Final CTA** — “Growth is a system. Let’s build yours.” with Get Started + Explore Growth and pricing-placeholder footnote.
11. **Footer.**

### `/growth` — All Growth Solutions
- Hero with coverage card: **7 capability areas, 36 capabilities, 14 in workspace today, 22 on roadmap**.
- Sticky category navigation (7 anchors, scroll-spy, horizontally scrollable on mobile) and legend.
- “How to read this page” notice: meanings of *In workspace today* / *On the roadmap*; no capability guarantees traffic, followers, sales, conversions or viral results.
- 7 categories / 36 glass capability cards:
  | # | Category | Capabilities | Notes |
  | --- | --- | --- | --- |
  | 01 | Research & Intelligence | 6 | Deep AI Research, Growth Opportunity Discovery *In workspace today*; 4 on the roadmap |
  | 02 | Organic Growth | 6 | Social Media Growth *In workspace today*; 5 on the roadmap |
  | 03 | Content & Creative | 5 | Viral Content Intelligence, AI Content Studio, AI Visual Studio *In workspace today*; 2 on the roadmap |
  | 04 | Search & Visibility | 5 | SEO Intelligence, Google Growth, Keyword Research *In workspace today*; 2 on the roadmap |
  | 05 | Campaigns & Conversion | 5 | Campaign Management, Lead Generation, Campaign Performance Analysis *In workspace today*; 2 on the roadmap |
  | 06 | Autonomous Intelligence | 5 | All 5 on the roadmap + blue status note: every capability in this category is planned; no AI agents are running or taking actions today |
  | 07 | Analytics & Reporting | 4 | Growth Analytics, Performance Monitoring *In workspace today*; 2 on the roadmap |
- Closing dark CTA → workspace preview + register.

### `/pricing` — Proposed plans (design-only)
- Hero: “Simple plans, still taking shape.” + “Proposed · not final” badge and notice.
- Monthly / Yearly segmented toggle (design-only, `aria-pressed`, animated thumb, note that it is not connected to any payment system; Pro/Business bill lines switch to “Billed yearly · annual total $XXX placeholder”).
- 3 plan cards: **Free $0**, **Pro $XX** (dark featured), **Business $XX** — every price has a `Placeholder` tag; cards labelled *Proposed* / *Proposed focus*; CTA notes “Design preview · no payment collected”; CTAs → `/register`; footnote that nothing is an offer and no checkout/payment/subscription system is connected.
- Comparison table: 4 groups (Workspace, Growth intelligence, Automation & control, Support & billing), 15 feature rows with `Included`, `TBD`, `Roadmap`, `Planned` and `—` placeholder cells; horizontally scrollable with hint on small screens; explanatory note under the table.
- 8 FAQs in native `<details>` (pricing finality, payments, Free plan, AI limits, Pro vs Business, guarantees, availability, workspace use today).
- Closing CTA. **No payment/subscription code, no checkout, no real prices or commercial commitments.**

### `/about` — About AVERO
- Hero + “At a glance” card: What it is (AI Growth & Intelligence Platform), Who it serves (ambitious businesses and the teams behind them), Independence (a standalone platform, not tied to one business or industry), Pilot workspace (MoonZee — the first pilot shaping the platform), Current stage (working prototype with clearly labelled demo data).
- Introduction “Why AVERO exists.” — explicitly independent (not a MoonZee product); MoonZee is the initial pilot workspace used to shape and test the platform.
- Mission + Vision cards; Growth philosophy (6 principles); Technology (provider-flexible AI, workspace-first architecture, adaptable storage, security still evolving) with prototype-foundations stack card.
- Autonomous intelligence vision (dark panel): human approval gates, sources stay traceable, no silent publishing, clear limits & oversight; explicit status “Vision, not available today”; animated orbit graphic.
- Organic growth approach (5 steps) + no-guarantees note.
- Future development direction (6 direction cards, "Direction" tags) + note “This is a direction, not a commitment.”
- Closing light CTA. **No fabricated stats, customers, partnerships, testimonials or awards.**

### `/login` & `/register` — Auth design previews (not connected)
- Animated glass background (orbs, dashed rings, dot grid) + two-column Liquid Glass panel: dark brand side (logo, tagline, points, design-preview disclaimer) and form side.
- **Login:** Welcome back, email, password with show/hide, Remember me, Forgot password?, Log in, Continue with Google / GitHub, Create an account link, Back to home.
- **Register:** Full name, Email, Password + Confirm password (both with show/hide, “8+ characters (proposed)” hint), proposed Terms/Privacy acknowledgement links, Create account, Continue with Google / GitHub, Log in link.
- **Safety:** uncontrolled inputs, `method="post"`, `onSubmit` only calls `preventDefault()` and shows an inline `role="status"` notice (“…isn’t connected yet… no credentials were sent or stored”). No fetch/XHR, no localStorage/sessionStorage/cookies, no simulated success, no navigation. Forgot-password and social buttons show notices only. `robots: noindex, follow` on `/login`, `/register`, `/terms`, `/privacy`.

### `/terms` & `/privacy` — Real placeholder pages
- “Legal · Pending” pill, H1 (Terms of Service / Privacy Policy), lead “This document has not been published yet. No legal terms are in effect.”, glass card “In preparation” + “Pending review” badge explaining the document is being prepared and has not been finalized or legally reviewed; back-to-home / create-account (design preview) actions. **No legal text invented.**

---

## 4. Architecture & isolation

- Public pages live in a new route group **`app/(site)/`** with its own `layout.tsx` that imports `../site.css` and wraps `<PublicNav />`, `<RevealOnScroll />`, `<main id="main">`, `<PublicFooter />`.
- Every public page exports its own `metadata` (title, description, Open Graph where relevant). `/workspace` is outside `(site)` and keeps the untouched root layout metadata (`AVERO · Growth intelligence`).
- **`app/site.css`** is fully scoped under `.av-site` / `.av-*`; base element resets use `:where()` inside `.av-site`; nothing targets `#app`, `.app-window`, `.sidebar` or dashboard classes. `app/globals.css` was **not modified**.
- Dashboard entry moved from `app/page.tsx` → **`app/workspace/page.tsx`** (file content byte-identical to `HEAD:app/page.tsx`; renders `<AveroApp />` unchanged).
- `public/assets/site/dashboard-preview.png` is an authentic element screenshot of the real `/workspace` `.app-window`.
- Content data lives in `lib/site-data.ts`; visuals/components in `components/site/`.

---

## 5. Files

### Created
| Area | Files |
| --- | --- |
| Public routes | `app/(site)/layout.tsx`, `app/(site)/page.tsx`, `app/(site)/growth/page.tsx`, `app/(site)/pricing/page.tsx`, `app/(site)/about/page.tsx`, `app/(site)/login/page.tsx`, `app/(site)/register/page.tsx`, `app/(site)/terms/page.tsx`, `app/(site)/privacy/page.tsx` |
| Moved dashboard | `app/workspace/page.tsx` (verbatim move of `app/page.tsx`) |
| Styles | `app/site.css` |
| Components | `components/site/SiteIcon.tsx`, `SiteLogo.tsx`, `RevealOnScroll.tsx`, `PublicNav.tsx`, `PublicFooter.tsx`, `GrowthPulse.tsx`, `GlobeVisual.tsx`, `GrowthCategoryNav.tsx`, `PricingPlans.tsx`, `AuthShell.tsx`, `AuthForm.tsx` |
| Content | `lib/site-data.ts` |
| Asset | `public/assets/site/dashboard-preview.png` |
| Design docs / evidence | `docs/design/REPORT.md`, `docs/design/verification/*.json` (5 files), `docs/design/screenshots/{desktop,mobile}/*.png` (18 files), `docs/design/screenshots/capture-log.json` |

### Modified / deleted
| Path | Change |
| --- | --- |
| `app/page.tsx` | **Deleted** — moved verbatim to `app/workspace/page.tsx` |
| `README.md` | Updated for `/workspace`, public routes, Phase 3 verification and docs |
| `docs/migration/screenshots/pixel-compare.json` | **Pre-existing** working-copy modification, left untouched |

### Explicitly untouched
`app/globals.css`, `app/layout.tsx`, `components/AveroApp.tsx`, `components/Shell.tsx`, `components/ui.tsx`, `components/app-context.ts`, `components/screens/*`, `lib/types.ts`, `lib/data.ts`, `lib/server/*`, `app/api/phase2/*`, `data/seed/*`, `next.config.ts`, `vercel.json`, `package.json`, `package-lock.json`. Zero diffs against `HEAD`.

---

## 6. Verification

All checks run on the local production build (`next start -p 4180 -H 127.0.0.1`) with Playwright + headless Chrome (`reducedMotion: "reduce"`).

| Check | Result | Evidence |
| --- | --- | --- |
| `npm run lint` | **Pass** — 0 errors, 0 warnings | terminal |
| `npm run typecheck` | **Pass** | terminal |
| `npm run build` | **Pass** — Next.js 16.5.3 (Turbopack); 11 static pages (`/`, `/about`, `/growth`, `/login`, `/pricing`, `/privacy`, `/register`, `/terms`, `/workspace`, `/_not-found`…) + 6 dynamic API routes | terminal |
| Responsive matrix (9 routes × 1920/1440/1024/768/390) | **803/803 passed** | `verification/site-matrix.json` |
| Interaction flows | **151/151 passed** | `verification/site-flows.json` |
| Workspace functional flow | **49/50 passed** — only failure is the Vercel-only `x-matched-path` header check, inapplicable to a local server | `verification/workspace-flow.json` |
| Workspace pixel parity vs Phase 2 production dashboard | **Byte-identical** desktop 1440×1000 and mobile 390×844 — 0 differing pixels | `verification/workspace-pixel-parity.json` |
| Phase 2 API smoke | **10/10 passed** | `verification/api-smoke.json` |
| Final screenshots | 18 captures (9 routes × desktop 1440×900 + mobile 390×844), 0 console errors | `screenshots/capture-log.json` |

**Matrix detail (per route × width):** HTTP 200; `lang="en"`; title + meta description; **no horizontal overflow** (`scrollWidth <= innerWidth`) and **no visible overflow offenders** outside clipped/scrollable containers; single H1 on public pages; logo + every image loaded; every `[data-reveal]` element revealed after scrolling; all interactive controls have accessible names; `noindex` on login/register/terms/privacy and indexable elsewhere; `/workspace` keeps the root title and no public chrome; zero console errors, page errors, failed requests or HTTP ≥ 400; all 16 internal link targets return 200.

**Flows detail:** exact tagline/description; 8 intelligence cards; 6 workflow steps in order with availability labels; 6 opportunity cards + no-guarantee disclaimer; authentic preview image 1480×960; preview CTA opens `/workspace`; client-side nav tour (single document load) with active indicators, correct headings, scroll reset and logo home link; shared chrome on every public route; mobile menu open/lock/Escape/navigate/CTA at 390 px; tablet 768 px and desktop 1440 px nav modes; growth 7/36 counts, per-category 6/6/5/5/5/5/4, category 06 status note, anchors + scroll-spy active states and sticky-header offset; pricing 3 plans, placeholder prices, featured Pro, toggle state/notes without price changes, no payment controls, 4 groups + 15 feature rows, 8 FAQs, CTAs → `/register`, mobile table scroll containment; login/register masking, show/hide, notices, zero network requests, empty browser storage, no navigation; legal placeholder copy; About section coverage, MoonZee pilot-only wording, absence of fabricated stats/customers/testimonials, vision badge contrast.

**Workspace preservation:** `app/workspace/page.tsx` equals `HEAD:app/page.tsx`; all 15 modules, 3 workbenches (seed draft/report/chat loaded from API), search-triggered Phase 2 load quirk, Overview interactions, notification/business menus, mobile sidebar behaviour and Phase 2 APIs verified; desktop and mobile screenshots are byte-identical to the Phase 2 production baseline.

---

## 7. Screenshots

Full-page captures at **desktop 1440×900** and **mobile 390×844** (workspace at viewport size), `reducedMotion: "reduce"`:

| Page | Desktop | Mobile |
| --- | --- | --- |
| Home | `docs/design/screenshots/desktop/home.png` | `docs/design/screenshots/mobile/home.png` |
| All Growth Solutions | `docs/design/screenshots/desktop/growth.png` | `docs/design/screenshots/mobile/growth.png` |
| Pricing (Proposed) | `docs/design/screenshots/desktop/pricing.png` | `docs/design/screenshots/mobile/pricing.png` |
| About Us | `docs/design/screenshots/desktop/about.png` | `docs/design/screenshots/mobile/about.png` |
| Log in (design preview) | `docs/design/screenshots/desktop/login.png` | `docs/design/screenshots/mobile/login.png` |
| Create account (design preview) | `docs/design/screenshots/desktop/register.png` | `docs/design/screenshots/mobile/register.png` |
| Workspace (preserved dashboard) | `docs/design/screenshots/desktop/workspace.png` | `docs/design/screenshots/mobile/workspace.png` |
| Terms placeholder (extra) | `docs/design/screenshots/desktop/terms.png` | `docs/design/screenshots/mobile/terms.png` |
| Privacy placeholder (extra) | `docs/design/screenshots/desktop/privacy.png` | `docs/design/screenshots/mobile/privacy.png` |

---

## 8. Remaining blockers & decisions needed from the owner

### Required before any push / deploy
1. **Design approval** for the complete public website (layout, typography, glass treatment, content, motion).
2. **Pricing decisions:** final prices, currency, monthly/yearly amounts and discount, limits/allowances for Free/Pro/Business, which comparison cells are real vs TBD/Roadmap, and final commercial/refund terms. All are currently placeholders.
3. **Legal content:** Terms of Service and Privacy Policy must be written/reviewed by the owner or counsel before replacing the “Legal · Pending” placeholders.
4. **Authentication decision:** real auth, account persistence, session security and protection for `/workspace` are not implemented. Until then `/workspace` is publicly reachable and must not be represented as secure; auth screens remain design-only.
5. **Pilot naming approval:** `/about` and the public copy keep MoonZee as the initial pilot workspace only; confirm whether the public site should mention MoonZee at all before launch.

### Known limitations (intentional for this phase)
- `/workspace` is accessible without authentication for owner testing; dashboard data is illustrative/demo only.
- No live integrations, external analytics, payments, email or autonomous agents exist; capability copy marks these as roadmap/vision.
- Production Vercel deployment for Phase 3 has not been performed (by instruction). Existing production remains at commit `121fc95` with the old root dashboard.
- Pre-existing uncommitted modification `docs/migration/screenshots/pixel-compare.json` was left untouched.

---

## 9. Approval status

**AWAITING OWNER DESIGN APPROVAL.** No commit, no `git push`, and no Vercel deploy have been made for Phase 3.

After explicit owner approval, the next steps are: (1) stage and commit the Phase 3 files (leaving `pixel-compare.json` out of the commit), (2) push to `origin/main`, (3) deploy with Vercel and re-run the production verification against `https://avero.sperialhq.com` (including `/workspace` and the `/api/phase2/*` routes), and (4) update the report with the production commit/deployment IDs.
