# Unit/paper administration and Studio selection

Local follow-on to the approved units/papers database foundation. This extends the
existing classic-script Curriculum Admin and the user's unfinished Studio Setup.
No new stage number, hosted migration, deployment or public content release.

## Changes

- Curriculum → semester → optional department/stream → module appearance now
  contains expandable Units and Past papers folders. Create entries,
  rename/reorder them, publish metadata or archive.
  Internal IDs are generated once and retained through uncertain save retries.
- Unit numbers and paper keys are required on creation and read-only after saving.
  Archived keys cannot be reused. Labels are limited to 120 characters.
- Studio Setup selects semester → optional department → optional stream → module
  → content type → unit/paper. Common/direct placements are explicit choices.
  Changing a parent clears child choices. Unplaced modules have no content folders.
- Shared appearances resolve to the same module identity but separate semester/
  location content folders, keys and prefixes.
  For newly authored content, the immutable unit/paper record ID is the prefix;
  existing question IDs are never rewritten. Renaming labels cannot change it.
  Additional chunks for the same entry still need unique question suffixes;
  existing validation must reject duplicate IDs before future publication.
- Paper context preserves the entire paper key (including batch/session text),
  and the prompt explains that a paper may span several units.
- Draft catalog and Setup selections live only in memory. The old Studio setup
  local-storage value is no longer read or written. Account changes clear views;
  late responses cannot replace another tab. Catalog failures require explicit
  Retry, and a missing migration explains which backend update is needed.
- Existing curriculum editing remains usable when content metadata is absent.
  The shared validation/selection script and Studio are covered by offline shell
  caching. This does not enable offline admin writes.
- Department folders also offer **New department module**. The module and its
  first placement are created atomically and constrained by shared department
  identity; see [the ownership contract](department-owned-modules.md).

The user's later Studio tabs are still placeholders. This unit does not implement
V2 validation/compilation, PDF cropping, uploads, publication, legacy metadata
backfill, or content delivery. Publishing a unit/paper only publishes metadata.

The pre-existing `scratch/app_content_studio_v1.js` is a local backup excluded
from sync inventory checks and Git staging. It is not loaded by the application;
it was neither inspected for real content nor modified. All active Studio files
are mapped to focused tests. The earlier offline coverage blocker is repaired.

## Manual check (synthetic data, no hosted writes)

Run from the repository root:

```powershell
$env:MORA_TEST_PORT='4187'
node tests/serve.cjs --curriculum-admin
```

If that server is already running, open the URL instead of starting it again.
Open `http://127.0.0.1:4187/curriculum-admin-test`.

1. Choose Curriculum → Synthetic common semester → Synthetic math → Units → New unit.
   Enter a label and unused unit number (e.g. 3). Create draft. Its number becomes
   read-only; editing the label preserves the same entry. Duplicate number 3
   must be refused even if the original entry is archived.
2. Under Past papers, create a draft with paper key `2025 Session B`. Publish
   metadata with confirmation; archive it only when finished checking it.
3. Choose Content Studio. Select Synthetic common semester → Synthetic math →
   Unit questions → your unit. The prompt must contain numeric unit key 3.
4. Select Synthetic departmental semester → Mechanical → Mechatronics →
   Synthetic math. Its units are separate from Semester 1 even though the shared
   module is the same.
5. Change Content type to Past paper. The previous unit selection clears. Select
   your paper: the prompt retains `2025 Session B` and allows several units.
6. Empty module placements show instructions to create entries in Curriculum.
   Unplaced modules appear only in Curriculum → All modules and cannot own content.
   Toggle offline: save and catalog refresh
   controls disable. Student/Guest switches remove admin access.
7. Check the same controls in a narrow/mobile window. Labels and inputs must fit.

This harness resets on reload and never writes real progress or contacts Supabase.
The actual app requires the separately authorized database migration before the
new selectors work. Existing live content is not backfilled automatically.

## Automated verification

```powershell
node --test tests/curriculum-content-ui.test.cjs tests/curriculum-content-metadata.test.cjs tests/curriculum-admin.test.cjs tests/curriculum.test.cjs tests/offline.test.cjs
python -B tools/check_sync.py --reviewed --inventory --output .local-reports/sync-status.json
```

Run `tests/curriculum-admin.browser.js` and
`tests/curriculum-content-ui.browser.js` in a fresh harness page per suite.
The browser suites check actual controls, stale responses, uncertain writes,
permissions, visibility and viewport bounds. Database tests exercise real SQL;
the synthetic browser backend is not proof of hosted permission configuration.

Initial verification passed all 22 mapped compatibility suites. After adding
placement ownership and department module creation, the existing Admin browser
suite passes 53 assertions and the content UI suite passes 34 at both
desktop and 390px mobile width. Syntax and whitespace checks passed. The new suite
also covers lost create acknowledgement followed by a concurrent rename, ensuring
review/retry submits editable fields without resending an immutable content key.

Commit sequencing deviation: the previous database commit was blocked by the
unfinished Studio integration. Checks were made green during this follow-on;
database SQL/tests are committed separately before the UI/supporting files.
