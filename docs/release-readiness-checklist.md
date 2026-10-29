# Current release checklist — 2026-10-29

Stage 14 remains open. This checklist adds no deployment approval.

## Use these links

| Purpose | Link | Version |
| --- | --- | --- |
| Public app | [mora-eng.vercel.app](https://mora-eng.vercel.app) | v114 / shell v122 |
| Review the candidate | [Staged My Modules](https://mora-br1h1b6hr-januparansindu-6726s-projects.vercel.app/dashboard) | v129 / shell v137 |
| Local repairs | Your local development server | Same loading fix as current protected staging |

Older previews are historical evidence, not alternative current candidates.
The staging browser may be signed into a disposable test student.

## Accepted work — do not repeat without a relevant change

- Curriculum navigation, published CS paper/unit menus and enrolled-only semester views.
- Semester/module membership persistence, opt-out, leave/rejoin and account isolation.
- Student admin-route denial and preserved progress contracts.
- Owner-accepted Pause/Resume, Finish while paused, retained answers and exactly-once history.
- Owner-accepted phone offline menus and queued completion/reconnect, at their recorded versions.
- Connected synthetic database/client save-retry and offline regressions.
- Native synthetic worker failed-update/recovery checks; staged desktop offline reload below.

## Remaining work

- Hosted slow-reload acceptance found a transient false zero in v129. A local
  follow-up covers catalog loading and signed-in membership initialization; it
  requires a new staged package and the same delayed-reload check.
- The v129 loading repair is staged; obtain separate approval for any public rollout.
- Resolve the secondary-address delivery policy, then obtain explicit release approval.
- Promote only the approved exact package and verify public routing, delivery and recovery.
- Close Stage 14 with the exact release evidence; then discuss Smart before Stage 15.

## Deferred and held — not failed checks to repeat

- Januda repair/UI: deferred by owner until the framework is established.
- Phone Studio authoring: deferred; do not request it again unless resumed.
- Mechanics 2019: held for owner review; recovered figures excluded.
- Other V2 paper candidates: prepared does not mean academically approved or published.
- Auto-enroll settings: supported, but live defaults have not been enabled.

## Current protected staging — 2026-10-29

Owner approved staging only; public v114 is retained. Runtime `8bc71b2`, assets
v129 / shell v137, is deployed as `dpl_5QwK28Keg8iD8qHXaeJbuj5kb6rp` on the
existing mora-eng project. Target is preview (API target null), READY, with no
assigned aliases. A protected preview was chosen to avoid the production alias
assignment encountered during the prior staging operation.

Only this deployment's exact HTTPS origin was added to DELIVERY_ALLOWED_ORIGINS.
Configured origins increased from 7 to 8; all prior origins and unrelated secret
digests were preserved. The secondary public origin was not added. New and prior
allowed origins pass; an unknown origin returns 403. Anonymous preview access
returns 302 and retains Vercel Authentication. Both public addresses still point
to `dpl_Cwc3t8sh1fLmnGhY1EyVsbtX2M2M`; the canonical public HTML serves v114.

The package contains 231 reviewed source files; 12 held Mechanics figures are
excluded. All 57 deployed file/route/exclusion checks passed with exact source
hashes (allowing only the documented Vercel feedback script on HTML).
The 24 affected compatibility suites passed before packaging. Guest
browser acceptance passed Dashboard's sign-in state, semester catalog, Semester
1 module list and CS paper/unit menus (80 questions); no warnings/errors were
captured. No question was opened or attempt completed. Existing signed-in,
quiz/history and phone results retain their earlier version-specific scope.

Evidence lives in `.local-reports/release-v129-2026-10-29/`: source/build manifests,
`verification.json`, `staged-http-results.json`, `staged-delivery-origin-change.json`,
`delivery-verification.json`, `deployment-target.json` and `staging-menu.png`.
No public promotion, database migration, publication or AI change occurred.

## Cleanup verification — 2026-10-29

The active roadmap and checklist contain current status and release links;
superseded status/maintenance records are archived. Local document targets resolve.
The actual home renderer was exercised with synthetic pending authentication,
loading membership, confirmed empty membership and error states. Loading never
reported zero; only a confirmed empty result did. This is renderer evidence, not
a new hosted authentication test. Screenshot:
`.local-reports/enrollment-loading-verified.png`.

## Manual check on current staging

Open the candidate link above. Browse Modules → Semester 1 → Computer Science
must load both 80-question menus. My Modules must request sign-in for guests.
With a signed-in account, reload Home with slow networking: My Semesters should
show Loading followed by the confirmed count, or Unavailable on request failure.
The renderer's synthetic checks do not certify hosted authentication timing.

## Hosted slow-reload follow-up — 2026-10-29

A disposable student joined Semester 1 on protected v129. With 6-second desktop
network latency, a real Home reload briefly displayed zero enrolled before
settling to one. Therefore the hosted loading check failed; the earlier synthetic
pass was insufficient. Networking was restored. No attempt was opened.

The local display now also treats catalog loading and a signed-in account with
guest membership state as pending. Focused regressions cover both sequences.
This is a display-only follow-up; no auth, membership, progress or data contract
changed. It is not deployed and not yet certified by another hosted delayed reload.
Evidence: `.local-reports/v129-hosted-loading-failure.png`. Public remains v114.

## Follow-up package — 2026-10-30

Local candidate v130 / shell v138 includes the pending-catalog and signed-in
membership initialization display repair from `72b0326`. Only cache references
change during packaging. The protected review link above still serves v129 and
its hosted slow-reload failure remains open. Public remains v114.

After separately approved protected staging, verify exact files, delivery and
unchanged public aliases. Then use a disposable signed-in student with Semester 1
membership, impose 6-second network latency and reload Home. Expect Loading
until both curriculum and membership settle, then one enrolled semester; never
a transient zero. Restore networking after testing. A new hosted failure must
remain open rather than inheriting the synthetic pass. No real quiz is required.

## Historical evidence

[Previous dated test results and rollout records](release-history-through-2026-10-29.md).
These are evidence, not current instructions or requests to repeat acceptance.
