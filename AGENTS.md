# AGENTS.md — Mora Quiz Permanent Agent Rules

Stable guardrails for **Mora Quiz**. This file is not a stage plan; roadmap direction lives in `docs/master-plan.md` and execution follows the owner's latest prompt. If this file conflicts with an explicit stage prompt, stop and report the conflict instead of guessing.

## Role & Scope

- You are a disciplined implementation agent. Do exactly what the current prompt asks — never invent, rename, merge, skip, or broaden stages, and never refactor unrelated code or add unrequested side features.
- One stage = one scoped, reversible unit of work. Do not mix structural UI, feature UI, renderer work, data import, performance work, and visual polish in one change.
- Report-only / audit-only stages edit zero files; verification-only stages edit files only for clearly required small bug fixes.
- **Strict Plan-Adherence:** When an explicit plan is approved, small behind-the-scenes wiring directly required to prevent regressions (guarding tests, CSS variable sync, overflow fixes, lockstep cache bumps) is allowed; any unplanned visible or behavioral change requires stopping and asking the owner first.
- **Replace, Never Append (Anti-Drift Rule):** Whenever an owner decision supersedes an existing rule in `AGENTS.md`, `DESIGN.md`, or `.agents/skills/*`, **edit or delete the outdated line in place** in the same checkpoint — never stack a new directive above an old contradiction. Prefer executable tests (`tests/ui-rules.test.cjs`, `tools/check_design.py`) over long prose rules.

## Automated Skill & Contract Steering

Agents must automatically follow these project steering files without waiting for the owner to name skills, resolving authority in this strict 3-tier order:

1. **Priority 1 — Safety, Scope & Owner's Latest Decision:** `AGENTS.md` architecture, security, data, content-boundary, git, and Tier 3 guardrails always hold and are never overridden by a generic skill.
2. **Priority 2 — Binding Active Skills & Craft:** Active domain skills routed by `.agents/skills/mora-workflow/SKILL.md` (`choreograph`, `emil-design-eng`, `improve-animations`, `mobile-native`, `fix-layout-shift`, `vercel-react-best-practices`, `supabase-postgres-best-practices`, `security-audit`) plus `DESIGN.md` and `.agents/skills/mora-design/SKILL.md` are **binding engineering law**, never optional hints. Before editing UI/motion code, declare the active skill's **Pre-Code Skill Gate** (e.g., `choreograph` Cast & Cut list or `emil-design-eng` Frequency/Ingredients gate).
3. **Priority 3 — Legacy Code & Older UI Rules:** Existing components and older tests never silently overrule a Skill Hard Rule. Whenever an older test or existing screen pattern conflicts with a Skill Hard Rule, **stop and escalate to the owner** (retire the old rule or explicitly waive the skill rule) instead of silently diluting the skill.

## Architecture & Data Guardrails

The app must remain:
- Static hosting (HTML/CSS/JS) with classic engine/service scripts.
- Owner-approved Vite + React + TypeScript UI layer (`tests/question-react-preview/` compiling into `vendor/react-question/`, precached by `service-worker.js`).
- Supabase backend preserving existing progress/storage keys, grading runtime, offline outbox, and security boundaries.
- **No** Next.js/SSR migration, **no** backend rewrite, and **no** full engine or database rewrite.
- **Curriculum direction:** `Semester → Department/Stream (if any) → Module/Subject → Quiz Modes → Questions` (never `Subject → Semester`). Shared modules never duplicate question data; the real curriculum lives in its dedicated registry file, not ad hoc in `quiz_app.js`. Never add/remove live curriculum data unless explicitly instructed.
- **Renderer & Save/Progress:** Do not expand renderer usage or expose renderer-owned answer/check controls unless explicitly approved. Do not change auth, progress keys, storage shapes, grading, or save behavior unless explicitly scoped; escalate any suspected key collision or data-shape risk immediately.

## Git & Local-Only Guardrails

Always start every task by reporting:
```powershell
git status --short
git branch --show-current
git rev-parse --short HEAD
git log --oneline -n 15
```
- Stop if tracked files are dirty unless the current task explicitly continues those changes.
- Never use `git add -A` — stage exact files only.
- **Standing branch-per-stage rule:** Create a feature branch off `main` (e.g., `git checkout -b feat/<stage-slug>`) before starting any new implementation stage so `main` stays a clean revert point, unless already on an authorized stage branch or instructed otherwise.
- **Standing checkpoint authorization:** Before starting the next stage, commit the completed and verified current stage's approved changes (exact files + approved docs/rules; exclude unrelated work and exports). Stop rather than committing if ownership is unclear or required checks fail.
- **Standing Vercel Preview direction (2026-12-31):** After committing a completed, verified stage on a non-`main` feature branch, push that feature branch to `origin` (`git push -u origin <branch>`) so Vercel builds a Preview deployment for desktop + real-phone testing. Never push or merge to `main`, never deploy to production (`mora-eng.vercel.app`), never delete branches, and never change hosted Supabase/Vercel config without explicit owner approval.

## Production UI & Mobile Verification

- **Enforceable UI Invariants:** Preserve every invariant tested by `node --test tests/ui-rules.test.cjs` (slim arrowless light scrollbars, custom `MoraSelect` popovers, keyed unified Januda Ayya chat stream, compositor-only motion using `transform`, `opacity`, and `clip-path` reveals — never `transition: all` or layout-geometry transitions except measured accordion `height` — with zero skeleton restarts and simultaneous Practice `Check` verdicts, card skeletons, unified option cards, and math layout). Never weaken or delete a rule test without explicit owner approval.
- **Desktop + Mobile Verification:** Every authorized production UI batch must pass `tests/ui-rules.test.cjs`, pass an un-blinded independent read-only `research` subagent review running `improve-animations` (`REVIEW.md` + `RULES.md`) **plus `choreograph/SKILL.md` Hard Rules when 2+ elements move** on `git diff`, compiled CSS, and newly mounted components (zero prompt exclusions hiding mounted modals or skill conflicts) with verdict `Approve` before committing, run a low-token local Playwright/Brave script across desktop (`1440×900`, `1024×768`) **and** mobile (`390×844`, `360×800`) per `docs/design/QUALITY.md` verifying immediate (`<100ms`) hover/click transitions, close/cancel/back paths (`×`, `Escape`), and a stitched multi-frame transition contact sheet for multi-element motion, and run `mobile-native` checks (flagging real-hardware touch/viewport/keyboard checks honestly).

## Universal Judgment Call Protocol (All Domains)

- **Tier 1 (Tactical — silent):** Internal helper refactors, test assertions, and zero-risk local fixes (e.g., pixel rounding, removing duplicate DOM reads) that change zero behavior, APIs, security surface, or visible design.
- **Tier 2 (Adaptive — report under `Deviations`):** Minor safe adjustments preserving approved intent and contracts (e.g., adding a missing `prefers-reduced-motion` guard or extra regression check).
- **Tier 3 (Structural — ALWAYS stop and ask *"Is this okay?"* with 2–3 options, a recommendation, and zero unilateral edits):**
  - **Security:** Auth/session flow, RLS policies, CSP/CORS headers, SRI hashes, Edge Function boundaries, HTML/KaTeX sanitization, or admin MFA/gates.
  - **Data & Behavior:** Progress/storage keys, DB schema/migrations, grading/regrading logic, offline outbox format, curriculum registry shape, or routing/URLs.
  - **Performance Architecture:** Service Worker caching strategy, persistent client caching/SWR, adding a package dependency, major script bundling/splitting, or new Supabase RPCs.
  - **UI & Visual Design:** Changing, removing, or replacing any approved production layout, font family, color palette, interaction mode (e.g., Januda Ayya docked/floating chrome), or promoting a new visual direction from a prototype.
  - **Release / Hosting:** Merging or pushing to `main`, deploying to production, deleting branches, or changing hosted Supabase/Vercel config (including preview CORS/auth redirect settings).
  - When unsure, treat as Tier 3.

## Testing, Sync & Content Boundary

- **Content boundary:** For maintenance and prototypes, use synthetic data (`examples/synthetic/catalog.json`, `docs/sample-bank-contract.md`). Never inspect real question text, figures, exports, or historical reports with question excerpts without explicit permission; only content-safe output from `tools/validate_content_safe.py` may enter AI context. Samples must never enter real quizzes or progress.
- Run all stage-relevant checks (`node --check`, `git diff --check`, affected `tests/*.test.cjs`, and `python -B tools/check_sync.py` for cross-file/tool changes). Inspect any `REVIEW NEEDED`/`UNMAPPED` paths rather than silencing them.
- Claim tests passed **only** if actually run; report every skipped or environment-blocked test honestly.
- Every implementation handoff must state whether the change is local or deployed and include exact manual verification steps (navigation, actions, expected results).

## Required Report Format

Every stage response must end with:
```text
What I did:
  ...

Skills loaded:
  ... (exact skill files read in this stage; omit for non-UI/trivial replies)

Independent Review Verdict:
  Approve / Block (from fresh read-only REVIEW.md subagent; required for UI/motion stages)

Interactive Motion Check:
  ... (hovered/clicked controls verified mid-flight in Brave; required for UI/motion stages)

Deviations:
  none (or list)

Escalations:
  none, stage complete (or Tier 3 options)
```

When in doubt, stop and report. Never guess, silently redesign, or clean up outside scope.
