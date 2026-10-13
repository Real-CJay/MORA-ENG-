# Published practice setup parity — 2026-10-12

## Scope and delivery

User explicitly selected “full parity” after comparing the published Computer
Science menu with the bundled Material Science practice setup. This is one
frontend batch, not a new numbered roadmap stage. Starting point: clean tracked
`main` at `2ae4717`. Existing scratch scripts/exports remain excluded and untouched.

Local assets v115 / shell v123. Nothing pushed or deployed; production remains
v114 / shell v122. No hosted SQL/Edge changes, real question inspection, curriculum
mutation, new storage key, new progress schema or duplicated question bank.

## What changed

- Published unit and normal/hard target setup reuses the bundled unit-chip,
  selected-colour, mode-row and question-count styling. Published unit names/order
  come from the selected placement. Empty units are disabled Coming soon.
- Available units default selected. Select All/Deselect All, individual keyboard/
  touch toggles, 20/50/100/custom counts, and disabled empty Start are supported.
  Catalog refresh preserves the current setup and removes unavailable selections.
- Completed counts use the existing owner-scoped V2 history plus pending receipts.
  Grading metadata is retained from verified packs without loading figures.
  Canonical first-source ownership matches combined attempts: another version's
  answers do not falsely mark this version completed. Latest corrected answers win.
- Standard randomly selects unseen questions first; after all are completed it
  uses the whole selected pool. Weak Areas includes only latest automatically
  marked wrong responses. Smart weights unseen/wrong/mastered using existing
  admin settings, without duplicate selection. Written work earns completion but
  never becomes an automatic weakness merely because it is ungraded.
- The selection/count applies to unit/target practice and unit-based exams. A full
  paper always retains all its questions in source order, even in Practice mode.
  Filtered attempts retain question IDs, owning versions and source-version lists.
- Starts use the existing Practice/Exam and timer controls. Target practice keeps
  its existing practice-only chooser behavior. V2 exams retain navigation with
  feedback hidden until submission; bundled all-at-once exams are unchanged.
  Pending starts are pinned to module/catalog/view/account/navigation generation.
- One selected unit offers read-only Show Selected Unit: previous/next, reveal
  answer/explanation, retry failed images, and close. This creates no attempt,
  response, save or progress. Save sources offline sequentially downloads the
  original immutable papers, with existing complete-asset verification; no
  duplicated unit pack. Failed updates keep the previous working source copy.
- Corrected wrong-answer retry for count-limited quizzes to inspect only attempted
  questions, not every question in the underlying pack, and retain attempt mode.
  The V2 timer uses the existing timer DOM target in both practice and exams.

## Deliberate V2 differences / limitations

- V2 has latest structured responses, not the legacy repeated-miss performance
  counter. Smart honors never/wrong/correct weights but **cannot honor
  `sr_weight_multi_wrong`**. Adding a reliable counter requires a separately
  approved performance/history contract; it must not reuse legacy MCQ indices or
  infer counts from the latest response. This is not exact legacy Smart parity.
- Offline account history may be unavailable. The UI says progress unavailable,
  permits Standard over the selected pool and disables Weak/Smart until history
  loads. It does not call every question unseen. Missing/capped (5,000 rows) history
  also stays explicitly unknown rather than inventing counts.
- Manual completion is distinct from automatic correctness; numeric/text/matching
  remain structured V2 responses. No written work enters wrong-answer scoring or
  legacy leaderboards. V2 exams stay navigable, not a new all-at-once renderer.
- Existing limits remain: 20 sources per attempt/browse, 100 catalog entries and
  5,000 requested questions. Browse/attempt limit failures explain the boundary;
  paging and multi-miss counters are outside this frontend batch.

## Verification

Synthetic fixtures only. Node catalog/student/menu tests cover setup controls,
paper-derived units, source ownership/saves, count filtering, weak exam locks,
manual exclusion, corrected latest answers, limited retries, stale account/view
starts, missing/capped history, preserved bundled starts and cold offline loading.
Existing renderer/history/outbox/database/runtime checks remain required through
the compatibility manifest. The report is generated, not a handwritten release
inventory.

Desktop and 390px touch-enabled mobile Edge browser checks run the real menu,
catalog, mode picker and timer-start functions in the local synthetic harness.
They cover full-paper exam, selection, read-only browse/no-save, custom-count
practice with in-memory receipts, refreshed progress, weak exam and smart hard
target. Screenshots are inspected; external requests are blocked. The harness
completion is synthetic, not proof of hosted account persistence or a physical
phone's offline behavior.

```powershell
node --test tests/published-menu.test.cjs tests/remote-catalog.test.cjs tests/v2-student-integration.test.cjs
$env:MORA_TEST_PORT = '4198'
node tests/serve.cjs --published-menu
# Separate terminal; pass the Playwright package path if not on Node resolution:
node tests/published-menu.browser.cjs
python -B tools/check_sync.py --base 2ae4717 --reviewed --inventory --output .local-reports/sync-status.json
```

The explicit `/published-menu-test` harness is never loaded by production index.

## Manual acceptance — one batch, after loading local v115

1. Open `http://localhost:4173`, apply the app update/reload if offered, then
   Semester 1 → Common Modules → Computer Science → Unit-wise Papers → Past
   Paper Questions. Expect named unit chips, answered counts, bulk selectors,
   Standard/Weak Areas/Smart, question presets/custom and Start Quiz.
2. Deselect All: Start disables. Select one unit: browse and source-download
   controls appear. Browse, reveal and close: no progress should be saved.
3. Select several units, enter custom 3, Start → Practice → No Timer. Expect at
   most three eligible selected-unit questions. Complete and return: answered
   counts refresh. Retry wrong answers includes only that attempt's wrong
   automatic questions, not unseen questions elsewhere in the papers.
4. Choose Weak Areas with an automatically wrong response available, Start → Exam
   → a timer. Confirm answers stay hidden during navigation until submission,
   timer updates and repeated completion doesn't duplicate receipts. If nothing
   is wrong, Start stays disabled rather than silently falling back to all.
5. Choose Smart; verify selected-unit content and configured latest-status
   priorities. Written/self-marked questions must not inflate automatic scores.
6. Full Past Papers → a year → Practice, then separately Exam: both retain the
   complete paper in its source order; only feedback/submission behavior differs.
7. Normal/Hard targets use the same unit setup when explicitly published; empty
   targets remain Coming soon. Future Studio papers/modules require no custom
   menu code or re-upload to inherit this behavior.
8. Save a unit's sources, wait for verified downloads, reload offline: saved
   questions open. If account history cannot load, expect the explicit unknown-
   progress message and Standard only. A failed update must retain the old copy.
9. Switch accounts while progress loads; no previous account's counts appear.
   Return to bundled Material Science/math: original menus and saves still work.

## Handoff

Deviations: Smart uses version-aware latest status, not an unavailable repeated-
miss counter; history failure intentionally disables adaptive modes. V2 exams
retain their approved sequential runtime. No save/schema migration was attempted.

Escalations: hosted rollout and authenticated/offline acceptance are separate
actions. The legacy multi-miss weight remains a documented parity gap; choose a
separately scoped V2 performance-counter design before promising that behavior.
Studio autosave remains the previously recommended next workflow repair, not
implemented in this batch.

User update, 2026-10-13: **defer Smart behavior until the quiz is finished**.
The master roadmap schedules that discussion after Stage 14 release readiness;
it is not a blocker for the current quiz work. Also review the legacy startup's
unseen-first filtering and empty zero-weight fallback; do not copy those quirks
into V2 or change either engine before agreeing on the intended behavior.
