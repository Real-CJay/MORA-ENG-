---
name: mora-workflow
description: >-
  Automated, conflict-free engineering router for Mora Quiz across UI/motion
  (integrating Emil Kowalski's workflow), interactive prototyping,
  performance/Core Web Vitals, layout stability, mobile-native feel, Supabase
  optimization, and security verification. Automatically selects compatible
  skills per step without owner micromanagement.
---

# Mora Engineering Workflow (Automated Router)

Automatically selects the right skills for **UI/Motion**, **Prototyping**,
**Performance**, **Mobile**, and **Security** in Mora Quiz — keeping tokens
lean and eliminating rule conflicts without asking the owner to name skills.

Read [references/revamp-plan.md](./references/revamp-plan.md) **only** when
planning, starting, or reviewing progress across revamp stages.

## 1. Two Operating Modes (Prevents Design-Lock vs. Exploration Conflicts)

| Mode | When Active | Rule Precedence |
| --- | --- | --- |
| **Production Mode** *(default)* | Any edit to live app files (`index.html`, `quiz_app.js`, `auth.js`, `vendor/react-question/`, CSS, SQL, `service-worker.js`) | **3-tier priority:** (1) Owner's latest decision & `AGENTS.md` safety/data/git guardrails; (2) **Binding active domain skills** + `DESIGN.md` craft rules (apply `apple-design` physics §1–§11, §13 only — skip §12 glass chrome & §15 `system-ui` unless `DESIGN.md` is updated first via promotion); (3) legacy code & older `tests/ui-rules.test.cjs` assertions. If an older test or existing pattern conflicts with a Skill Hard Rule, **stop and escalate to the owner** rather than silently weakening the skill. |
| **Exploration / Prototype Mode** | Isolated sandbox prototypes (e.g., `/prototypes/` with synthetic data, zero production imports) | **Anchored vs. Flexible split.** **Fixed anchors** (inherited from `DESIGN.md`, never drift): calm academic clarity (questions/math/code/diagrams stay the hero; no decorative clutter or fabricated XP locks), Mora's light canvas + `#3B5BFF` blue accent family + truthful semantic colors (green/amber/red; subtle surface warmth/tint tweaks OK, no dark/neon reinventions unless asked), accessibility/contrast minimums (`4.5:1` / `3:1`, readable KaTeX/code, keyboard, `prefers-reduced-motion`), and sandbox safety (zero production edits, synthetic data only, zero auth/DB/storage writes). **Flexible dimensions** (`prototype`, `apple-design`, `emil-design-eng`, `choreograph` compete freely): materials & surface depth (crisp flat vs. subtle translucent glass vs. studio warmth, radii, shadows, button edges), typography & scale, layout rhythm & mobile ergonomics, and motion/spring physics. |

**Promotion rule:** When the owner picks a winning prototype (or hybrid), update
`DESIGN.md` (and `docs/design/contract.json` if tokens/font changed) **first**,
then implement in **Production Mode**.

## 2. Stack & Cross-Skill Overrides

1. **Single motion stack:** **Pure CSS transitions** → **WAAPI** (classic
   light-DOM) → **Motion (`motion/react` via `LazyMotion` + `domAnimation`)**
   inside `tests/question-react-preview/` when springs, `AnimatePresence
   mode="popLayout"`, or `layoutId` are needed. Never install GSAP or ship two
   JS motion libraries.
2. **Canonical motion tokens (Production Mode):** `--mora-ease-out:
   cubic-bezier(0.22, 1, 0.36, 1)` and `--mora-ease-in-out: cubic-bezier(0.77,
   0, 0.175, 1)` until updated post-revamp. Animate compositor `transform`,
   `opacity`, and `clip-path` reveals only (plus Emil's measured accordion
   `height` and brief `<20px` blur crossfade exceptions where appropriate);
   never use `transition: all`.
3. **`vercel-react-best-practices`:** Apply client React rendering, waterfall,
   ref/memo, and bundle-size rules inside `tests/question-react-preview/`;
   **skip** all Next.js/SSR/RSC rules.
4. **`modern-web-guidance`:** Invoke when adopting or refactoring a web
   platform primitive (`fetchpriority`, `content-visibility`, font loading,
   View Transitions, dialogs, sanitization, scrollbars); skip on trivial tweaks
   or pure data/cache work.
5. **Artifact hygiene:** Put temporary traces, CLS videos, and audit plans in
   `.local-reports/` or conversation scratch — never create root `plans/` or
   `out/` directories.
6. **Sequential discipline (1–2 skills per sub-step):** Never dump an entire
   skill suite into one turn. Chain skills cleanly across focused sub-steps
   (e.g., subtract → build → harden → verify) so every skill runs thoroughly
   without clashing output templates or token bloat.

## 3. Automated Flow A — UI, Prototyping & Motion (`ask-emil` 4-Step Loop Integrated)

Every UI/motion stage follows this mandatory 4-step sequence (auto-selecting skills without asking the owner to name them):

1. **Decide / Research (when exploring visual or interaction directions):**
   Switch to **Exploration / Prototype Mode** and run `prototype` (pair with `ui-research` for prior art, `apple-design` for fluid Apple variants, `emil-design-eng` for craft baseline) using isolated synthetic data (~20 multi-genre questions).
2. **Build / Subtract (Pre-Code Skill Gate — mandatory before editing code):**
   - **Pre-Code Skill Gate:** Before editing any UI/motion code, declare the active skill's gate upfront: for multi-element motion (`choreograph`), write the brief **Cast & Cut** list (Lead / Support / Static / Cut) and never patch over a conflicting legacy animation architecture (zero cross-page spotlight dragging, zero stacked container+child transforms, zero input-blocking shields); for single-element polish (`emil-design-eng`), state the **Frequency Gate + exact properties, curve, and duration**. If an existing file, mounted component, or older test conflicts with a Skill Hard Rule, **stop and escalate to the owner** before coding.
   - **Fixing an existing screen that feels off, stuttery, sluggish, or over-animated:** Chain `improve-animations` sequentially, reading **one** mode file per sub-step: `REMOVE.md` (cut bad/excess motion first) → `PERFORMANCE.md` (fix frame drops & DOM/SVG paint) → `INTERRUPT.md` (clean mid-flight retargeting). Use `AUDIT.md` only for repo-wide motion planning.
   - **Surviving-transition handoff rule:** Whenever `REMOVE.md` rewrites a *surviving* `transition-all` or `transition: all`, verify its exact replacement properties and curve with `emil-design-eng` + `RULES.md` — in Tailwind v4, `translate-*`, `rotate-*`, and `scale-*` animate individual CSS properties (`translate`, `rotate`, `scale`), **never** legacy `transform` (use `transition-transform` or list `translate`/`rotate`/`scale` explicitly).
   - **Spatial hover & momentum rule:**
     - **Stationary hit-boxes:** Whenever a button, card, or platform lifts, tilts, or scales on hover, keep the outer interactive hit-box stationary and animate an inner visual layer so the target never slides out from under the pointer on hover.
     - **Daily UI vs. spatial/showcase momentum:** Keep high-frequency daily UI buttons fast and crisp (`150–180ms`, `--mora-ease-out`, `scale(0.97)` press feedback, zero magnetic drag). Reserve continuous spring proximity, velocity-reactive fast-swipe momentum, and multi-element wave reactions for spatial decks and showcase/landing surfaces — driven directly on element `transform` (never React `useState` on pointer move).
   - **Building/polishing a single UI interaction** (button, popover, modal, card, hover/press): Load `emil-design-eng`.
   - **Coordinating 2+ moving elements** (Home carousel, Study Path + mascot + dock, tab/view swaps, App Tour / Quiz Walkthrough): Load `choreograph`.
   - **Drag, swipe, sheet, spring momentum, or same-frame audio+visual sync:** Load `gestures` + `apple-design` (apply Production Mode §12/§15 overrides when editing live code; full freedom in Prototype Mode).
3. **Break & Independently Review (Mandatory Pre-Commit Gate in Production Mode):**
   - **Un-blinded Independent Motion Review:** Before committing or pushing any UI/motion batch, spawn a **fresh read-only `research` subagent** (never self-grade) running `improve-animations/REVIEW.md` + `RULES.md` **plus `choreograph/SKILL.md` Hard Rules whenever 2+ elements move**, across `git diff`, compiled bundle CSS, and any newly mounted modal/child components. **Never** instruct the reviewer to skip mounted components or ignore skill-rule conflicts. Fix every **Block** finding and re-review until **Approve**.
   - **Low-Token Local Playwright Verification:** Run a single local Node/Playwright script against headless Brave (`1440×900`, `1024×768`, `390×844`, `360×800`) — never multi-turn AI browser agents for regression checks — that verifies immediate (`<100ms`) `:hover` / click responsiveness, **both happy paths and close/cancel/back paths (`×`, `Escape`)**, computed `transitionProperty` + `transitionDuration` + mid-transition interpolation, and **1 stitched multi-frame transition contact-sheet PNG** when motion coordinates multiple elements.
   - **Quality & Mobile Checks:** Run `mobile-native` (flagging real-hardware touch/viewport/keyboard checks honestly), `mora-design` (`DESIGN.md` + `check_design.py`), and `break-ui` (for newly built/rebuilt components).
4. **Lock Rule / Test (`learn-taste`):**
   After owner corrections or milestone acceptance, convert unconditional bug patterns into executable tests in `tests/ui-rules.test.cjs` (never add brittle global bans that break legitimate celebration particles, input focus rings, or context-dependent curves; keep those in the `REVIEW.md` gate).

## 4. Automated Flow B — Performance & Stability

Always **measure before editing**:

- **Cold load, reload speed, FCP/LCP, caching, Service Worker, script
  waterfall:** Run `debug-optimize-lcp` or `chrome-devtools` trace first; pair
  with `modern-web-guidance` for native loading primitives (`fetchpriority`,
  `content-visibility`, font preload).
- **Skeleton flicker, jumpy load, font swap, buttons moving before click:**
  Run `fix-layout-shift` (cold throttled 4G at `1440×900` & `390×844`, before
  and after comparison).
- **React re-renders, client fetch waterfalls, bundle splitting
  (`tests/question-react-preview/`):** Apply `vercel-react-best-practices`
  *(client rules only)*.
- **Slow Home / Modules / Study Path / History / Streaks / Supabase RPCs /
  indexes:** Load `supabase-postgres-best-practices` + `supabase`; verify with
  Supabase MCP `get_advisors` (`performance` + `security`).
- **Suspected JS memory leaks / uncleaned listeners or Shadow DOM roots:** Run
  `memory-leak-debugging`.

## 5. Automated Flow C — Security & Verification Gate

Auto-trigger whenever a change touches auth (`auth.js`), sessions/cookies,
`service-worker.js`, caches, `vercel.json` CSP/headers, `api/*`, Supabase
SQL/RPC/RLS/Edge Functions, sanitization/`dangerouslySetInnerHTML`, KaTeX
formatting, or progress/storage keys:

1. **Diff & blast-radius review:** Run `differential-review` and verify
   owner-scoped `userId` cache isolation, logout cache purge,
   `VENDOR_INTEGRITY` SRI, lockstep `?v=` cache versioning, and unchanged
   grading/outbox integrity.
2. **Web/API/config hardening:** Run `security-audit` and `sharp-edges` when
   introducing new caches, endpoints, headers, or SQL RPCs.
3. **Database & RLS check:** Run Supabase MCP `get_advisors` after any SQL,
   migration, or RLS edit.
4. **Local regression & security suite:** Run `node --check <changed js>`,
   `git diff --check`, `node --test tests/ui-rules.test.cjs`,
   `node --test tests/security-boundaries.test.cjs`,
   `node tools/audit_release_security.cjs --runtime-history`, affected contract
   tests, and `python -B tools/check_sync.py`.

## 6. Permanently Excluded Global Skills in Mora

Never auto-load these in Mora Quiz (wrong platform, conflicting engine, or
redundant):
- **Conflicting motion engine:** all 8 `gsap-*` skills.
- **Wrong platform / unused library:** `animate-expo`, `write-swift`,
  `ask-sonner`, `android-cli`, `android-device-hub`, `compose-preview`,
  `firebase*`, `pick-ui-library`.
- **Redundant router / glossary:** `ask-emil` (integrated into Section 3 above),
  `animation-vocabulary` (naming glossary only).
