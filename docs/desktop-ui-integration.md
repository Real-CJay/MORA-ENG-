# Desktop UI integration — local only

Owner-approved demo 02 / Paper integration, 2026-11-04. This supplements the
master roadmap without renumbering it. Desktop light mode comes first. Mobile,
introductory animation and motion/sound polish remain deferred. No push,
deployment or hosted configuration change is authorised.

Shared visual rules now live in [DESIGN.md](../DESIGN.md); use the
[design workflow](design-workflow.md) for model/skill guidance and reference
status. This implementation record does not confer owner visual approval.

## Current implementation

Local v161 / shell v169 replaces the accumulated desktop study overrides with
`desktop_ui.css`, alongside the shared header in `desktop_shell.css`. Both apply
at widths >=1000px. The original narrow-screen views and saved theme remain.
Bundled Inter 4.1, white/neutral surfaces, fine borders, blue actions and spacing
follow demo 02, with the owner's 2026-11-05 typography corrections. Navigation is
16px, Home greeting 22px/700, featured module title 28px/700, body 16px and Admin
metric values 32px/700. Inter is a close open-source alternative to Brilliant's
custom CoFo typefaces. Font source/license is in vendor/inter. Correct/retry feedback retains semantic
green/yellow; source figures and authored formatting are not recoloured.

- Home uses an 860px two-column composition to accommodate the corrected type scale. The module shortcut comes
  from confirmed semester/module enrollment; weekly days come from actual saved
  sessions. Unknown, failed and confirmed-empty reads remain distinct. No fake
  resumable lesson, sample attempt or demo question enters account progress.
- Modules retains semester-first selection, enrollment and actual data attributes.
  Catalogue modules expand into a topic shelf. Module and paper entry use the
  demo's summary/paper columns, including published menus and real loading/errors.
- Home / Modules / You share the 62px header, which remains white and visible
  in the scrolled/compact state. Admin appears immediately after
  You only when the existing role check allows it, and rechecks access on click.
  Existing account/admin actions and detailed analytics remain available.
- You uses actual completed history for Week/Month/Year views and calendar
  navigation. Attempts, automatically graded accuracy, time and manual work are
  distinct. Available saved history is the limit; missing history is not invented.
  Detailed subject/section/subsection tables remain under Detailed analytics.
- Practice/exams use the compact exit/progress/arrow header and fixed actions.
  The framed question content scrolls internally; changing questions resets that
  scroll position while the header and bottom actions stay in place. Legacy
  desktop practice now selects an ungraded answer first; Check calls the existing
  grading/save handler once. The original formatted explanation stays available
  in a compact expandable section after checking. Selecting or changing a pending option never saves
  or changes a score. Pausing locks pending selection/Check. Submitted answers
  retain the existing grading/retry policy. Mobile legacy practice retains its
  original direct-answer behavior until its separate redesign.
  Timers and pause controls are the original DOM controls, moved without duplicate
  IDs. Resizing back to the narrow layout restores their original location.
  Buttons delegate to existing engine permissions. Legacy practice has no safe
  Previous implementation, so its arrow stays disabled. Resume numbering is kept.
- V2 images gain an Enlarge figure button using the existing image viewer.
  Question formatting, code/math fonts, manual responses, scoring, Smart priority,
  save policies and paused-Finish behavior retain their original owners.
- Quit uses Keep learning / Quit presentation but preserves the app's existing
  warning and real leave policy. The prototype's reset/unlimited-retry behavior
  is not imported. Account, results, settings and Admin use the shared components;
  forms and backend security checks retain their established handlers. The
  previously missed inline Admin statistics/settings cards, sub-tabs and Studio
  controls now use the neutral system, including readable metric labels and
  monochrome statistics. This is presentation only; no Admin RPC behavior changed.
- New classic scripts/styles are required versioned offline shell assets. Deleted
  `desktop_study.css` is removed from the document and required cache list.

The 2026-11-06 reference correction compacts desktop semester membership into an
expandable section, keeping join/leave/enrollment/retry handlers and placement
attributes. Enroll actions align with module headers and shelves retain their
expand/collapse indicator. Home semester cards and You activity components share
the Paper density. V2 question type/choice controls now follow the 16px study
system, figure captions and enlargement share one white footer, and block/code
content no longer inherits the old tinted/dark question surface. Legacy image
questions place the stem before the existing figure/viewer. V2 practice Check is
disabled until a choice is selected and while paused; explanations are compact
expandable sections and semantic feedback reaches the existing Next/Finish action.
Code/pseudocode is plain by default with a per-block, unsaved optional coloring
control. It only creates text nodes/spans, retains complete source, and bounds
coloring work. No grading, save, curriculum data, auth or backend policy changed.

Design reference: [Paper design system](https://app.paper.design/file/01M6JG68P2DBXS08HS62BF8XDS/p-1-0).
Seven complete boards were reviewed. Paper's MCP quota was checked again on
2026-11-05: basic file information was readable, but font/tree/edit tooling still
reported the weekly limit, resetting in two days. The new type scale is applied
locally; the canvas has not been updated to Inter. The Admin/account board contains only its
intro/header; the weekly Paper MCP quota prevented further canvas work. Local
implementation uses the authored foundations and original demo source. This is
not a claim that every existing specialised Admin form was drawn in Paper.

## Check locally

Run the normal static app server on port 4173, then open
http://localhost:4173/ at desktop width >=1000px. If the old worker controls the
tab, use its New version available -> Refresh action.

1. Home: expect compact white cards, bundled Mora Inter, real membership/progress states and
   an enrolled-module shortcut where confirmed. No fabricated Continue attempt.
2. Modules -> Browse modules -> choose a semester -> expand a module -> Open
   module. Check My modules too. Open paper/unit menus and use Back; the same
   selected semester/module and existing download/start actions remain.
3. You -> Week/Month/Year -> previous/next period. Check date labels and real
   empty periods, manual work separate, then Detailed analytics. Visit History,
   Statistics and Profile; their normal controls remain.
4. For synthetic question acceptance, run `node tests/desktop-ui-harness.cjs`
   and open http://127.0.0.1:4262/. Choose Practice; select a wrong answer, Check,
   use the top Next arrow; select the correct answer, Check, Finish. Expect 1/2
   and one in-memory session after Continue. Start Exam; answer, navigate, Pause,
   confirm locks and usable Finish; finish while paused. Answers are retained.
   This fixture uses actual renderer/attempt/action functions, synthetic content
   and memory-only receipts. It makes no hosted writes.
5. On the normal app, http://127.0.0.1:4173/?devBlockFixture=1 opens the existing
   synthetic legacy block fixture. Check its formatting/figure, exit -> Keep
   learning, select an option, Pause/Resume, then Check. Expect one graded result
   after Check, feedback and the existing Next action. The dev-only fixture returns
   Home at completion without saving a real attempt. Do not use real papers for maintenance QA.
6. Admin styling uses the same tokens. For isolated curriculum/Studio controls,
   use http://127.0.0.1:4262/admin. Its statistics view uses the actual renderer
   over synthetic overview/user/activity/guest rows. Check all four sub-tabs:
   metric cards/tables should be white, values neutral and the active underline
   visible. Do not click Reset or publish test content. Live role loss/account isolation remains
   covered by the established security tests; no real admin mutations are needed.
   The synthetic fixture's Home / Modules / You tabs now exercise the real desktop
   render helpers with in-memory sample data. In Practice, question 2 includes
   Python and pseudocode blocks: expect plain text initially, then Code colors
   on/off without a changed answer, changed indentation or source mutation. Copy
   continues using the original source. Unknown/oversized snippets stay plain.
7. Resize across 1000px: existing mobile navigation/timer returns, with one timer
   ID. Cache the shell and reopen offline; desktop scripts/styles must be present.

## Verification boundaries

Desktop DOM tests cover role order/loss, guard delegation, calendar boundaries,
manual-only accuracy, malicious labels, timer uniqueness, stale-arrow permissions,
resume numbering and asset registration. The affected compatibility batch covers
runtime, save/history, formatting, security, enrollment and offline contracts.
Native checks cover the desktop compositions and synthetic session transitions.
They do not establish a finished mobile redesign, every real Admin workflow,
phone authoring or activation of deferred hosted security changes.

Motion/sound and first-time animation polishing remain deferred. The standalone
port 4260 prototype is a design reference, not the main application or a release.
