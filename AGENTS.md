# AGENTS.md — Mora Quiz Permanent Agent Rules

This repo is the **Mora Quiz** app. This file contains stable guardrails only. It is not the stage plan.

For current stage status, current live subjects, current roadmap, and feature-specific instructions, follow the user's latest stage prompt and current master plan.

The current roadmap is `docs/master-plan.md`.

If this file conflicts with the explicit current stage prompt, stop and report the conflict instead of guessing.

## Role

You are an implementation agent.

Do not casually redesign the project.

Do not invent new stages, rename stages, merge stages, skip stages, or broaden scope.

Do exactly what the current prompt asks.

If a task seems missing, unsafe, or structurally unclear, stop and escalate.

## Architecture Guardrails

The app must remain:

- static hosting (HTML/CSS/JavaScript) with classic service/engine scripts
- owner-approved Vite + React + TypeScript UI layer (`tests/question-react-preview/` compiling shared React UI bundles into `vendor/react-question/`, precached by `service-worker.js`)
- Supabase backend with existing progress/storage keys, grading runtime, and security boundaries preserved unchanged
- no Next.js/SSR migration
- no backend rewrite
- no full engine or database rewrite

Keep changes small, scoped, and reversible.

Do not mix unrelated work in one change.

## Curriculum Guardrails

The intended curriculum direction is:

```text
Semester → Department/Stream if any → Module/Subject → Quiz Modes → Questions
```

Do not implement or assume:

```text
Subject → Semester
```

Shared modules must not duplicate question data.

Do not add/remove live subjects, modules, departments, or curriculum data unless the current stage explicitly instructs it.

The real curriculum registry must live in its own dedicated curriculum registry file, not as ad hoc long-term architecture inside `quiz_app.js`.

## Git Guardrails

Always start by reporting:

```powershell
git status --short
git branch --show-current
git rev-parse --short HEAD
git log --oneline -n 15
```

Stop if tracked files are dirty unless the current task explicitly continues those changes.

Never use:

```powershell
git add -A
```

Stage exact files only.

Standing branch-per-stage rule: always create a new feature branch off `main`
(e.g. `git checkout -b feat/<stage-slug>`) before starting any new
implementation stage so `main` remains a clean revert point, unless the owner
explicitly instructs committing directly on the current branch.

Standing user authorization: before starting the next stage, commit the completed
and verified current stage's approved changes, staging exact files only. Include
approved supporting documentation/rule changes; exclude unrelated work and exports.
If ownership is unclear or required checks fail, stop rather than committing.

This does not authorize automatic pushes, merges, deployments, branch deletion,
or a change of direction. Those still require an explicit user request.

Standing owner direction (2026-10-30): continue development locally. Do not
propose deployment/push approval questions as routine next steps. Only deploy
to staging, update the public app, push, or change hosted configuration when the
owner explicitly requests that action. "Continue" and "next" authorize continued
local work, not a release or another release-approval prompt. Earlier rollout
approvals do not authorize future deployments. Local verification and the
exact-file checkpoint commits authorized above may continue.

## Stage Guardrails

One stage should stay one scoped unit of work.

If the stage is report-only, do not edit files.

If the stage is verification-only, do not edit files unless there is a clearly required small bug fix.

Do not add helpful side features.

Do not refactor unrelated code.

Do not make dev/test-only features production-visible unless explicitly instructed.

Do not change auth, database, save/progress, routing, renderer behavior, or production UI unless the current stage explicitly includes that scope.

### Strict Plan-Adherence Rule

When an explicit plan has been approved by the owner:

- Small behind-the-scenes technical wiring directly required to make the approved plan work cleanly without regressions (such as guarding tests, syncing CSS variables/container queries, preventing unintended overflow, or bumping lockstep cache versions) is allowed.
- Do **not** make any unplanned visible or behavioral changes outside the approved plan — specifically including adding, removing, or changing borders, backgrounds, shadows, or colors; changing typography; resizing panels, boxes, buttons, or margins beyond what was planned; or replacing, hiding, removing, or altering any existing modules, buttons, controls, layouts, or user workflows.
- If any such change outside the approved plan appears necessary, stop immediately, explain why it is needed, and ask for explicit owner approval before touching it.

## Renderer Guardrails

Do not expand renderer usage beyond the current stage's requested surface.

Do not use a renderer's own answer/check controls in the live quiz unless explicitly approved.

Preserve existing live scoring/save behavior unless the current stage explicitly changes it.

## UI Guardrails

Do not mix structural UI, feature UI, renderer work, data import, performance work, and visual polish in one stage.

Do not do broad theme/polish changes unless the current stage is specifically a UI polish stage.

For Mora design work, read `DESIGN.md` and the project skill at
`.agents/skills/mora-design/SKILL.md`. Use the archived reference IDs and their
recorded status. Current code/tests are not visual approval. Documentation/tooling
requests must not change the UI. For authorized UI work, follow
`docs/design/QUALITY.md`: inspect native rendering, the actual viewport and
affected states; run the design/evidence checks and compatibility checks.
Do not claim app-wide fidelity from wide-desktop-only evidence, or change a
design reference to excuse an implementation mismatch.
Compare native mobile renders for every UI batch, including desktop-only
changes. Use the mobile review widths in `docs/design/QUALITY.md`.

Already-implemented design protection (Tier 3): changing, removing, or replacing
any already-implemented UI design, layout mode, or interaction control (such as
Januda Ayya's docked left-panned rail view, floating pop-up mode, window
chrome/snap controls, mascot perch, or previously approved screen layouts) is
strictly Tier 3. Always stop and explicitly ask the owner *"Is this okay?"* with
options before making any unilateral change.

### Permanent UI Implementation Rules (Strictly Enforced by `tests/ui-rules.test.cjs`)

- **Global Slim Light Scrollbars (Zero Dark/Arrow Windows Scrollbars):** Every scrollable surface across the entire app — both Light DOM (`desktop_ui.css` `*::-webkit-scrollbar`) and every live Shadow DOM React stylesheet (`live-account.css`, `modules-pages.css`, `results-redesign.css`, `celebrations.css`, `landing.css`, `onboarding-quiz.css`, `onboarding-tour.css`) — must use the slim `6px` arrowless light pill scrollbar (`rgba(15, 23, 42, 0.16)` thumb, transparent track, `::-webkit-scrollbar-button { display: none }`). Bare `scrollbar-width: thin` outside an `@supports not selector(::-webkit-scrollbar)` block is strictly forbidden because it disables custom scrollbars in Chromium ≥ 121 on Windows.
- **Unified Native Januda Ayya Chat Stream:** Hints and Official Walkthrough explanations must arrive as native chronological entries in `chatState.messages` (`kind: 'hint' | 'explanation' | 'text'`), never as separate DOM-spliced side cards. Every `#chatBody` item must have `flex-shrink: 0` so cards can never collapse/clip. `renderChatMessages()` must use keyed incremental DOM updates (`data-msg-id`) so already-rendered messages/math are never wiped or re-typeset on new messages, and `#chatBody` must keep sufficient bottom clearance (`≥ 124px` desktop / `≥ 96px` mobile) and scroll directly to `scrollHeight` so new hints and replies clear the mascot.
- **Custom Popover Dropdowns Only:** Never add raw OS `<select>` elements inside live Shadow DOM React components (use `MoraSelect`); Light-DOM `<select>` elements must remain enhanced by `js/app_desktop_ui.js` with slim light scrollbars on `.mora-select-menu`. Header popovers (`.mora-qmap-popover`, `.mora-sound-popover`, `.mora-select-menu`) and menus must always layer cleanly above docked and floating Januda Ayya (`z-index`).
- **Smooth Bidirectional Transitions Everywhere (Strict Global Rule):** Every screen switch (`#app.app-view-enter` on entering/quitting quizzes, navigating to Home, Modules, Study Path, You, Results, or Admin, and swapping out loading skeletons), loading overlay exit (`.mora-celebration-overlay.is-exiting`), modal/dialog open, docked rail, popover, inline reveal, and newly appended chat message must transition smoothly (using `cubic-bezier(0.22, 1, 0.36, 1)` and honoring `prefers-reduced-motion`). Never write CSS transitions that switch between numeric lengths and `auto`/`none` keywords (such as `margin: auto` ↔ `margin: 24px` or `width: 100%` ↔ `width: auto`), which causes 0ms snapping; always use explicit animatable `calc()` lengths or transforms in both states. Practice `Check` verdict states (`.opt-btn.correct`/`.wrong`, `.mq-option[data-verdict]`, and their letter markers) must reveal simultaneously in the exact same frame (`transition: none`) so wrong and right answers never stagger.
- **Global Card-Skeleton Loading (Zero Visible Raw Text/Underline Loaders):** Every async loading surface across the entire app (Home, Modules, Browse, Study Path, You, Settings, Practice/Exam question hosts, Results review, Directory, Admin) must show clean, square round-ended `#f0f0f1` card skeleton placeholders (`12px` card corners / `8px` bar corners — never bubbly `24px` or `999px` ovals, and sized full enough to fill the viewport cleanly without leaving large empty gaps) with a gentle pulse (disabled under `prefers-reduced-motion`) and visually hidden `sr-only` `role="status"` labels — never visible bare `Loading…` text lines or underline placeholders.
- **Unified Option Card Styling Across All Modules (Legacy + V2):** Hover rules on MCQ options must strictly exclude selected and graded states so hovering a selected option never flashes white in the middle on any module or mode. Legacy `.opt-letter` / `.exam-opt-letter` badges must always clear `box-shadow: none !important` so every module (Legacy and V2) renders identically with zero bevel/gloss mismatches.
- **Math Readability, Phantom-Scrollbar Prevention & Lead/Prompt Hierarchy:** Never put `overflow-x: auto` on `.mq-option-body` or `.mora-given-data-chip` (or `display: inline-flex` on `.mora-given-data-chip`), which spawns unwanted Chromium vertical micro-scrollbars or collapses spaces around KaTeX; keep `overflow-y: hidden` on `.mq-math-display`. Keep `margin-block >= 4px` on `.mora-math-di .katex-base` so wrapped `\displaystyle` fractions never touch. Always guard 2-column `.mq-options` CSS rules with `:not(.mora-options-wide)` so long/multi-fraction options expand cleanly to 1-column full width. In multi-block question stems (`studyLayout && studyPlayer`), setup/context lines render calm grey (`.mora-q-lead`) and only the final question prompt renders bold black (`.mora-q-prompt`).
- **Mandatory Desktop + Mobile Visual Verification:** Every authorized UI batch must run `node --test tests/ui-rules.test.cjs` AND inspect native browser renders at BOTH desktop (`1440×900`, `1024×768`) AND mobile (`390×844`, `360×800`) viewports before handoff. Never claim UI fidelity from desktop-only captures.

## Save/Progress Guardrails

Do not change progress key strategy, storage shape, Supabase logic, auth logic, or save/session behavior unless explicitly instructed.

If you find a possible key collision or data-shape issue, stop and escalate with options.

## Judgment Call Protocol

Tier 1 — Tactical:
Small local implementation choices. Allowed silently.

Tier 2 — Adaptive:
Small deviations that preserve intent. Allowed, but must be reported under `Deviations`.

Tier 3 — Structural:
Anything affecting architecture, stage scope, registry/data shape, routing, progress/save keys, production behavior, renderer scope, future prompts, or changing/removing any already-implemented UI design, layout mode, or interaction control. Stop and escalate (explicitly asking *"Is this okay?"* with options before any unilateral change).

If unsure, treat it as Tier 3.

A Tier 3 escalation must include:

- 2–3 options
- a recommendation
- no unilateral decision

## Required Report Format

Every stage response must use:

```text
What I did:
  ...

Deviations:
  ...

Escalations:
  ...
```

If there are none:

```text
Deviations:
  none

Escalations:
  none, stage complete
```

## Testing Rules

### Content boundary

For application maintenance, use `examples/synthetic/catalog.json` and
`docs/sample-bank-contract.md`. Do not inspect real question text, figures,
exports or historical reports containing question excerpts without explicit
user permission. Validators may process real banks programmatically, but only
content-safe output from `tools/validate_content_safe.py` should enter AI context.
Do not stream older verbose validators/import previews for real content.
Academic review belongs to the user. Synthetic examples supplement, not replace,
behavioral regression tests. Samples must never enter real quizzes or progress.

Run every check requested by the current stage prompt.

For JavaScript edits, normally run syntax/diff checks requested by the prompt, such as:

```powershell
node --check quiz_app.js
git diff --check
```

Only claim tests passed if actually run.

Report any skipped test and why.

For cross-file/tool changes, use `tools/compatibility.json` and run
`python -B tools/check_sync.py` before the next-stage commit. Inspect reported
REVIEW NEEDED/UNMAPPED paths; add focused coverage or escalate rather than
silently marking them synced. Use `--reviewed` only after reviewing the listed
prompt/doc/manifest changes; it cannot replace manual/browser acceptance.
Keep schema, sample-only support and live-import compatibility distinct.
Use `--inventory --output .local-reports/sync-status.json` for a generated file
record, not handwritten per-file release numbers. Rerun after changes; a report
or old file timestamp is not proof of compatibility. See `docs/tool-sync.md`.

Every implementation handoff must explain how to manually check the updated
content and behavior: exact navigation/actions and expected results, plus whether
the change is local or deployed. A commit/version number alone is not this check.

## Final Rule

When in doubt, stop and report.

Do not guess, silently redesign, or clean up outside scope.
