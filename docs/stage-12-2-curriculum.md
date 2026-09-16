# Stage 12.2 — shared curriculum identities and publication

## Curriculum UI usability repair — 2026-09-16

Local-only UI repair after backend checkpoint `4799d5d`. Database operations,
permissions, IDs, draft/publication rules and progress are unchanged. No delete
feature was added. Asset query 92 / worker v96 deliver the updated script/styles.

- Module appearance cards now identify the module and separate **Manage appearance**
  (this location only) from **Edit shared module** (shared metadata everywhere).
- The editor heading shows module → semester → department → stream where applicable.
  Selected controls are highlighted. Technical IDs are collapsed by default.
- Visibility descriptions distinguish draft/archive from a published entry hidden
  behind an unpublished parent. Position guidance and save buttons explain scope.
- Save/close and publish/draft/archive are separate groups. Styling is scoped to
  the curriculum panel; all existing save/conflict/uncertain-outcome guards remain.
- On small screens the editor appears above the tree and receives focus on selection.
  Fields/buttons wrap instead of overflowing. Browser-verification skills prompted
  visual and control-bound checks at 1262×568 and 390×844: 53 assertions passed each.

Manual check: `node tests/serve.cjs --curriculum-admin` (or set MORA_TEST_PORT=4194)
→ `/curriculum-admin-test` → Curriculum. Expand a semester, choose Manage appearance:
verify the heading/location and Save position. Open Technical details only if IDs
are needed. Compare Edit shared module, cancel a publication confirmation, and
repeat at phone width. The same UI is available locally under normal Admin →
Curriculum with the existing live backend. No new production SQL is required.

## Authorized live backend update — 2026-09-16

The user authorized application after seeing backend-not-ready and guest-statistics
404 errors. Both migrations below are now applied to existing project
`zjjvtqcuaqyccxdklvbs`; do not replay them. Earlier local-only statements below
describe the original implementation handoff, not current backend status.

| Local source | Live tracking version |
| --- | --- |
| 20260915163949_shared_curriculum_identities.sql | 20260916050657 |
| 20260915165847_admin_guest_statistics.sql | 20260916050700 |

The missing guest RPC now returns only the seven numeric aggregates consumed by
Admin Statistics. A private, fixed-search-path function verifies the protected
admin flag; the public wrapper is an invoker, with anonymous execution revoked.
Existing guest table permissions/policies and records were not changed. Guest
counts describe recorded guest IDs, not verified unique people. Conversion counts
only existing linked records with user IDs; missing historical links are not guessed.

Isolated SQL tests passed for both migrations, including admin/non-admin denial,
empty/populated aggregates, duplicate guest IDs and revoked admin access. Live
read-only checks confirmed public/admin identityVersion=1 and successful admin
guest-statistics execution without returning user records or totals to agent context.
Security advisors reported no new findings: the two intentional private-table
RLS notices and existing paid leaked-password protection limitation remain.

Manual check now: reload the normal app → Admin → Curriculum → Retry / refresh.
The migration-required message should disappear. Statistics should no longer
request a missing admin_guest_stats RPC. No frontend push/deployment or spending
was performed. Hosted browser acceptance remains with the user.

Implemented locally from `aec0444`. Classic scripts and existing registry/RPC
boundaries retained. No live migration, deployment, new hosted project, spending,
question inspection, enrollment or uploads in this unit.

## Contract

- `curriculum_department_identities` is the canonical department; a department's
  existing semester row links through nullable `identity_id`. Unique identity +
  semester prevents duplicate appearances. Shared stream identities belong to a
  department identity; stream semester rows retain their original parent IDs.
- No seed, name matching or automatic mapping occurs. Existing unlinked rows keep
  their names, visibility and URLs. An administrator selects their identity once,
  with confirmation. Existing links/parents, placement module/location and semester
  type are immutable. A different placement needs a new record, then archive old.
- Shared names are edited under **Shared departments and streams**. Snapshots
  resolve linked labels from the identity, including for older clients. Stored
  legacy labels are compatibility fields, not independently editable shared names.
  Case-insensitive trimmed identity names are unique (streams within department).
- Public snapshots remain schemaVersion 1 with additive identityVersion 1 and two
  identity arrays. The new admin UI fails safely if this extension is absent.
  Old public snapshots/caches and bundled metadata still work. New validated caches
  retain identity metadata; admin drafts never enter them.
- `MoraCurriculum.departmentModules(identityId)` returns semester-grouped,
  deduplicated modules across that identity's placements/streams. Module keys,
  loaded question arrays and progress remain unchanged. Student filter UI is Stage 13.
- New records/placements default to draft in the UI. Publish requires published
  ancestors and identities; modules without supported content stay unavailable.
  Order is a signed integer; lower first, ID breaks ties. Each save is transactional
  and revision-checked. Multi-record publication is explicit, parent-first.
- Archive hides public descendants but never deletes history or purchases. Archived
  records are read-only. Returning a record to draft also hides its descendants.
  No automatic cascade writes or archive reversal UI.
- Public table access is SELECT-only plus RLS. Writes use the existing authenticated
  private admin-checking function. New tables have explicit grants and RLS; linked
  identity visibility also restricts direct reads. No expanded progress access.

## Local checks

Run from the repository terminal:

```powershell
node --test tests/*.test.cjs
python -B tools/check_sync.py --base aec0444 --reviewed --inventory --output .local-reports/sync-status.json
$env:MORA_TEST_PORT='4192'
node tests/serve.cjs --curriculum-admin
```

Open `http://127.0.0.1:4192/curriculum-admin-test` → Curriculum. The harness is
synthetic, in-memory and never calls Supabase or loads real questions. Its mock
is not a database permission validator; isolated PGlite tests execute the SQL.

1. Expand Shared departments and streams → New shared department → Electrical →
   Save. It is draft. Publish it after confirmation. Expand it to create shared streams.
2. Create two departmental semesters. Publish them, then **Link department** in
   each: select the same Electrical identity and confirm. Publish both links.
3. Rename Electrical under shared identities: both linked labels change, IDs stay.
   For legacy unlinked entries, select the entry and choose an identity explicitly.
4. In either location choose **Place existing module**, select Synthetic math,
   Save then Publish. Both appearances edit the same module; no bank is copied.
5. Change Order, Save; test Publish cancellation, Return to draft and Archive.
   Archive should retain a read-only row. Missing content stays marked No content.
6. Toggle offline: writes disable. Student/Guest deny admin access. Unsaved tab
   switching warns. Test narrow mobile layout and keyboard tab navigation.

Automated browser replay uses `tests/curriculum-admin.browser.js`: 42 assertions
passed at desktop 1262×568 and mobile 390×844. Includes conflicts, lost replies,
duplicate clicks, account switching, canonical rename, placements, archive and
draft-cache exclusion. Browser errors were empty. SQL tests cover role denial,
duplicate identities/links, invalid stream mapping, publication gates, archive
visibility, preserved history and explicit legacy mapping. Runtime tests cover
rename-safe cross-semester filtering, invalid snapshots and offline caches.

Browser skills prompted separate visual/mobile checks; Supabase skills prompted
explicit grants, RLS and isolated SQL verification. No hosted advisor or hosted
end-to-end test was run for this unapplied migration.

## Database-first rollout — separate authorization required

1. Review `supabase/migrations/20260915163949_shared_curriculum_identities.sql`.
   Requires Stage 11 tables/RPCs. Obtain a backup and inspect current curriculum
   metadata/constraints; do not replay root historical setup scripts. No automatic
   mapping is needed to apply it: existing links remain null and public access remains.
2. With explicit production approval, apply once to the existing backend, record
   local/live migration version mapping and run security advisors. Verify anonymous
   published reads, admin writes and blocked student writes through hosted APIs.
3. Deploy the client afterward (asset query 91 / worker v95). Old admin code cannot
   create new unlinked departments after migration, so coordinate the rollout.
4. Admin confirms legacy department/stream mappings deliberately. Verify canonical
   renames, duplicate rejection and publication with approved records. No bulk seed.
5. Do not drop identities/columns to roll back after links exist. Retain data,
   disable affected administration and review a forward repair instead. Student
   fallback access remains; restoring an old admin client is not a full rollback.

Deviations: none. Physical-device and hosted acceptance remain manual release gates.
