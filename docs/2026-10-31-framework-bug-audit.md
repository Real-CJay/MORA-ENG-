# Local framework bug audit — 2026-10-31

Owner request: search for and fix framework bugs locally. Stage 14 remains open.
Local assets v139 / shell v147; no deployment, push, migration or publication.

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

Browser verification could not start because CUA's kernel-assets path remains
unavailable. No browser or hosted acceptance is claimed. Existing accepted phone
and quiz checks are preserved; phone authoring, Januda, live auto-enroll defaults
and held Mechanics content remain deferred. No real academic content was reviewed.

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
