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
Hosted production remains on its separately verified release; neither this
migration nor frontend has been deployed by this refinement.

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

This is **local implementation**, not a deployed feature. The hosted backend
needs the separately authorized migration before these controls can save.
Until then the local app shows a migration-unavailable state, and admin does
not pretend the Auto-enroll setting is supported by the older backend.

After applying to an authorized test backend:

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

Frontend deployment, hosted migration, enabling live defaults and real-content
publication are distinct rollout actions. Stage 14 remains open, including the
earlier inconclusive phone offline check; this work does not mark it complete.

The security choices follow the current [Supabase database function guidance](https://supabase.com/docs/guides/database/functions)
and [RLS guidance](https://supabase.com/docs/guides/database/postgres/row-level-security).
The [changelog](https://supabase.com/changelog) was checked; no SDK or platform API
upgrade is part of this feature.
