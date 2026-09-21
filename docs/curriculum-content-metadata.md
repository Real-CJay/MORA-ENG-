# Units and papers database foundation

Approved 2026-09-20. Local implementation only; no production SQL, deployment,
real-content inspection or backfill. Existing Studio work remains separate.

## Contract

- `curriculum_units`: stable text `id`, immutable `placement_id` and positive
  integer `unit_key`, editable `label`, `sort_order`, `status`.
- `curriculum_papers`: stable text `id`, immutable `placement_id` and string
  `paper_key`, editable `label`, `sort_order`, `status`.
- IDs follow existing curriculum rules (lowercase letter first, then lowercase
  letters/digits/underscore/hyphen; at most 64 characters). New UI should generate
  prefixed UUID IDs once and retain them across uncertain-write retries.
- Labels: nonblank, at most 120 characters. Paper keys: nonempty, at most 120
  characters, no leading/trailing spaces. Unit keys remain numbers, not UUIDs.
  Existing manifest `units[].id` maps to `unit_key`; `papers[].year` maps to
  `paper_key`. A year key can contain a batch/session suffix.
- Uniqueness is per module placement, including archived records. Parent and content keys
  cannot be changed through the write API. Archive instead of delete; archived
  entries are read-only. Client roles have no direct mutation privileges.
- Records belong to an exact semester/department/stream module placement. The
  module identity remains shared, while Semester 1 and Semester 2 may have different
  content. A paper can span multiple units; neither table has a paper-to-unit link.
- Creation is draft-only. Publication requires a published parent module.
  An archived parent chain prevents new records/edits but permits archiving children.
  Public reads require the placement and every ancestor to be published.
- Metadata publication does not publish questions or make empty modules playable.
  Database selection metadata does not rewrite immutable R2 manifests or offline
  content. Existing question IDs, progress keys and loaders are unchanged.
- Tables initially contain no records. Do not interpret empty metadata as an
  instruction to remove existing bundled units/papers. Any legacy metadata
  backfill requires explicit, content-safe review; do not infer mappings by label.

## Existing API, additive fields

`curriculum_snapshot(p_admin)` retains `schemaVersion: 1` and `identityVersion: 1`.
The placement correction raises `contentMetadataVersion` to `2` and returns
`units: []` and `papers: []`. The single stable
snapshot includes its catalog revision. Public mode filters drafts even for an
admin caller; administrative snapshots must never enter persistent public caches.
Old clients can ignore these fields; new selectors must check the capability flag.
The correction refuses to run if unit/paper rows already exist, because assigning
module-owned rows to one of several placements would be ambiguous. The user reported
Create draft was not working and the repository is not CLI-linked, so no hosted
rows were migrated or assumed. If hosted rows exist, inspect them and prepare an
explicit mapping before applying the correction.

`curriculum_write(p_entity,p_action,p_id,p_patch,p_revision)` accepts `units` and
`papers` in addition to existing entities. The existing `MoraCurriculum.write()`
and `adminSnapshot()` transport methods need no change. Use a fresh admin snapshot
revision for each write; stale revisions fail with `CATALOG_CONFLICT`.

Create patches contain `placement_id`, `unit_key` or `paper_key`, and `label`, with
optional `sort_order` and `status: draft`. Update patches contain only changed
label/order/status fields. Archive uses action `archive` and an empty patch.
On an uncertain acknowledgement, fetch a fresh snapshot and reconcile by stable
ID before retrying. Do not interpret network failure as rollback.

The new private write dispatcher preserves the existing structural implementation
as a non-client-executable helper. All writes still check the protected admin flag
and lock/increment the same catalog revision. Explicit grants and RLS follow the
existing [Supabase security guidance](https://supabase.com/docs/guides/database/postgres/row-level-security).

## Local checks and manual acceptance

From the repository root:

```powershell
node --test tests/curriculum-content-metadata.test.cjs
```

Expected: six passing tests (parent test plus five named subtests), zero failures.
This creates a disposable in-memory PostgreSQL-compatible database; it does not
connect to Supabase, incur hosted costs or change your app data. Coverage includes
permissions/direct writes, draft filtering, invalid inputs, shared modules,
immutable keys, publication/archives, competing revisions, preserved history and
old-registry compatibility. PGlite serializes requests: this checks revision
conflicts, not multi-connection PostgreSQL lock scheduling.

The database unit itself did not add browser controls. The subsequent approved
[interface integration](curriculum-content-ui.md) adds Admin folders and Studio
selectors, with its own synthetic browser instructions.

Verification on 2026-09-20: 18 curriculum database/runtime/admin tests passed.
Repository-wide sync is blocked by the pre-existing Studio work: its script is
loaded by `index.html` but is absent from offline coverage; the new Studio and
scratch paths are also unmapped. The sync checker's fixture test consequently
fails (eight other checker tests pass). Those unrelated files were not changed
or marked verified by this database unit. No clean whole-repository claim or
commit was made at that point. The subsequent interface integration reconciles
active Studio offline coverage and maps its tests; the local scratch backup stays
excluded and uncommitted. See the interface handoff for the current checks.

## Rollout and remaining work

1. Verify the existing migration ledger and take the normal database backup.
2. After separate authorization, apply only the pending reviewed migration
   `20260920164000_curriculum_units_and_papers.sql` followed by
   `20260920171209_curriculum_content_placement_ownership.sql` and then
   `20260921040209_department_owned_modules.sql` in migration order.
   It requires the existing dynamic curriculum and shared-identity migrations.
   Do not blindly replay historical SQL. It is transactional and not a rerun script.
3. Verify actual PostgREST guest/student/admin reads and denial of direct writes;
   run Supabase advisors. Hosted checks and advisors were not run locally.
4. In an isolated database, create a draft unit and paper, publish each under a
   published module, and check guest visibility. Archive the parent: public reads
   must hide children, while admin reads retain them. A stale write must fail.
5. Follow with separately scoped Admin controls and Studio cascading selectors.
   Content requires a placement; unplaced modules cannot own units/papers. Keep
   unit selection separate from paper
   selection. Add publication-time reference checks/version metadata capture
   before relying on these records for uploads; existing upload formats are not
   changed here.

Prefer reverting dependent clients if rollout has issues. Do not drop these
tables after real metadata is created; preserve it for a reviewed forward repair.
