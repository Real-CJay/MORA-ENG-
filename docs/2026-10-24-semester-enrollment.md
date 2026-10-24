# Semester enrollment and personal navigation — 2026-10-24

The owner approved option A (join semesters, then choose modules), the proposed
home/navigation changes, and removable automatic module defaults. This is a
scoped refinement of enrollment before resuming Stage 14 acceptance; no roadmap
stage is added or renumbered. The Mechanics 2019 paper stays held for owner review.

## Student behavior

- Home has Start Practicing and Leaderboards. The two former Past Papers / Target
  Quiz shortcuts become Browse Modules and My Modules; Januda Ayya stays in place.
- My Semesters shows only confirmed semester memberships. Personal semester views
  show only selected modules in that semester. Browse Modules remains the place
  to discover all published curriculum, including free guest access.
- Browse Modules is semester-first, then department/stream where applicable.
  Join the chosen semester/context before selecting modules. Multiple semesters
  can be joined. My Modules groups selected modules under those semesters.
- A semester appearance can enable Auto-enroll. Joining applies its applicable
  common/department/stream defaults in one transaction. Students can remove those
  modules. Refresh, reload and a repeated join do not re-add a removed default.
- Leaving a semester hides it from personal views and retains module selections
  and all progress. A subsequent explicit rejoin is a new join and applies the
  current defaults. Changing department/stream uses leave and rejoin.
- Module enrollment remains canonical across shared appearances: removing a
  shared module removes its selection from other joined semesters too. The UI
  explains this where the module appears in multiple joined semesters. Question
  data, progress keys and owning content versions are never duplicated.
- Existing module selections are retained without guessing semester membership
  from shared placements. Students explicitly join the semesters they want.

## Admin and data contract

Admin → Curriculum → the module's **Manage appearance** editor contains
**Auto-enroll students**, saved through **Save appearance**. It is per appearance,
not a global change to the shared module. The existing admin-only revision-aware
write path checks a strict boolean and rejects stale revisions.

The local CLI-created migration is
`supabase/migrations/20261024062800_semester_enrollment_defaults.sql`:

- Adds `curriculum_placements.auto_enroll`, default false. No real module's flag
  is enabled, no new curriculum is seeded, and no existing selection is changed.
  The owner chooses which Semester 1 modules should be automatic in admin.
- Adds account-owned `user_semester_enrollments`, keyed by user/semester, with
  optional department/stream context, ancestry foreign keys and supporting
  indexes. RLS permits own SELECT/INSERT/DELETE with published ancestry on insert;
  UPDATE and anonymous access are not granted. Archive does not delete history.
- Adds the authenticated, SECURITY INVOKER `enroll_semester` RPC. It pins the
  expected account to `auth.uid()` so an account switch cannot enroll the new
  account using an earlier click. Semester/default-module insertion is atomic;
  duplicate joins do not reapply defaults. Published ancestry is checked even
  for an admin acting as a student. Other departments/streams are excluded.
- Keeps the existing canonical `user_module_enrollments` table and all progress,
  receipt, session, auth and scored-question storage shapes unchanged.

Changing an Auto-enroll setting applies to **future joins**, not current members.
Turning it off never removes existing selections or progress. It does not grant
paid access, expose drafts or publish a paper.

The dedicated classic-script semester client clears account state immediately,
rejects stale responses, bounds requests and confirms mutations by reading back.
An unconfirmed or failed change is not displayed as saved. It does not queue
offline enrollment writes. Missing migration errors are explicit. Older snapshots
without the new optional boolean remain readable; malformed booleans are refused.
Earlier pure catalog helpers remain available to existing tooling, while the
live app calls the new semester-first view. No module-system/build rewrite.

Local frontend assets are **v126 / shell v134**. The new client is precached, and
the existing `/catalog` navigation now uses the offline app-shell fallback.
Hosted production frontend remains on its separately verified release. The
database migration is now hosted as recorded below; frontend deployment is
separate.

## Verification and repeatable checks

- `node --test tests/semester-enrollments-*.test.cjs` covers actual migration SQL,
  strict defaults, account-pinned RPC ownership, guest/admin/student permissions,
  failed joins, duplicate/removable defaults, scope, shared identities and client
  request/account races. The views test covers the personal semester intersection.
- The existing enrollment-progress database regression now applies this migration
  and verifies real legacy/V2 history, counters, receipts, source versions and
  attempt review remain identical through semester joins/leave/rejoin/defaults.
- `node tests/semester-enrollments.browser.cjs <playwright module directory>`
  uses actual classic-script views/services and click handlers with synthetic
  accounts/catalog at 1280 and 390px. It checks navigation, defaults/removal,
  personal filtering, shared modules, department/stream and account isolation,
  plus real responsive viewport width and unclipped controls. No hosted requests.
- The existing synthetic curriculum-admin browser script now saves Auto-enroll
  and verifies only the selected appearance changed. Existing dashboard/pending-
  progress browser acceptance is retained. Generated screenshots/reports belong
  under ignored `.local-reports`, not the live app or content banks.
- Run syntax/diff checks and `python -B tools/check_sync.py --all --base HEAD
  --reviewed --inventory --output .local-reports/2026-10-24-semester-enrollment-sync.json`.
  A local regression pass does not certify hosted or physical-device acceptance.

## Manual acceptance and rollout

The frontend is **local**, with the migration now applied to the existing hosted
backend. Reload `http://localhost:4173/catalog` if an earlier migration-unavailable
message remains. Use `localhost`, not `127.0.0.1`, for the allowed local origin.
No first-semester modules have been chosen as automatic: all flags start off.
Existing manually selected modules are retained; join Semester 1 to display them
in the personal semester views. Students can select additional modules there.

Check the local app against the migrated backend:

1. Admin → Curriculum → Semester 1 → a chosen module → Manage appearance. Enable
   Auto-enroll students → Save appearance → reload. Expect the flag retained for
   this appearance only. Turn it off and save to check the opposite direction.
   Do not enable real modules merely to complete an automated test.
2. As test student A, open `http://localhost:4173/catalog` → Semester 1 → Join.
   Open My Modules: expect automatic modules plus any retained manual choices.
   Remove an automatic module, reload and expect it to remain removed.
3. Home → My Semesters should contain only joined semesters. Open one: expect
   only selected modules. Add modules returns to that semester's catalog.
   Browse Modules still exposes published choices; past/target modes remain
   inside the module. Verify keyboard activation and phone-width layout.
4. Leave a semester: expect it hidden from My Semesters, with quiz history kept.
   Rejoin: expect current defaults applied. Test account B must not see A's
   selections. Check failures/retry and unchanged history after switching back.
5. Use synthetic fixtures for additional semesters, shared modules and departments
   until real published curriculum exists. Do not fabricate live curriculum for
   acceptance. Check actual signed-in reload and a physical device separately.

Frontend deployment, enabling live defaults and real-content publication remain
distinct rollout actions. Stage 14 remains open, including the
earlier inconclusive phone offline check; this work does not mark it complete.

## Authorized hosted migration — 2026-10-24

The owner authorized applying the prepared migration to the existing **MORA
QUIZ** project `zjjvtqcuaqyccxdklvbs`. The project was ACTIVE_HEALTHY and the
required parent tables/constraints and prior curriculum writer were present.
The new table, column, RPC and migration entry were absent before application.
The verified feature was committed as `fe1c4b9` before applying SQL.

| Local source | Hosted tracking version | Result |
| --- | --- | --- |
| `20261024062800_semester_enrollment_defaults.sql` | `20261024074551` | Applied as `semester_enrollment_defaults`; stored SQL exactly matches source after CRLF/LF normalization. |

Source SHA-256: `3c6644e6ddf3b5a7f190eb93cb9398261d276b184b8817d7744dec6d33c77c6c`.
The MCP tracking timestamp differs from the CLI-created local source timestamp;
do not apply a second copy to reconcile that naming difference.

Verification:

- The precommit compatibility report matched the exact source snapshot: 33 suites
  passed, 401 counted tests plus inventory checks; 38 referenced classic scripts
  and worker passed syntax checks, and the diff check passed. Synthetic browser
  checks passed at desktop and phone widths. These results belong to the feature
  source committed as `fe1c4b9`; the report's original fingerprint used its parent
  HEAD and is not a fresh postcommit report.
- Hosted metadata confirms RLS, one composite primary key, four foreign keys,
  four indexes and three owner policies. Authenticated SELECT/INSERT/DELETE and
  RPC execute are granted; UPDATE and anonymous table/RPC access are denied.
  The RPC is SECURITY INVOKER with an empty search path. Both private writer
  functions deny direct application-role execution. `auto_enroll` is a NOT NULL
  boolean with default false. No flags or semester memberships were backfilled.
- A successful hosted rollback-only transaction checked account-pinned RPC
  refusal, own join, duplicate join, unchanged module selections with defaults
  off, cross-account read isolation, and anonymous table/RPC denial. It used
  existing student identities internally without returning account records.
  All membership writes were rolled back; no defaults were enabled or retained.
- A broader proposed rollback probe including removal and temporary flag changes
  returned connector `Invalid or expired requestState`; it is **not** claimed as
  passed. A subsequent read confirmed no running probe, no semester memberships
  and all defaults off. Removable defaults, leave/rejoin, scoped defaults,
  unauthorized writes and progress preservation remain covered by the actual
  migration's synthetic database tests and browser tests, pending signed-in
  hosted UI acceptance. The successful reduced hosted probe used no delete or
  curriculum-setting operations.
- Anonymous REST access to the new table resolves and returns HTTP 401 / `42501`
  with the allowed `http://localhost:4173` CORS header. Published placement
  metadata returns HTTP 200 with boolean flags, all false. The read-only network
  probe required execution outside the network-restricted sandbox.
- Security advisors are unchanged: 15 existing no-policy notices and the existing
  [leaked-password protection warning](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).
  Performance advisors introduce only three informational
  [unused-index notices](https://supabase.com/docs/guides/database/database-linter?lint=0005_unused_index)
  for the new FK support indexes before real use; there are no new missing-FK-index
  or policy-performance warnings. Existing performance findings remain outside
  this scoped migration.

No frontend or Edge deployment, Git push, auth setting change, question/progress
rewrite or paper publication occurred. The Mechanics 2019 review hold remains.
Signed-in reload/account switching and physical-device acceptance remain open;
SQL role checks do not certify those browser flows.

The security choices follow the current [Supabase database function guidance](https://supabase.com/docs/guides/database/functions)
and [RLS guidance](https://supabase.com/docs/guides/database/postgres/row-level-security).
The [changelog](https://supabase.com/changelog) was checked; no SDK or platform API
upgrade is part of this feature.
