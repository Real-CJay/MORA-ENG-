# Current release checklist — 2026-11-06

Stage 14 remains open. This checklist adds no deployment approval.

## Use these links

| Purpose | Link | Version |
| --- | --- | --- |
| Public app | [mora-eng.vercel.app](https://mora-eng.vercel.app) | v159 / shell v167; restored pre-DESIGN checkpoint |
| Released build inspection | [Production deployment](https://mora-46z8dwjrv-januparansindu-6726s-projects.vercel.app/) | Same build; Vercel protection retained |
| Local development | Your local development server | v159 / shell v167; runtime `6c2c7d5`, revert `5308790` |

Smart frontend code is included, but its backend migration has not been applied
to the connected hosted database. Signed-in Smart remains unavailable; ordinary
saving retains compatibility. See [Smart practice](smart-practice.md).

Latest local maintenance: [2026-10-31 framework bug audit](2026-10-31-framework-bug-audit.md).
Account/enrollment/published-menu frontend repairs are included in the restored
release. Synthetic browser acceptance is recorded in the audit; remaining hosted
acceptance and backend activation gates stay open.

Older previews are historical evidence, not alternative current candidates.
The staging browser may be signed into a disposable test student.

## Restored frontend release — 2026-11-06

The owner explicitly requested reverting to the last Git checkpoint before
DESIGN.md, followed by public publication. Commit `5308790` restores the complete
tracked tree of `6c2c7d5`; documentation below records the subsequent release.
No Git push was performed. Runtime assets are v159 / shell v167.

The exact 260-file CLI upload was assembled from the restored checkpoint,
excluding the same 12 held Mechanics figures and all private/development paths.
All 42 compatibility suites passed against the restored source. The staged
production build `dpl_GnMduBU2A8Yu5CZR2ZWQj6nsZx7j` passed 77 asset, route,
header, API-method and exclusion checks, then was promoted without rebuilding.
Native staged browsing loaded the semester catalogue and published CS menus.
The public root returned the byte-exact restored index without authentication;
native desktop inspection confirmed white surfaces, bundled Inter and v159.

Only DELIVERY_ALLOWED_ORIGINS changed on Supabase: the exact staging origin and
existing secondary Vercel alias were appended after checking the previous value's
digest. All earlier origins and every other setting digest were preserved;
12 allowed/denied preflight checks passed. Vercel protection remains enabled on
the deployment/secondary alias; the main public address is unprotected as before.

No SQL migration, Edge-code deployment, authenticator enrollment, scoring-key
registration, content publication or hosted security-policy activation occurred.
Smart history, regrading and admin-policy RPCs remain absent on the hosted
backend, so their 404s are not fixed by this frontend release. Device scores stay
unverified; new guest telemetry remains local until its matched service activates.
Fresh signed-in persistence, phone and offline/reconnect acceptance are not
reclaimed as tested by this release; prior accepted evidence retains its scope.

Evidence: `.local-reports/public-pre-design-2026-11-06/`. To check the release,
open https://mora-eng.vercel.app at desktop width >=1000px; use New version
available -> Refresh when offered, then Home -> Modules -> Browse modules ->
Semester 1 -> expand Computer Science -> Open module. Expect the white desktop
shell and existing published menu counts, with no CORS error. Do not start real
questions for maintenance QA.

## Accepted work — do not repeat without a relevant change

- Curriculum navigation, published CS paper/unit menus and enrolled-only semester views.
- Semester/module membership persistence, opt-out, leave/rejoin and account isolation.
- Student admin-route denial and preserved progress contracts.
- Owner-accepted Pause/Resume, Finish while paused, retained answers and exactly-once history.
- Owner-accepted phone offline menus and queued completion/reconnect, at their recorded versions.
- Connected synthetic database/client save-retry and offline regressions.
- Native synthetic worker failed-update/recovery checks; staged desktop offline reload below.

## Current local work and release boundary

Owner direction (2026-10-30): continue locally. "Continue" and "next" do not
request a deployment, hosted setting change, push or release-approval prompt.
The public-release proposal is cancelled. Preserve accepted verification rather
than repeating it. Stage 14 remains open; no later stage is automatically begun.

Local mixed-unit acceptance on 2026-10-30 passed using the existing synthetic
published-menu harness with multi-unit membership. Two units each containing two
members produced a unique union of three questions. Deselect All disabled Start;
Select All → Practice → No Timer started three questions. Harness completion
created three local-only answer receipts; return showed both units 2/2 answered
and zero unseen of three. Browser warnings/errors were empty. Server stopped.

This checks real menu/loader/attempt/progress helpers with synthetic transport and
in-memory saves. Its completion button supplies synthetic answers; it does not
certify live feedback controls, production persistence or restart durability.
Evidence: `.local-reports/local-mixed-unit-2026-10-30.png`.

Future local work must address a concrete remaining check or owner-requested
feature. Local verification does not authorize changing Smart, starting Stage 15,
or silently closing hosted release/recovery gates.

## Local quiz-control acceptance — 2026-10-30

The loopback native V2 harness loaded the current actual renderer, timer,
answer/check, attempt and Finish functions with three synthetic MCQs. Practice:
one wrong and two correct responses showed immediate feedback and explanations;
checked inputs locked, Next advanced, and final Finish produced 2/3 (67%) with
all selections retained in review. Exam: correct Q1, wrong Q2 and blank Q3 showed
no answer feedback before submission. Pause on Q2 locked inputs and navigation,
kept Finish available, and Finish produced 1/3 (33%) with all three response
states retained in review. Each run recorded three answer receipts and one
session receipt in memory. Browser warnings/errors were empty; server stopped.

This exercises live UI functions with stubbed save transport; it is not cloud
persistence, offline restart, real academic content or new hosted/device evidence.
It supplements the existing owner-accepted quiz checks without reopening them.
No application code, version, data or hosted configuration changed.

Evidence: `.local-reports/local-practice-controls-2026-10-30.png` and
`.local-reports/local-exam-controls-2026-10-30.png`.
To reproduce locally: run `node .local-reports/native-v2-pause-browser.cjs`, open
`http://127.0.0.1:4214/native-pause-test`, choose the corresponding three-question
practice/exam button and follow the response sequences above. The ignored
harness is a local aid, not shipped app functionality or a durable cloud-save test.

## Local enrollment recovery repairs — 2026-10-30

Owner approved all three framework review findings for local repair. Local
v131 / shell v139 changes these behaviors:

- A current catalog request always notifies views on completion, including an
  unchanged successful response. Existing account/navigation stale guards remain.
- My Modules checks curriculum availability before deriving empty membership.
  Loading shows a loading message; unavailable catalog or hidden/archived joined
  semesters show an unavailable message and Retry curriculum. Only confirmed
  absence of semester membership produces the join prompt.
- Module enrollment reads and writes have a ten-second UI deadline. Timeout
  exits loading/saving with a retryable error and retains confirmed selections.
  Browse Modules exposes Retry enrollment for readback without repeating a write.
  It does not cancel or roll back a server write: a late commit is reconciled by
  readback/duplicate-safe retry, never reported as success without confirmation.

Regressions cover unchanged-catalog completion notification, unavailable/empty
curriculum with confirmed membership, read timeout and retry, late responses,
write timeout with cleared pending state, and late server success followed by
confirmation. Existing account-isolation tests remain part of the run. No schema,
progress key, storage contract, auth logic or hosted configuration changed.

Local browser follow-up passed on 2026-10-30 using actual Home, dashboard,
catalog, registry, enrollment client and retry handler with synthetic metadata
and a stubbed request transport. Home changed Loading → one enrolled on an
unchanged refresh's completion callback. Unavailable curriculum showed Retry
curriculum instead of a join prompt. A genuinely stalled read reached Retry
enrollment after the real ten-second deadline. Restoring transport and clicking
Retry recovered the existing Maths selection and enabled controls. No browser
warnings/errors; no hosted requests or real content. Loopback server stopped.
Evidence: `.local-reports/v131-enrollment-timeout.png` and
`.local-reports/v131-enrollment-recovered.png`. This closes the local browser
follow-up; it does not establish hosted, physical-device or late-write acceptance
beyond the automated tests above.

Manual check locally: Home → trigger a curriculum refresh of unchanged data;
Loading must return to the confirmed count. In My Modules, unavailable curriculum
must offer Retry rather than falsely asking an enrolled student to join. With a
stalled enrollment request, after ten seconds expect an error/retry state, with
previous selections retained. Restore connectivity, retry and confirm the actual
server selection before interpreting the change as successful. Synthetic tests
exercise these paths deterministically; this batch does not claim hosted acceptance.

## Local analytics reliability — 2026-10-30

Local v132 / shell v140 fixes the first two progress-review findings. The learning
snapshot refuses failed/partial reads, preserves any previously confirmed cache
and its timestamp, does not sync achievements from incomplete results, and allows
a subsequent successful request to recover. Existing async account pages display
the failure with Retry. This does not merge pending progress or V2 analytics into
legacy totals, or certify Home's uncached fallback as a complete offline summary.

Streaks use the browser's local calendar day for both session dates and today.
Calendar-day ordinals handle adjacent days without assuming 24 elapsed hours;
duplicates count once. Regressions include Sri Lanka's midnight, yesterday grace,
New York's daylight-saving boundary, year rollover and an expired streak.

Focused tests also cover each failed data source, cached-success preservation,
account switches, recovery and the actual async-page error/Retry handler. Manual
check locally: Account → Analytics with a failed request should show Retry rather
than a newly cached zero summary; restore connectivity and retry. A quiz completed
on the current local calendar day should contribute to today's streak.

## Local global-V2 analytics — 2026-10-30

Owner chose activity plus automatic scores, with manual work separate. Local
v133 / shell v141 reads existing owner-scoped V2 session metadata and merges
owner-matched queued sessions with cloud sessions by receipt ID. Existing legacy
sessions retain their shape and source; no progress rows, keys, grading, history
or database schema are rewritten. Missing V2 tables retain legacy compatibility;
other V2 read failures fail the snapshot rather than caching partial success.

Completed V2 attempts contribute quiz count, study time and streak activity.
Only automatic correct/total values contribute accuracy and best/average scores;
manual-only sessions are excluded from percentage averages. Manual completed/total
counts appear separately on Home, Profile and Analytics. Manual-only percentage
fields show an unscored dash and do not unlock percentage/perfect-score awards.
Question-count achievement descriptions now specify automatically graded questions.
Detailed section/missed-question breakdowns and leaderboard server views retain
their existing scope; V2 repeated-miss counters/Smart selection are not changed.

Tests cover legacy plus V2 activity, mixed/manual-only denominators, duplicate
cloud/queued receipts, foreign-owner refusal, account change during pending read,
failed V2 reads, and actual Home/Analytics rendering without null/zero percentages
for manual-only activity. Session reads retain the existing bounded 5000-row
window per source; no claim of unbounded lifetime totals is made.

Local v136 / shell v144 repairs analytics consistency. Daily trend buckets use
local calendar dates like streaks; their labels parse as local noon so browsers
west of UTC do not shift the label to the previous day. Subject averages retain
each automatic attempt's precision until the final rounding, matching the overall
average rule. Example: 1/6 and 1/2 now average 33% both overall and within their
single subject, rather than the previous 33% versus 34%. Manual-only attempts
remain excluded from score averages. Invalid completion dates are omitted from
daily buckets without discarding their aggregate activity or breaking analytics.
No stored timestamps, scoring/save contracts, queries or hosted settings changed.

Regressions cover Sri Lankan and New York midnight, daylight-saving repeated
hours, year rollover, UTC, date labels, round-after-average and invalid dates.
A local browser rendered the actual aggregator/Analytics functions on synthetic
metadata pre-rendered in Colombo and New York timezones: each showed one 30 Oct
bucket for two same-local-day attempts, 25% accuracy and 33% average. Its fixture
also reported matching subject/overall averages. No browser warnings/errors or
hosted requests; loopback server stopped.
Evidence: `.local-reports/v136-local-calendar-analytics.png`.

Manual calendar check locally: Account → Analytics after an attempt just after
local midnight should group it under that local date. In a timezone west of UTC,
the displayed trend label must retain that date. These checks do not write or
rewrite progress; synthetic boundary cases remain isolated from real accounts.

Manual check locally with a test account: complete a published quiz and open Home,
Account → Profile and Account → Analytics. Activity/time should increase, automatic
accuracy should use only graded questions, and manual work should have separate
counts. A manual-only attempt must not create a zero-percent score. These checks
use synthetic regressions; no hosted change or real-content attempt was performed.

## Local progress recovery — 2026-10-30

Local v138 / shell v146 includes the Home failure-state repair introduced in v134.
Session resolution also shows unknown personal metrics until guest/account status
is confirmed. A signed-in student without a confirmed snapshot sees Loading your
progress and unknown values, then either confirmed metrics or Progress is unavailable with Retry
progress. Unknown signed-in metrics no longer use legacy local-history fallback.
Only one Home request runs per account/generation; errors wait for explicit
Retry, and late responses cannot alter another account's view. Request state is
ephemeral UI state; no persistent progress keys or save contracts changed.

Regressions cover repeated renders, failed load, retry recovery, account switch
and sign-out. The actual Home renderer passed the same synthetic browser sequence:
loading → error/Retry → confirmed 5 answers, 80% accuracy and a two-day streak.
No browser warnings/errors or hosted requests. Loopback server stopped.
Evidence: `.local-reports/v134-home-progress-recovery.png`.

The shared progress loader now has one ten-second deadline spanning profile,
progress metadata and pending offline-receipt reads. Home, Profile and Analytics
can leave loading and expose their existing retry controls when a read stalls.
Timeout preserves the last confirmed snapshot and its age. It does not cancel
underlying requests; expired work is barred from launching further progress reads,
updating the snapshot cache or triggering achievement sync after its late return.
No auth, save, schema or persistent key contract changes.

New regressions cover stalled profile, metadata and pending-storage reads,
confirmed-cache retention, retry recovery, timer cleanup and late-response guards.
The browser ran the actual loader and Home renderer: a stalled synthetic read
reached Retry progress after the real ten-second deadline; restoring transport
and Retry showed 5 answers, 80% accuracy and a one-day streak. No browser
warnings/errors or hosted requests; loopback server stopped.
Evidence: `.local-reports/v135-progress-deadline-recovery.png`.

The owner approved the cache repair batch. Local v138 closes its save/replay
edge cases: a successfully queued operation now also supersedes reads started
before that save, preventing those reads from restoring old cache values or
syncing stale achievements. A snapshot captures pending receipts before cloud
metadata so a receipt replayed during the read stays represented; the existing
receipt-ID merge counts it once if cloud data already includes it. Queue storage,
receipts, RPCs, ownership, save acknowledgements and stored progress are unchanged.

Only the most recently started, non-superseded read may update the snapshot or
trigger achievement sync. A failed latest refresh preserves the last confirmed
snapshot and age. Home honors the sixty-second freshness limit when rendered:
confirmed values stay visible with Refreshing your progress, and failure offers
Showing previously loaded progress with Retry. No automatic retry loop or polling
timer is added. Account and ten-second deadline guards remain.

Regressions cover both response orders, a newer failed read, expiry, deduplication,
retry and fresh-cache reuse. The integrated actual Home/loader test passed an
expired 80% cache → timeout with 80% retained → Retry → fresh 90% sequence.
New save/replay regressions reproduce and close the old-cache restoration and
queue-to-cloud handoff gaps, including an actual IndexedDB outbox replay with
synthetic server acknowledgements. The completion remains counted once after
the queue deletes its acknowledged receipt. This is synthetic transport, not a
new hosted persistence or physical-device acceptance.

Browser access recovered on 2026-10-31. Current v139 passed synthetic browser
acceptance of Home cached refresh/timeout/retry, published/manual Statistics,
Statistics Retry, History replay/timeout/retry and enrollment-client invalid-reply
recovery. The audit records exact evidence and limits: enrollment used a diagnostic
state panel, not the complete catalog UI; no hosted account persistence was tested.
Temporary tabs and both local fixture servers were closed.
No schema, auth, query contract, save format or hosted settings changed.

Manual cache check locally: let Home load, visit another page for at least one
minute, then return Home. The confirmed values should remain visible while
refreshing. If the refresh fails, restore connectivity and click Retry progress;
the notice should clear once fresh values arrive. No repeated owner sign-off is
requested for previously accepted quiz or device flows.

Manual save/replay check locally: with a test account and delayed progress reads,
complete a published attempt, reconnect if needed, then open Home and Account →
Analytics. After a successful refresh the completion must be counted once; an
obsolete in-flight read must not restore its earlier count. Automated synthetic
fixtures exercise the timing deterministically without real academic content.

Manual check locally: sign in and open Home with progress requests stalled;
personal metrics should show dashes, then Retry progress after ten seconds.
Restore connectivity and click Retry: confirmed counts replace the dashes.
Account → Profile or Analytics uses its existing Retry error page after the same
read deadline. Genuine zero progress for a new account or guest remains zero.
These are local synthetic checks, not new cloud-persistence acceptance.

## Deferred and held — not failed checks to repeat

- All staging/public deployments, hosted configuration, secondary-address delivery
  policy and release/recovery actions: deferred until explicitly requested.
- Januda repair/UI: deferred by owner until the framework is established.
- Phone Studio authoring: deferred; do not request it again unless resumed.
- Mechanics 2019: held for owner review; recovered figures excluded.
- Other V2 paper candidates: prepared does not mean academically approved or published.
- Auto-enroll settings: supported, but live defaults have not been enabled.

## Current protected staging — 2026-10-30

Owner approved staging only. Runtime `88c213b`, assets v130 / shell v138, is READY
on the existing mora-eng project as `dpl_4Y6xd1PJ6xdPcXDouftfFWV98e6p`.
It is a preview (API target null), protected by Vercel Authentication, with no
assigned aliases. All 57 deployed file/route/exclusion checks passed against the
reviewed 231-file package; 12 held Mechanics figures remain excluded. The 24
preparation compatibility suites passed before deployment.

Only this preview's exact delivery origin was added (8 → 9 configured origins).
All prior origins and unrelated setting digests were preserved. Delivery metadata
and origin checks pass; unknown origins remain refused and anonymous preview
access returns 302. Both public addresses still point to the prior v114 deployment.
The secondary public origin was not added. No migration, publication or AI change.

The existing disposable student signed in with Semester 1 membership. Under the
same 6-second network latency that exposed v129's bug, Home showed Loading,
then one enrolled semester with a cached-curriculum timeout notice. After normal
networking was restored, Retry curriculum showed Loading then one enrolled
semester with the notice cleared. No false zero was observed in these snapshots;
this was not continuous frame capture or a physical-device test. No question was
opened and no attempt completed. Earlier quiz/phone acceptance retains its scope.

Evidence: `.local-reports/release-v130-2026-10-30/` contains source/build manifests,
`verification.json`, `deployment-target.json`, `staged-http-results.json`,
`staged-delivery-origin-change.json`, `delivery-verification.json`,
`hosted-loading-acceptance.json`, `loading.txt`, `settled.txt`, `loading.png` and
`recovered.png`. No public promotion occurred.

## Cleanup verification — 2026-10-29

The active roadmap and checklist contain current status and release links;
superseded status/maintenance records are archived. Local document targets resolve.
The actual home renderer was exercised with synthetic pending authentication,
loading membership, confirmed empty membership and error states. Loading never
reported zero; only a confirmed empty result did. This is renderer evidence, not
a new hosted authentication test. Screenshot:
`.local-reports/enrollment-loading-verified.png`.

## Manual check of the local flow

Start the local server with MORA_MULTI_UNITS=1 and --published-menu; use
/published-menu-test. Open Unit-wise Papers → Past Paper Questions. Expect two
selectable units, three unique questions and disabled Start when none selected.
Complete the synthetic pack and return: both units show 2/2, with zero unseen.
Never use this harness to claim a real account save or real-content acceptance.

## Historical evidence

[Previous dated test results and rollout records](release-history-through-2026-10-29.md).
These are evidence, not current instructions or requests to repeat acceptance.
