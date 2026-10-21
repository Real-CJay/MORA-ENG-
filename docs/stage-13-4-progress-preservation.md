# Stage 13.4 — enrollment and curriculum progress preservation

Local verification, 2026-10-21. No runtime or schema change was needed. The
existing module/question/version identities preserve progress independently
of enrollment records and curriculum display names. This stage adds focused
regressions and records evidence; assets remain v121 / shell v129.

## What was checked

| Boundary | Production behavior exercised | Result |
| --- | --- | --- |
| Enrollment removal and re-addition | Actual enrollment SQL alongside legacy/V2 save RPCs | Answers, counters, sessions, immutable attempt links and receipts remain unchanged. |
| Module, department and stream rename | Actual curriculum-write RPC with stable module ID | Existing history and enrollment keep their identity; receipt retries add no counters or attempts. |
| Shared curriculum placement | Actual registry/selection adapter and shared SQL placements | Common and departmental routes resolve the same module key; dashboard deduplication and separate location links still work. |
| Archived module/placement | Actual curriculum-write and owner-review RPCs | New enrollment is denied, existing enrollment can be removed, and old versions and attempt reviews remain intact. |
| Pending offline progress | Actual client save/load helpers and IndexedDB outbox | Legacy and V2 answers/sessions retain their original account, receipt and version identities through unenrollment, re-enrollment, rename and reload. |
| Version and account separation | Two V2 versions of one synthetic question and two accounts | Each version retains its own response; account B cannot see or drain A's pending work or review A's attempt. |
| Guest history | Actual guest storage helpers and registry adapter | Renaming and shared routes reuse the same synthetic history key and V2 module/version identity after reload. No enrollment is created. |
| Browser controls and native storage | Production renderers, client and click handlers at 1280px/390px | Unenroll/empty, account switch, rename and retry preserve answers; native IndexedDB still contains pending answers/sessions after real page reload. |

The database regression snapshots all synthetic rows in legacy answers,
performance and sessions, V2 answers/sessions, progress receipts and attempt links
before and after the transitions. It uses isolated PGlite and actual migration
SQL. The client regression reopens the production outbox against the same
synthetic IndexedDB store. The browser harness intercepts its test-only URL,
uses synthetic metadata/accounts and no live backend, and checks native browser
storage. All question identities and responses are synthetic. No real banks,
figures, exports or user history were inspected or changed.

## Repeat locally

Run `node --test tests/enrollment-progress-database.test.cjs
tests/enrollment-progress-client.test.cjs`. Run
`node tests/enrolled-dashboard.browser.cjs <playwright module directory>
[browser executable]`; Brave was used at desktop and phone widths because
Edge had failed to launch during Stage 13.3. Run `git diff --check` and
`python -B tools/check_sync.py --base HEAD`, review the listed doc/manifest paths,
then use `--reviewed` for the final pass. These tests supplement the existing
runtime, outbox, V2 history/retry and curriculum regressions.

## Manual acceptance still to record

Run `node tests/serve.cjs` and use `http://localhost:4173` with the latest local
frontend. The enrollment database migration is already hosted. In test account
A, enroll in a published module, complete an authorized practice attempt and
note its history entry and answered count. Open `/catalog`, unenroll, reload,
and open `/dashboard`: expect the card removed. Re-enroll and reopen the same
quiz mode: expect the original history and answered count. Review the earlier
attempt: expect its original responses and source version. Sign into test
account B: expect no account-A enrollment/history; return to A and confirm it
remains. Check a pending save across network loss/reload/reconnect without
clearing site data or deleting its receipt queue.

Use synthetic fixtures for rename, shared-placement and archive checks; do not
rename or publish real curriculum just to complete acceptance. Re-enrollment
does not grant paid access. Existing historical progress remains available even
while a module is not enrolled. Do not clear browser storage to test preservation.

The focused local verification is complete. Signed-in browser persistence on
the hosted backend, physical-device/offline acceptance and separately authorized
frontend rollout remain open gates for Stage 14. The last documented production
frontend remains v114 / shell v122. This stage did not deploy, migrate, push or
change real curriculum/progress. Smart behavior remains deferred until after
Stage 14 as previously agreed.
