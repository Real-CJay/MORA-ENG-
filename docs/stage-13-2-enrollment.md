# Stage 13.2 — module enrollment

## Hosted database update — 2026-10-21

The user authorized the migration after the local implementation. It is now
applied to the existing backend as `20261021144623`; do not replay the source.
Hosted role/duplicate checks passed and rolled back all test mutations. See
[migration evidence and check now](2026-10-21-enrollment-migration.md). The
frontend rollout and authenticated browser persistence check remain separate.
The implementation notes below describe the original local stage.

Local implementation, 2026-10-21. An account can select a published module once,
independent of how many semester, department or stream placements show it. The
catalog has **Enroll** and **Unenroll** controls, including for common modules.
Guests can browse and open free modules; the selection control opens sign-in.
Selection never grants paid access or changes quiz progress. The existing
dashboard remains unchanged until Stage 13.3, and progress preservation
acceptance belongs to Stage 13.4.

The additive `user_module_enrollments` table uses `(user_id, module_id)` as its
primary key. RLS limits reading, inserting and deleting to the current account;
there is no update grant or policy. Insertion requires a published module with
at least one published placement and published ancestors. Existing selections
remain readable and removable if curriculum is archived. A duplicate insert is
reconciled by reading the account's confirmed rows. The browser never presents
an unconfirmed mutation as saved, clears state on account changes, and disables
selection while the database table is unavailable. No enrollment state is
stored in progress keys or local storage.

The Supabase CLI generated the migration file. This stage does **not** apply it
to the hosted project or deploy the frontend. Supabase's Data API settings may
require explicit exposure of a new table during the separately approved hosted
rollout; the RLS and grants must remain in force. Assets v120 / shell v128 are
local only. Last documented production frontend: assets v114 / shell v122.

## Checks

Run `node --check` on the edited scripts, `git diff --check`,
`node --test tests/enrollments-client.test.cjs tests/enrollments-database.test.cjs
tests/curriculum.test.cjs tests/runtime.test.cjs`,
`node tests/enrollment-catalog.browser.cjs <playwright module directory>`, and
`python -B tools/check_sync.py --base HEAD --reviewed` after reviewing listed
documentation/manifest paths. The PGlite test applies the migration only to a
synthetic, isolated database and checks ownership, duplicate protection, draft
denial, shared placements, archive retention and unchanged synthetic progress.

On 2026-10-21, syntax/diff checks, 28 focused Node tests, the synthetic catalog
browser check at 1280px and 390px, and all 19 affected compatibility suites
passed. A local guest browser check at `/catalog` found five sign-in controls;
choosing one opened the auth modal. The local test server was stopped afterward.
Authenticated browser mutation and hosted persistence remain unverified until
an authorized backend/frontend rollout.

## Manual check

Run `node tests/serve.cjs`, then open `http://localhost:4173/catalog`. As a
guest, choose **Sign in to enroll** on a common module; expect the sign-in
modal, with free **Open module** still usable. With an authorized test account
and the migration installed on a test backend, reload the catalog, choose
**Enroll**, then reload again. Expect **Unenroll** for that module everywhere it
appears. Choose **Unenroll**, reload, and expect **Enroll**. Repeat a click while
the first request is pending, switch accounts, and retry after a failed network
request; expect one account-owned row, no cross-account state and a visible
failure rather than false success. Check a draft/archived module cannot be
enrolled and an archived existing enrollment can still be removed. No real
curriculum or question content needs to be created to perform the synthetic
automated tests. The hosted backend now has this migration, so the latest local
frontend can perform the signed-in check after reload.
