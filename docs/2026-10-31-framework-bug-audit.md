# Local framework bug audit — 2026-10-31

Owner request: search for and fix framework bugs locally. Stage 14 remains open.
Local assets v144 / shell v152; no deployment, push, migration or publication.

Latest local Smart follow-up: v144 invalidates older priority reads after a new
completion. See [Smart integration recovery](smart-practice.md#integration-recovery-follow-up---local-v144).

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

## Completed-attempt review follow-up - local v141

Three connected review bugs were reproduced and repaired:

- A stalled pending-storage or cloud read could leave Review saved responses
  loading indefinitely. One ten-second deadline now covers the whole read.
  Expired requests cannot launch later RPCs or return a successful late result;
  a new read can recover. The guard also runs immediately before automatic RPC
  retries, so a delayed session refresh cannot restart an expired or prior-account
  review. Guest behavior and pending-session fallback on RPC
  errors remain covered. RPC names, parameters, saved data and scoring are unchanged.
- Loading a later response page invalidated earlier pages' wrong-question retry
  buttons because they shared the rendering request guard. Retry actions now
  require the same account, connected History host and a button still in that
  host. Pagination leaves earlier actions usable; replacement, navigation and
  account changes invalidate them.
- A failed Load more request left its error notice behind even after retry
  succeeded. Each new page read replaces the prior read-status notice while
  retaining earlier responses.

Focused synthetic tests cover both deadline phases, late resolution, fresh reads,
RPC arguments, account changes, actual automatic RPC retry after a delayed
session refresh, guest attempt isolation, pending self-assessment,
missing-RPC fallback, failed-page retry, earlier-page retry payloads, detached
controls and screen/account guards. Each new fault was observed failing before
its corresponding fix. The full generated compatibility report is
`.local-reports/v141-attempt-review-sync-2026-10-31.json`.

Browser acceptance uses the actual review reader and History click handler,
with synthetic RPC, published sources, marking and renderer. First-page cloud
stall reached the existing failure message and re-enabled Review after ten
seconds, then recovered. Pagination retained earlier rows and wrong-question
retry requested the earlier page after loading the next one. A stalled pending
read on the next page also reached recovery; successful retry cleared the old
notice. No quiz was started and no saved attempts or hosted data were changed.
This proves local reader/DOM recovery and dispatch, not hosted data access or
complete question-renderer/quiz acceptance. Existing accepted checks retain scope.

Evidence: `.local-reports/v141-history-review-timeout-browser.png`,
`v141-history-pagination-browser.png`, `v141-history-page-recovered-browser.png`.

Local check: Account -> Quiz History -> Review saved responses. With a stalled
read, expect Try again and an enabled Review control after ten seconds. Restore
connectivity and retry. For an attempt with over 100 recorded responses, Load
more responses, then use the earlier page's Retry wrong questions button: it
must still start the matching earlier-page wrong questions. A failed next-page
read must preserve earlier rows and remove its old error after retry succeeds.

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


## Consolidated repairs - local v142

The owner authorized repairing the seven consolidated findings together.
Flag writes capture their owner and check it before every database retry. Profile
completion checks its original account before updating authentication metadata or
showing success. Failed reset requests now throw and leave visible answers intact;
account/navigation changes cannot clear a different history object. Multi-batch
reset failures may have partially applied on the server; this is not a rollback.
Malformed semester rows become an error while retaining confirmed selections.

Progress sends have a ten-second deadline that frees the replay lock without
removing an unacknowledged receipt. A retry uses the existing receipt and server
deduplication; late acknowledgements cannot delete it. Leaderboard reads also
have a ten-second deadline. Offline cache opens/reads/listings have ten-second
storage deadlines; late-opened connections close, and read aborts reject.
These deadlines bound callers; they do not assert cancellation of cloud work.
Saved formats, keys, database schema and scoring are unchanged.

Focused synthetic regression coverage exercises all seven findings, including
late responses and recovery. Full gate: `.local-reports/v142-consolidated-sync.json`.
No hosted writes, public release or real academic content review was performed.
Browser/manual acceptance of this batch remains unperformed; automated tests
exercise the actual handlers and storage functions with synthetic dependencies.

Local manual check: Account -> Profile, save a test name while changing accounts;
no prior-account completion should change the new account. Flag a question during
an account transition with the same expectation. Unit/Paper -> Reset progress:
a failed database request must show an error and retain the visible answers.
Browse Modules semester read failures must preserve confirmed selections and
show Retry. A stalled progress upload must retain its receipt and permit a later
sync retry. Leaderboard and saved-content storage stalls must leave loading after
ten seconds and allow recovery. Use synthetic test data for fault injection.


## Approved Smart Option B contract - 2026-10-31

Owner correction supersedes the original consecutive-streak/reset proposal:
retain mistake history and reduce priority gradually after correct answers. The
owner selected correct-answer decay D = 0.7 * D (30 percent reduction).
The proposed remaining defaults are: D starts at 0, wrong adds 2 capped at 10,
unseen priority is 5, and attempted priority is 1 + D. These replace the earlier
0.8 decay proposal and are implemented locally in v143. After five wrong answers
(D = 10), successive correct answers give D = 7, 4.9, 3.43 and priorities
8, 5.9, 4.43. Keep full precision internally; rounding is for display only.

Owner selected repeated-mistake tracking after reviewing Options A and B.
This contract is implemented locally in v143; no numbered roadmap stage was added.
The seven repair findings remain verified. See [Smart practice](smart-practice.md)
for implementation evidence, manual checks and backend availability limits.

Selection rules:

- One weighted selection policy for bundled and published unit practice. Selected
  units and question count remain authoritative; questions appear at most once.
- Repeated mistakes raise priority above the default unseen-question weight;
  unseen questions have higher default weight than a single previous mistake.
  Weights influence probability, not a guarantee that every repeated mistake
  appears before every unseen question. Correct automatic answers lower
  priority gradually, with repeated success reducing it further; they have
  lower weight, but a correct answer after mistakes must remain eligible and
  must not imply mastery. If no eligible positive weights remain, use shuffled review.
- Manual/self-mark work is unscored for automatic streaks. An ungraded or missing
  response must not become an automatic incorrect result. Existing Weak/Standard,
  full-paper exam coverage, public scores and leaderboard semantics are separate.
- Smart operates on the selected source pool before Standard's unseen filter.
  Use finite bounded weights and a weighted shuffle without duplicate bag entries.

Tracking contract:

- Count at most one automatic answer per question per completed attempt. Preserve
  wrong and correct history. Wrong answers raise priority; correct answers lower
  it gradually without resetting mistake history. Five wrong answers followed by
  one correct answer must remain a higher-priority practice question, not mastered. Manual reassessment,
  repeated Save/Finish clicks and receipt replay cannot increment it again.
- Separate by account, module/subject and exact question version. Published
  version IDs already exist. Bundled records need an explicit content fingerprint;
  a question ID by itself is insufficient after content changes. Shared placements
  reference the same question identity rather than duplicating its progress.
- Preserve existing progress. Lifetime incorrect_count and latest-answer rows
  cannot reconstruct the ordered wrong/correct event history needed for gradual
  recovery, so do not fabricate historical event sequences. Start the new counters
  from future completed attempts; use existing latest answers only as baseline
  seen/correct/wrong selection evidence until new tracking exists.
- Reuse stable receipt/attempt IDs. The durable event must exist before claiming
  saved tracking; merge pending and acknowledged data by identity during replay.
  Scope reads to the captured account and guard delayed account/navigation changes.
- Recompute by event order, not arrival order, so delayed offline events cannot
  overwrite a later correct result. Persisted summaries must be rebuildable from
  their deduplicated events. Do not expose personal response payloads publicly.
- Guest tracking must have equivalent versioning/deduplication and a documented
  import boundary. Do not silently attribute old guest history to a signed-in user.
- Prepare additive local database support and explicit unavailable/retry behavior.
  No hosted migration, configuration change, push or deployment is authorized.

Implementation verification must cover five-wrong-then-correct (still high
priority), repeated correct answers (gradual reduction), wrong-correct-wrong, duplicate
replay, out-of-order reconnect, account switching, new content versions, guest
reload/import, manual-only work, selected-unit isolation, unseen filtering,
all-zero weights, malformed weights and counts, and large-bank bounded selection.
Use synthetic fixtures and actual storage/database regressions. Update runtime,
cache versions, compatibility mapping and manual checks together when implemented.
The implementation adds a separate personal Smart event store; existing answer
and session formats remain unchanged. Hosted migration and deployment are deferred.
