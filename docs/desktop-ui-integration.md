# Desktop UI integration — local only

Owner approved integration on 2026-11-04, following the theme 02 prototype and
Brilliant reference recordings. This supplements the master roadmap without
renumbering stages. Mobile work, introductory animations and animation polish
are deferred. No release, push or hosted configuration change is authorised.

## Completed foundation: shared shell

- Home / Modules / You navigation, with Admin immediately after You only when
  the existing admin-role check permits it. Role is rechecked before navigating.
- Modules links to the existing catalog; its section navigation also exposes
  enrolled My Modules. You links to existing Activity/analytics, History,
  Statistics, Weak areas, Achievements, Leaderboard and Profile routes.
- Buttons delegate through the existing active-attempt leave guard. Existing
  Studio/curriculum unsaved-work guards and backend admin checks remain owners.
- Auth-pill updates refresh role-dependent navigation, including account changes.
- Practice and exams hide ordinary section/main navigation, preserving the
  existing session exit/back controls. Full session redesign is a later batch.
- A desktop-only white/grey/blue header shell at widths >=1000px; saved theme preference
  and existing narrow-screen styling are retained. Desktop theme switch is hidden
  while the initial white desktop direction is being integrated.
- New stylesheet and classic script are required offline assets. v152 / shell v160 (foundation checkpoint fc46037).

This is the foundation, not a claim that every page matches the prototype yet.
No prototype fixtures, pretend analytics, sound state or sample attempts are
imported into live pages. Database, score and enrollment storage are unchanged.

## Current batch: light desktop Home and Modules

v154 / shell v162 adds a compact Home presentation over the existing landing
progress/enrollment service. It preserves unknown/loading/error/confirmed-empty
states, automatic accuracy and separate manual work. The main action opens enrolled
modules when semester membership is confirmed; otherwise it opens the catalog.
There is no invented resumable attempt, fake weekly activity or prototype content.

Home, enrolled modules, semester-first catalog and existing module/paper/setup
views use scoped white/neutral/blue surfaces at desktop widths. Existing route,
filter, enrollment, download and start handlers remain intact. Account/admin and
attempt/result bodies are not restyled in this batch. The previous rendering is
used below 1000px; resizing Home crosses the presentation breakpoint without
changing account preferences or progress. Figure content is not recoloured.

Manual check: open the normal local app on Home at >=1000px, then Modules ->
Browse modules -> select a semester, and My modules -> open a module -> papers.
Expect white surfaces, readable neutral text and blue actions. Confirm joined vs
unjoined controls and real loading/errors. Do not start/inspect real questions
for maintenance acceptance: use the synthetic harness for question transitions.
Switch to You: it retains its existing body until the next account design batch.

## Remaining approved implementation sequence

1. Home and curriculum/module/paper presentation with real loading, empty/error
   and enrollment states. Respect Semester -> optional department/stream -> module.
2. Shared question/results presentation in legacy and V2: short session progress,
   permitted Previous/Next, fixed actions, images and quit confirmation. Preserve
   manual grading, exam locking, Smart priority and real save/exit semantics.
   The demo's unlimited retries/reset-on-quit are not production policies.
3. You activity layout and profile/settings presentation over current data and
   handlers. Automatic scores and manual work remain separate. Do not invent
   date filters or computed values unsupported by the available data.
4. Integrated desktop acceptance, including browser performance, accessibility,
   auth isolation and offline/update recovery. Mobile follows owner acceptance.

## Manual acceptance

Use the normal local app server (not the standalone port 4260 demo), at a desktop
width >=1000px. Reload once to obtain v152 assets.

1. As guest/student expect Home, Modules, You, with no Admin tab. Open Modules,
   switch My modules/Browse modules and confirm normal sign-in/enrollment states.
2. Open You and each section. Existing pages must load, report errors truthfully,
   retain profile actions and use their existing routes.
3. With an authorised admin account, expect Admin immediately after You. Open it
   and exercise existing tabs. Sign out/switch to a student: Admin must disappear.
   Hidden navigation is not the backend security boundary.
4. Start a synthetic practice/exam. Main tabs disappear and existing exit controls
   remain usable. Cancel leaving: attempt retained; confirm leaving: existing policy.
5. Check narrow screens retain the existing controls and theme choice. No mobile
   redesign is asserted. Check browser zoom and keyboard focus on desktop tabs.
6. After shell caching, reopen offline and confirm the navigation assets load.

Automated coverage: desktop-shell tests exercise real DOM buttons, role loss,
route delegation, section/current state and session visibility. Existing runtime,
admin-security, enrollment, history and offline suites provide behavioural coverage.
Native browser acceptance remains separately required; stub/DOM tests do not
prove visual layout, browser cache activation or real-account behaviour.
