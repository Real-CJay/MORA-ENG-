# Mora Quiz Performance, Design Exploration, Motion & Security Revamp Plan

Reference roadmap for `.agents/skills/mora-workflow/SKILL.md`. Load this file
only when planning, starting, or checking progress across stages.

## Target Budgets

| Metric | Current Baseline | Target |
| --- | --- | --- |
| Cold First Contentful Paint (public) | ~5.88 s (67 blocking scripts) | < 1.5 s (≤ 3 critical scripts) |
| Warm cached reload | ~1.50 s | < 0.4 s |
| Largest Contentful Paint (LCP) | > 4 s | ≤ 2.5 s |
| Interaction to Next Paint (INP) | Spikes on hover/scroll/mount | ≤ 200 ms |
| Cumulative Layout Shift (CLS) | Skeleton restart + font swap | 0 |
| Returning signed-in Home / You | Multi-second full-pack storm | < 0.8 s (stale-while-revalidate) |
| Animation frame rate | Stuttery on platforms/carousel/guides | Steady 60 fps, 0 spotlight drift |

## Installed Active External Skills

Already installed and auto-routed by `SKILL.md`:
- `vercel-react-best-practices` *(client React rendering, waterfalls, bundles)*
- `differential-review`, `security-audit`, `sharp-edges` *(security & diff gates)*
- Emil Kowalski UI/motion suite (`emil-design-eng`, `improve-animations`, `choreograph`, `gestures`, `apple-design`, `prototype`, `fix-layout-shift`, `mobile-native`, `break-ui`, `ui-research`, `learn-taste`)
- `chrome-devtools`, `debug-optimize-lcp`, `memory-leak-debugging`, `modern-web-guidance`, `supabase`, `supabase-postgres-best-practices`

---

## Staged Execution Plan (One Scoped Stage = One Reversible Checkpoint)

Execution order (owner-approved): **Stage 0 → Performance Stages 1–3 → Stage P (Prototypes) → UI/Motion/Guide Stages 4–7**.

### Stage 0 — Baseline Capture (Read-Only)
- **Skills:** `debug-optimize-lcp` + `fix-layout-shift` *(audit only)* + `improve-animations` (`AUDIT.md`, quick mode).
- **Deliverable:** Save cold/warm FCP, LCP subpart breakdown, network request counts (Landing, Home, Study Path, You/History), and throttled-4G CLS videos (`1440×900` & `390×844`) into `.local-reports/revamp-baseline/`.
- **Housekeeping:** Confirm no stray `package.json`/`node_modules` sits at repo root (React deps stay strictly inside `tests/question-react-preview/`).

### Stage 1 — Instant Boot, Caching & Startup Split (Production Mode)
- **Skills:** `debug-optimize-lcp` + `modern-web-guidance` + `mobile-native` + Security gate.
- **Scope:**
  - `service-worker.js`: serve versioned `?v=<N>` assets **cache-first** from `APP_SHELL_CACHE`; trim KaTeX precache to `.woff2` only; preserve `VENDOR_INTEGRITY` SRI and offline fallbacks.
  - `vercel.json`: add `Cache-Control: public, max-age=31536000, immutable` for versioned/hashed `/vendor/*` and `/js/*` paths without weakening CSP/security headers.
  - `index.html` & loader: lazy-load Admin Studio (~320 KB), KaTeX (~273 KB), Lottie/mascot clips, and non-initial routes; bundle/defer classic startup scripts; preload `InterVariable.woff2` across all viewports with metric-matched fallback; remove `maximum-scale=1` (use `16px` mobile inputs per `mobile-native`).
- **Checks:** `tests/offline.test.cjs`, `tests/runtime.test.cjs`, `tests/security-boundaries.test.cjs`, `tools/audit_release_security.cjs --runtime-history`, `python -B tools/check_sync.py`.

### Stage 2 — Zero Skeleton Stutter & Zero Layout Shift
- **Skills:** `fix-layout-shift` + `vercel-react-best-practices`.
- **Scope:**
  - `quiz_app.js`: stop `wasSkeleton` from triggering `void app.offsetWidth` and restarting `app-view-enter` while a page is still loading.
  - `js/app_desktop_home.js`: remove the all-or-nothing reveal gate (`!revealed && ... detailReady`) so the stable Home frame, nav, greeting, and streak card appear immediately and hydrate per-slot without tearing down skeletons.
  - `tests/question-react-preview/src/live-*.tsx`: remove synchronous `flushSync()` mounts where concurrent rendering is safe.
- **Checks:** `fix-layout-shift` before/after throttled-4G videos (`CLS = 0`), `tests/desktop-home.test.cjs`, `tests/desktop-shell.test.cjs`, `tests/ui-rules.test.cjs`.

### Stage 3 — Fast Data Architecture (Home, Modules, Study Path, History & Streaks)
- **Skills:** `supabase-postgres-best-practices` + `supabase` *(MCP `get_advisors`)* + `vercel-react-best-practices` + Security gate.
- **Scope:**
  - Replace the N×3 Edge Function full-pack download storm (`js/app_home_data.js`, `quiz_app.js:loadRemoteCatalog`, `js/app_you.js:loadScope`) with a lightweight module-summary index (1 request vs 34–64+) backed by one shared owner-scoped cache.
  - Decouple `readFlags()` in `js/app_you.js` so Streaks and History never wait on flagged-question preview downloads.
  - Replace client-side 30,000-row scans in `auth.js:dbLoadLearningSnapshot()` and duplicate `dbLoadHistory()` calls with a pre-aggregated, RLS-safe Supabase SQL RPC + owner-scoped stale-while-revalidate cache.
  - Replace eager 250-request Home `prefetch()` with intent-based prefetch on hover/focus.
- **Security Invariants:** Strict `user_id` isolation, logout cache purge, zero changes to progress keys/outbox/grading integrity, Supabase security advisor clean.
- **Checks:** `tests/database.test.cjs`, `tests/v2-progress-*`, `tests/v2-history-*`, `tests/home-learning.test.cjs`, `tests/security-boundaries.test.cjs`, `python -B tools/check_sync.py`.

### Stage P — Live Interactive Design Prototypes (Exploration / Prototype Mode)
*(Runs on top of the fast Stages 1–3 foundation with zero edits to production files, following the Anchored vs. Flexible split in `SKILL.md`.)*
- **Skills:** `prototype` + `apple-design` + `emil-design-eng` + `choreograph` + `mobile-native`.
- **Scope:** Build an isolated Vite prototype sandbox with **~20 synthetic multi-genre questions** (MCQ, KaTeX math, figure/diagram, code output, numeric/matching) + synthetic Home, Study Path, and You cards behind an instant full-size Variant Picker (`1`–`4` keys):
  - **Variant 1 — Mora Crisp:** Pure-white academic precision, crisp hairlines, tight snappy motion.
  - **Variant 2 — Apple Fluid:** Subtle translucent chrome, layered depth, optical typography, critically damped springs (`bounce: 0`), same-frame audio+visual sync.
  - **Variant 3 — Editorial Studio:** Refined neutral canvas, expressive typography pairing, generous rhythm, calm micro-choreography.
  - *(Optional Variant 4 if needed for comparison.)*
- **Outcome:** Test live on desktop and real phone, select winning direction (or hybrid), then update `DESIGN.md` + `docs/design/contract.json` cleanly before Stages 4–6.

### Stage 4 — Subtract Bad/Excess Motion & Apply Chosen Direction Foundation
- **Skills:** `improve-animations` (`REMOVE.md` → `PERFORMANCE.md` → independent `REVIEW.md` gate) + `emil-design-eng` *(for surviving transitions)* + `vercel-react-best-practices`.
- **Scope:**
  - Lock final motion/color/typography tokens from Stage P into `DESIGN.md` + `docs/design/contract.json`.
  - `MoraLandingPage.tsx`: move `scrollProgress` & `heroTilt` out of React `useState` into refs/compositor transforms, remove the 95 ms JS scroll hijack, fix the `00:14` blank-white flash caused by `key={activeCurriculum.id}` unmounting, pause offscreen SVGs with `IntersectionObserver`, and cut `stroke-dashoffset`/`background-position` repaints.
  - Eliminate Windows Chromium/Brave temporary text-blur triggers (owner-reported 2026-12-31): replace whole-page `#app.app-view-enter` `translateY(6px)` transform with opacity-only fade, remove `scale()` on text cards/modals/hover tiles (`desktop_ui.css`, `modules-pages.css`), finish keyframe transforms on `transform: none` instead of `both` holding `translateY(0)`/`scale(1)` (`home_carousel.css:52-53`, `desktop_ui.css`), and remove permanent `will-change: transform` from static sticky text panels (`.mora-path-summary`, `.mora-path-toolbar`, `.mora-path-dock`).
  - Remove `transition: all`, layout-property transitions (e.g. `.mora-path-modes--morph` `width: 50% ↔ 38%/62%`), and 100+/day keyboard motion; gate hover animations with `@media (hover: hover) and (pointer: fine)` + `prefers-reduced-motion`.
- **Checks:** `tests/ui-rules.test.cjs`, `npm run build:bundles`, desktop + mobile renders.

### Stage 5 — Signature Motion & Mobile-Native Polish
- **Skills:** `emil-design-eng` + `choreograph` + `improve-animations` (`INTERRUPT.md` → independent `REVIEW.md` gate) + `gestures` + `apple-design` + `mobile-native`.
- **Scope:**
  - `HomeView.tsx`, `home_carousel.css`, & `js/app_desktop_home.js`: fix the 368 px 4×-speed carousel wraparound (exit past clip edge → invisible wrap → enter cleanly in the same direction), replace hover `useState` with capability-gated CSS `:hover` on stationary hit-boxes, and remove the sticky 240 ms touchpad wheel lock on Home topics.
  - `StudyPathView.tsx`, `js/app_path_mascot.js`, `path_mascot.css`, `desktop_ui.css`, `js/mascot_player.js`: replace platform hover `useState` with capability-gated CSS `:hover` on stationary platform hit-boxes, coordinate platform selection + scroll + mascot + dock into one interruptible target (no 210+260 ms lag queue), move mascot with integer-snapped GPU `transform: translate3d(...)` instead of `left`/`top`, and isolate Lottie layout (`lottie-light.min.js` is SVG-only; keep provenance hash intact and defer engine replacement to optional Stage 7b Rive).
  - Mobile-native pass (`mobile-native`): tactile `:active` `scale(0.97)`, `touch-action: manipulation`, `-webkit-tap-highlight-color: transparent`, `user-select: none` on controls, `100dvh`/`100svh`, safe-area insets, `overscroll-behavior: contain` on inner scrollable panels, capability-gated `@custom-variant hover` across all Shadow DOM stylesheets, fix `<620px` mobile `Modules`/`You` top heading clearance under the 2-row `96px` `.nav-bar` (scroll reset + `<620px` `scroll-padding-top`), and real-hardware checklist.
- **Checks:** `tests/home-carousel.test.cjs`, `tests/mascot-controller.test.cjs`, `tests/ui-rules.test.cjs`, independent `REVIEW.md` subagent, desktop + mobile Brave mid-flight verification.

### Stage 6 — Real-UI App Tour & Quiz Walkthrough
- **Skills:** `choreograph` + `emil-design-eng` + `mora-design` + independent `REVIEW.md` gate.
- **Scope:**
  - Replace duplicated fake mockup UI (`AppTourDemo.tsx`, `QuizWalkthroughDemo.tsx`) with a thin guided spotlight layer over the real `HomeView`, `StudyPathView`, and `QuestionPlayerView` fed isolated synthetic demo data (zero real writes/progress), keeping stationary hit-boxes on all interactive guide targets.
  - Replace `easeOutQuint` + full-screen SVG `<mask>` + per-frame `offsetHeight` thrash with an integer-snapped (`Math.round`), GPU-composited spotlight and ordered choreography (*settle layout/scroll → glide highlight → reveal readable copy → user-paced cue*).
  - Fix crisp font rendering on Windows ClearType (no persistent `will-change: transform` or `scale()` on static reading cards).
  - Remove the hardcoded `14% → 52% → 86% → 100%` fake loader and rigid pace-lock countdown bars.
- **Checks:** `npm run build:bundles`, `tests/ui-rules.test.cjs`, frame-by-frame scrub at 25% speed, desktop + mobile visual review.

### Stage 7 — Final Review Gate, Taste Lock-In & Optional Rive Mascot
- **Skills:** `break-ui` + independent `improve-animations` (`REVIEW.md`) + Security gate + `mora-design` + `learn-taste`.
- **Scope:**
  - Compare final traces, request counts, and CLS videos against Stage 0 baseline.
  - Run `tests/ui-rules.test.cjs`, `tools/check_sync.py`, `tools/check_design.py`, and security regression checks.
  - Run `learn-taste` after owner acceptance to persist approved motion/visual rules cleanly into `DESIGN.md` / `tests/ui-rules.test.cjs`.
  - *(Optional Stage 7b, separate approval):* Convert the 10 mascot Lottie JSONs (~3.5 MB) into one compact Rive (`.riv`, ~30–80 KB) GPU state machine.
  - *(Deferred Post-Revamp — Dedicated Landing Page Redesign, owner-noted 2026-12-31):* Upgrade the guest landing page into a more sophisticated showcase using stationary hit-boxes plus continuous spring proximity / fast-swipe velocity momentum on showcase cards and interactive heroes, and replace `AuthenticMoraPathStage`'s recreated CSS platforms with the real lightweight `Platform` component (pure SVG/CSS from `src/modules/Platform.tsx`, inheriting Stage 5 upgrades while keeping cold landing FCP fast without eagerly loading Lottie).
