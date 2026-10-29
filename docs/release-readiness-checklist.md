# Current release checklist — 2026-10-29

Stage 14 remains open. This checklist adds no deployment approval.

## Use these links

| Purpose | Link | Version |
| --- | --- | --- |
| Public app | [mora-eng.vercel.app](https://mora-eng.vercel.app) | v114 / shell v122 |
| Review the candidate | [Staged My Modules](https://mora-ey97y0lcf-januparansindu-6726s-projects.vercel.app/dashboard) | v128 / shell v136 |
| Local repairs | Your local development server | Includes unreleased enrollment loading fix |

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

- Full-app authentication timing remains a separate acceptance scope; the loading
  renderer passed automated and synthetic browser checks.
- Package any new approved runtime edits before a further rollout. Staged v128 does not contain them.
- Resolve the secondary-address delivery policy, then obtain explicit release approval.
- Promote only the approved exact package and verify public routing, delivery and recovery.
- Close Stage 14 with the exact release evidence; then discuss Smart before Stage 15.

## Deferred and held — not failed checks to repeat

- Januda repair/UI: deferred by owner until the framework is established.
- Phone Studio authoring: deferred; do not request it again unless resumed.
- Mechanics 2019: held for owner review; recovered figures excluded.
- Other V2 paper candidates: prepared does not mean academically approved or published.
- Auto-enroll settings: supported, but live defaults have not been enabled.

### Latest staging record — 2026-10-29

This is the current staged package. Earlier version-specific evidence is archived. Runtime `33a9e69` (v128 / shell v136) was staged as
`dpl_7cz4Qw3rAXFhM2dcNjWJ8RqVA7aW` at
https://mora-ey97y0lcf-januparansindu-6726s-projects.vercel.app .
All 33 mapped compatibility suites passed at evidence commit `3420a5b`; 57
deployed file/route/exclusion checks passed for that exact staged package.
Only its exact delivery origin was added; prior origins and unrelated secret
digests were preserved. Anonymous staging requests retain Vercel protection.

Despite skip-domain staging, the secondary project alias was assigned to the
candidate. With explicit owner approval it was restored to the previous
`dpl_Cwc3t8sh1fLmnGhY1EyVsbtX2M2M`. Both named public addresses serve v114;
the candidate's actual assigned-alias list is empty. Deployment metadata's
historical alias field is not proof of current routing. No full-project rollback
or public promotion was performed.

The staged disposable student passed enrollment/reload and published CS menus.
The saved source and real staged shell survived a controlled desktop offline
page reload; single-unit selection and reconnect/progress recovery passed.
Networking was restored. This is not a physical-phone upgrade or browser-restart
test. No real question was opened or completed in this batch. Previously accepted
owner quiz/history and phone results retain their original scope.

Evidence: ignored `.local-reports/stage14-production-33a9e69-2026-10-28/`
contains `staged-http-results.json`, `alias-restoration-verification.json`,
`delivery-verification.json` and `release-domain-preflights.json`;
`.local-reports/staged-offline-network-2026-10-29.json` records offline evidence.

Remaining: the secondary origin
`https://mora-eng-januparansindu-6726s-projects.vercel.app` returned delivery 403;
the canonical public and staged origins passed. Adding the secondary origin or
redirecting that address requires a separate scoped decision. Do not promote
the candidate under this inspection/repair authorization.

Local weakness repair (verified with synthetic browser states and regression
tests): show loading/unavailable membership instead of a false
zero count during initial authentication, enrollment loading or an enrollment
error. Check on a local server with a signed-in account and slow networking:
Home → My Semesters must show Loading, then the real count; a confirmed empty
account may show zero. The staged URL remains unchanged until another approved
package rollout. Januda UI changes remain deferred alongside its repair.


## Cleanup verification — 2026-10-29

The active roadmap and checklist contain current status and release links;
superseded status/maintenance records are archived. Local document targets resolve.
The actual home renderer was exercised with synthetic pending authentication,
loading membership, confirmed empty membership and error states. Loading never
reported zero; only a confirmed empty result did. This is renderer evidence, not
a new hosted authentication test. Screenshot:
`.local-reports/enrollment-loading-verified.png`.

## Next package — local only

The approved loading repair is being packaged with assets v129 / shell v137.
The public and staged URLs above still serve their recorded versions. The only
runtime differences from staged v128 are the enrollment loading display and
cache-version references. No deployment, publication or backend change is
authorized by preparation.

Manual check after an approved rollout: sign in, reload Home with slow networking,
and expect My Semesters to show Loading followed by the confirmed count. On
request failure it must show Unavailable rather than zero. Check Browse Modules
and My Modules retain the existing semester selection.

## Historical evidence

[Previous dated test results and rollout records](release-history-through-2026-10-29.md).
These are evidence, not current instructions or requests to repeat acceptance.
