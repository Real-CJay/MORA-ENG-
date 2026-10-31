# Local framework bug audit — 2026-10-31

Owner request: search for and fix framework bugs locally. Stage 14 remains open.
Local assets v140 / shell v148; no deployment, push, migration or publication.

## Confirmed bugs repaired

| Surface | Reproduced problem | Result |
| --- | --- | --- |
| Statistics | Published attempts were omitted, sometimes showing No data yet | Signed-in Statistics uses the shared snapshot; guests merge their local bundled and V2 sessions |
| Statistics | Failed reads appeared as No data yet | Errors reach the existing Retry page; only confirmed empty data shows the empty state |
| Quiz History | A receipt removed during replay could disappear from a stale cloud read | Pending receipts are captured before cloud reads, then deduplicated by receipt ID |
| Quiz History | A stalled cloud/storage read left the page loading | One ten-second deadline covers both, with account guards and existing Retry recovery |
| Module enrollment | Missing/invalid replies could clear confirmed choices or fail rendering | Invalid replies become errors; confirmed choices survive and valid empty replies remain empty |

Statistics now labels weighted automatic correctness as Accuracy, rather than
Avg Score. Manual-only attempts show an unscored dash; manual work is separate.
Guest and signed-in views use the same denominators. Module labels are escaped.
History adds display markers to copied rows rather than mutating query results.
No saved keys, schemas, receipt formats, RPCs, ownership or grading rules change.

## Verification and audit boundary

Focused regressions passed for published-only, mixed, manual-only, all-wrong,
guest and empty Statistics; source-error Retry; History replay/deduplication,
timeouts at storage/cloud, retry, late responses and account changes; malformed
enrollment replies with confirmed selections. These execute actual application
functions with synthetic transport. Source metadata contains no real questions.

The full compatibility run is recorded in the generated local report:
`.local-reports/v139-framework-bug-audit-sync-2026-10-31.json`. Its result must be
read as automated contract coverage, not a guarantee of an absence of all bugs.
The run also covers the existing enrolled navigation, quiz controls, source
loading, outbox/save replay, offline shell, administration and import contracts.

## Local browser acceptance — 2026-10-31

Browser tool access recovered after the earlier runtime startup failure. The
current v139 functions passed these loopback browser checks with synthetic data:

- Published Statistics: one quiz, 50% automatic accuracy, manual work 2/3.
- Manual-only Statistics: unscored dashes for accuracy/best score, manual work 2/3.
- Failed Statistics: actual async-page Retry, then restored 50% statistics.
- History during simulated replay: exactly one completed V2 attempt retained.
- Stalled History: actual ten-second timeout, then Retry restored one attempt.
- Enrollment client: confirmed selection → invalid reply/error with selection
  retained → Retry returned ready with the same selection.
- Home: expired 80% snapshot remained visible during refresh and timeout;
  Retry after restoring transport showed fresh 90% and cleared the notice.

The account harness executed the actual renderers, loaders, async-page handler,
and enrollment client. The Home harness executed the actual Home renderer and
snapshot loader. Save transport was synthetic, achievement writes were stubbed,
and enrollment was shown in a diagnostic state panel rather than the full catalog
UI. No hosted requests or real questions were opened. These checks close the
local browser follow-up for the listed functions; they do not establish hosted,
physical-device, native IndexedDB or complete-app account acceptance.

Browser warning/error logs were empty. Both temporary tabs and local servers
were closed. Evidence in `.local-reports/`: `v139-statistics-browser.png`,
`v139-manual-statistics-browser.png`, `v139-history-replay-browser.png`,
`v139-history-timeout-browser.png`, `v139-enrollment-error-browser.png`,
`v139-home-cached-timeout-browser.png`, `v139-home-recovered-browser.png`.

Existing accepted phone and quiz results retain their original scope. Phone
authoring, Januda, live auto-enroll defaults and held Mechanics content remain
deferred. No real academic content was reviewed. No runtime/version bump was
needed for this browser acceptance record.

## Published-menu recovery follow-up — local v140

Delivery requests now have a thirty-second deadline including headers and body
reads. Timeout aborts native fetch and enters the existing retry/offline-fallback
flow instead of leaving catalog/quiz/download loading indefinitely. Practice
history has a ten-second deadline covering pending storage and cloud reads;
captured pending receipts survive replay and are deduplicated against cloud rows.
Stale multi-unit Start shortcuts are hidden while the source catalog is loading
or unavailable. Guest reads and missing-table compatibility remain intact. No saved keys, source
verification, receipt formats, selection weights or scoring rules change.

Regressions cover stalled catalog listings, native fetch headers and JSON/binary
bodies, abort signals, timer cleanup, late responses, download saving-state cleanup
with prior saved metadata retained, retry, practice read deadlines and replay
without duplicate answers/sessions. These augment the existing real cache tests;
the download UI test uses synthetic cache transport and does not prove physical
storage or device restart behavior.

Browser checks used the existing synthetic published-menu fixture with actual
controller, loader, schema and practice-history functions. Practice progress
changed Loading → unavailable/Retry at ten seconds → confirmed three unseen
questions after Retry. Weak/Smart stayed disabled while progress was unknown;
Standard remained usable after failure. Delivery changed Checking published
content → error/Retry after thirty seconds. Restoring delivery and refreshing
recovered both selected units and all three unique questions. No question was
opened or attempt saved. Browser warnings/errors were empty; tab/server closed.

A test-only deviation normalizes CRLF in the published-menu harness before
extracting controller code, so Windows line endings cannot silently omit handlers.
Evidence: `.local-reports/v140-practice-timeout-browser.png`,
`v140-practice-recovered-browser.png`, `v140-delivery-timeout-browser.png`,
`v140-delivery-recovered-browser.png`. Generated compatibility record:
`.local-reports/v140-published-recovery-sync-2026-10-31.json`.

Local check: Browse Modules → a published module → Unit-wise Papers → Past Paper
Questions. A stalled progress read should offer Retry after ten seconds without
inventing unseen counts. A stalled source request should leave Checking content
and offer recovery after thirty seconds; restore connectivity and retry. A failed
download must leave the earlier verified offline copy available.

## Inspect locally

- Account → Statistics after a published test attempt: it contributes a quiz;
  only automatically graded questions contribute percentages, with manual work
  separate. Manual-only work must not create a zero-percent score.
- Account → Statistics with an expired cache and unavailable transport: expect
  Retry after a failed read, not a fabricated No data yet result.
- Account → Quiz History: a stalled request should reach Retry after ten seconds.
  Restore connectivity and retry; replayed published attempts should appear once.
- Browse Modules: when enrollment cannot be read, expect the retry/error state
  and preserved confirmed choices. Confirmed empty membership remains empty.

Synthetic tests isolate replay timing and invalid responses without writing
sample attempts into real student progress. No repeated owner sign-off is needed.
