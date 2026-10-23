# Published V2 topic reconciliation — 2026-10-23

This fixes review findings 1 and 2 within the existing release-readiness work.
The owner approved the recommended reconciliation approach. No new roadmap
stage, hosted write, legacy-history migration or content publication is implied.

## Rules

For otherwise identical V2 questions, differences in `unit` and `unitKeys` do
not prevent combined practice. The transient combined view unions their unit
keys and keeps the first matching source's primary unit, question content and
owning version. The original verified copies remain unchanged. Prompt, answer,
explanation, source, stimulus and image conflicts are still rejected. Legacy
flat-question conflict handling remains unchanged.

Metadata selection matches each copy against the requested units before
deduplicating IDs. Counts, setup progress and actual practice use that rule and
the same catalog source order, even if the unit selection order is reversed.
Each unit chip computes progress using the sources that match that unit.
Historical answers still belong to their recorded immutable versions. A copy
excluded from the selected units cannot take ownership from a matching copy;
answers from another version are not silently credited or migrated.

Full papers and stored history retain the original source metadata. Only the
temporary combined view contains the reconciled membership. No question IDs,
answer/session contracts or progress keys are changed.

## Verification and manual check

Focused synthetic tests cover differing primary/secondary memberships,
nonmutation, strict content/asset conflicts, counts, version-bound progress,
Weak Areas, reversed unit selection, one save per ID and cold offline selection.
Browser checks use the actual menu, browse, mode picker and practice helpers at
1280px and 390px, with all hosted requests blocked.

To run the new fixture, set `MORA_SPLIT_MEMBERSHIPS=1` and
`MORA_TEST_PORT=4200`, then run `node tests/serve.cjs --published-menu`. In another
terminal with those same variables run
`node tests/published-menu.browser.cjs <playwright module directory>`.
Keep `MORA_MULTI_UNITS` unset for this fixture.

Open `http://localhost:4200/published-menu-test` → Unit-wise Papers → Past Paper
Questions → Deselect All → Second unit. Expect **3 questions** in both the chip
and setup. Show Selected Unit must browse three questions. Practice → No Timer
must start three unique IDs. Finish and return: expect **3/3 answered** and
**0 unseen of 3**. Reload to reset this synthetic fixture, select both units,
then start: expect three unique questions, one response per question, and no
published-question conflict. This local fixture saves only in memory.

Local delivery assets are v123 / shell v131. The 20-source limit, old-client
rollout protection and real-paper migration blockers remain separate findings.
Nothing is deployed by this repair. Hosted, physical-device and real-content
acceptance remain open.

Verification deviation: the publication suite exceeded the checker's generic
60-second limit on this host. Only that suite now has a finite 180-second budget;
all its assertions still run, nonzero exits still fail and timeout still fails.
A focused checker regression covers these rules. Other suites retain 60 seconds.
