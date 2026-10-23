# Published practice source limit repair — 2026-10-23

This fixes review finding 4 within the existing release-readiness work. The
owner requested the next repair after the older-client compatibility work.
No roadmap stage, live curriculum change, migration or deployment is added.

## Behavior

Published practice, browse and history retry now support up to **100 sources**,
matching the existing catalog, attempt-source, client save and database/history
boundaries. The immutable published-content helper exposes this limit so callers
use the same value. One topic spread across 21 papers can be selected normally.
Source loading remains sequential; it does not start 100 concurrent downloads.

The existing 5,000-question limit applies to an attempt, not the selected bank.
A bank can have more questions while a requested subset stays within that limit.
An oversized direct attempt returns a useful question-count message. Inputs with
101 sources are refused. Per-entry pack/asset and upload limits are unchanged;
in particular, the 20-pack limit inside one uploaded version is separate.

Every selected question retains its immutable owning version; combined question
deduplication, topic reconciliation, Standard / Weak / Smart selection, grading,
session/answer shapes and account ownership are preserved. The only `auth.js`
change enables the existing history retry button for the same source boundary.
No progress keys or stored history are migrated. Failed source verification
cannot start a partial attempt. Closing browse or changing account/navigation
during historical loading stops after the current source and releases its copy.

## Evidence

Synthetic regressions cover a 100-paper topic, limited practice and unique saves,
per-question owning versions, review/retry, refusal of 101 sources, failed later
sources and a 5,100-question bank with a bounded attempt. The existing isolated
database test now saves/reviews 100 source references and rejects 101 while
retaining its owner-only checks. No hosted database is involved.

Offline cache checks download/reopen 21 sources without a network request.
History UI checks preserve the exact recorded source list in retry events.
Browser acceptance at 1280px and 390px covers a 21-paper topic, cancelled browse,
normal browse, five-question practice, original-version saves, answered counts
and a Weak Areas exam. Existing multi-topic and frozen-v114 compatibility browser
checks were repeated. These tests do not replace hosted, physical-device or
installed-PWA acceptance.

## Manual check

Set `MORA_MANY_SOURCES=1` and `MORA_TEST_PORT=4202`, then run
`node tests/serve.cjs --published-menu`. In another terminal with those variables,
run `node tests/published-menu.browser.cjs <playwright module directory>`.
Leave the other optional fixture flags unset.

Open `http://localhost:4202/published-menu-test` → Unit-wise Papers → Past Paper
Questions. First unit should show **21 questions**. Show Selected Unit must
browse **1 / 21**. Close browse, set Custom to **5**, then Start Quiz → Practice
→ No Timer. Expect five questions and no source-limit error. Finish and return:
expect **5/21 answered** and **16 unseen of 21**. The source-paper list contains
21 synthetic papers. Reload resets this fixture's in-memory progress.

Local assets are v125 / shell v133. Nothing is pushed, deployed or published.
Hosted/device release acceptance and the real-paper migration remain open. The
latter still needs missing Mechanics diagrams, source/presentation review and an
approved bundled identity/history cutover. Stage 14 remains incomplete.
