# Stage 13.3 — enrolled-module dashboard

Local implementation, 2026-10-21. `/dashboard` now presents the current account's
confirmed enrolled modules. An empty account gets a **Browse modules** prompt;
guests get sign-in and browsing controls. Loading, unavailable enrollment and
unavailable curriculum have distinct states. A failed request never becomes an
empty account. The dashboard refreshes enrollment once on entry and on account
changes, using the existing Stage 13.2 service and account-generation guards.

The focused `js/app_enrolled_dashboard.js` view joins enrollment IDs to the public
registry helpers. Only modules present in the published server/cache view are
shown. Bundled fallback metadata cannot substitute for a failed public catalog.
Archived or missing module metadata is hidden while the enrollment row remains
intact. Shared modules appear once with explicit published location links;
existing curriculum buttons and placement-aware module entry handle each link.
Browser Back returns to `/dashboard`; existing module-page Back behavior remains.

The old dashboard-wide metrics, recommendations and quick-start panels are
replaced by this module list. Their underlying profile/analytics/history code
is unchanged. Dashboard rendering no longer loads the global learning snapshot
or triggers achievement writes. No progress storage, auth policy, enrollment
schema, curriculum data or quiz scoring was changed. Stage 13.4 remains the
separate progress-preservation acceptance unit.

## Verification

Run `node --check auth.js`, `node --check quiz_app.js`,
`node --check js/app_enrolled_dashboard.js`, `node --check service-worker.js`,
`git diff --check`, and `node --test tests/enrolled-dashboard.test.cjs
tests/enrollments-client.test.cjs tests/enrollments-database.test.cjs
tests/curriculum.test.cjs tests/runtime.test.cjs`. Run
`node tests/enrolled-dashboard.browser.cjs <playwright module directory>
[browser executable]` for the synthetic workflow; the optional executable
overrides Edge. Finally run `python -B tools/check_sync.py --base HEAD`, review
the listed docs/manifest changes, then use `--reviewed` for the final pass.

Synthetic Node checks cover selected-only rendering, shared placements, rename
stability, empty/error/guest/cache states, hidden archived metadata, no dashboard
progress access and once-per-entry refresh. The synthetic browser check uses
production renderers, enrollment service, curriculum adapter and click-handler
code at 1280px and 390px. It exercises catalog navigation, module placement entry,
unenrollment/empty prompt, account isolation, error/retry and guest sign-in.
Edge closed before loading the test page on this machine; the workflow passed
with installed Brave. The harness uses no real questions or backend writes.

## Manual acceptance and deployment boundary

Run `node tests/serve.cjs` and open `http://localhost:4173/dashboard`.
As a guest, expect **Sign in to view your modules**, with working Sign in and
Browse modules buttons. On a test backend with the Stage 13.2 migration applied,
sign in with test account A, enroll through `/catalog`, then use Account menu →
Dashboard. Expect only A's enrolled published modules. Open an explicit location
and use browser Back; expect the dashboard. Unenroll through Browse modules and
return; expect the card removed, or the enrollment prompt if no modules remain.
Repeat with account B, a reload, and a failed/retried read. Expect no account-A
cards and no false empty state after failure. A shared module must appear once,
with separate published location links. Test archived/draft exclusion using
synthetic fixtures instead of changing real curriculum merely for acceptance.

Assets v121 / shell v129 are local only. Last documented production frontend:
v114 / shell v122. The Stage 13.2 migration was subsequently applied to the hosted
backend with user authorization; see [migration evidence](2026-10-21-enrollment-migration.md).
The latest local frontend can now perform the signed-in manual check after
reload. Hosted authenticated browser persistence and physical-device acceptance
remain open. No push, migration or deployment was performed during the original
Stage 13.3 implementation.
