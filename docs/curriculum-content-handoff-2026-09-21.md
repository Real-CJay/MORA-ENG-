# Curriculum and Content Studio handoff

Date: 2026-09-21

Current branch: `main`

Current implementation commit: `28f66a3`

This document records the completed local work, the safest next steps, and the remaining deviations and escalations. It does not authorize a production database migration, push, or deployment.

## What was completed

### Database and curriculum model

- Added database metadata for units and past papers while leaving question packs in R2.
- Corrected content ownership so a unit or past paper belongs to a specific **module placement**, not merely to a shared module. This allows the same shared module to have different content in different semesters.
- Added optional department ownership to modules. Most modules can now be created for one department, while genuinely shared modules such as Mathematics can remain shared.
- Added transactional creation of a department-owned module and its first placement, with revision conflict protection.
- Preserved existing module keys, question IDs, progress data, and bundled question sources.

Relevant migrations, in execution order:

1. `20260920164000_curriculum_units_and_papers.sql`
2. `20260920171209_curriculum_content_placement_ownership.sql`
3. `20260921040209_department_owned_modules.sql`

### Curriculum Admin

- Units and past papers now appear under the exact module appearance inside the semester/department/stream tree.
- Admins can create draft units and past papers, edit them, order them, publish them, and archive them.
- Admins can create a module directly inside a department or stream. The module and its placement are created together.
- The **All modules** list identifies shared modules and department-owned modules.
- Placement selection prevents a department-owned module from being placed in an unrelated department, while shared modules remain reusable.
- Forms retain stable IDs across retries and handle revision conflicts and uncertain network outcomes without assuming a failed write was rolled back.

### Content Studio foundation

- Setup uses cascading curriculum choices: semester → department → stream when applicable → module placement → unit or past paper.
- Content IDs are derived from stable database metadata rather than manually typed module keys.
- A past paper may contain questions from multiple units, while the selected placement still determines its semester and module context.
- The remaining Studio workflow is intentionally unfinished and remains split into later tabs/stages.

### Validation already completed locally

- Focused Node regression tests passed, including curriculum metadata, Admin, Studio setup, runtime, offline integration, and synchronization checks.
- Synthetic Admin browser checks passed on desktop and mobile layouts.
- Studio cascading-selection browser checks passed on desktop and mobile layouts.
- The compatibility checker passed before commit `28f66a3`.
- Real question prose, figures, and historical exports were not inspected.

## Current local manual check

Start the synthetic server:

```powershell
$env:MORA_TEST_PORT='4187'
node tests/serve.cjs --curriculum-admin
```

Open `http://127.0.0.1:4187/curriculum-admin-test` and check:

1. Open **Curriculum** and expand the synthetic departmental semester.
2. Under a department, choose **New module here** and create a draft module.
3. Confirm it appears in that department and in **All modules** as department-owned.
4. Confirm another department cannot place that module, but can place a shared module.
5. Expand a module placement and create a draft unit and past paper.
6. Confirm content created under one semester does not appear under another placement of the same shared module.
7. Open **Content Studio** and confirm the cascading choices lead to the correct semester-specific unit or paper.

Expected result: all changes work only in the synthetic local fixture. This is not proof that the latest production database migrations have been applied.

## What to do next

### 1. Perform the hosted database preflight

This is the immediate next step. Before applying SQL:

- Link or otherwise identify the correct Supabase project and inspect its migration ledger.
- Take a database backup.
- Check whether the unit/paper tables already exist and whether they contain rows.
- If content rows already exist, stop and map every row to an exact placement. The correction migration deliberately raises `CONTENT_METADATA_NOT_EMPTY_REVIEW_REQUIRED` rather than guessing.
- If the tables are absent or empty, test and apply the three migrations above in order.
- Verify guest, student, and administrator permissions; snapshot version 2; revision conflicts; and database advisor results.

No additional hosted Supabase project or paid service is required for this preflight.

### 2. Run live Admin and Studio acceptance

After the migration succeeds:

- Create a private draft department module, placement, unit, and paper.
- Confirm public/student snapshots cannot see drafts.
- Publish through the valid parent chain and confirm visibility.
- Archive a placement and confirm history remains intact.
- Confirm shared modules keep one module identity while their units/papers remain placement-specific.

### 3. Map existing bundled content safely

- Produce a content-safe inventory of existing unit numbers and past-paper keys without loading question text or figures into AI context.
- Map each existing content group to its exact curriculum placement.
- Do not change existing question IDs, progress keys, or answers.
- Do not invent a mapping where the old data is ambiguous.

### 4. Continue the Content Studio one unit at a time

Recommended order:

1. Master Schema V2 prompt and editable prompt settings.
2. V2 chunk validation, correction prompts, and deterministic merging.
3. Guided local PDF cropping and image-reference wiring.
4. Interactive preview using the live-compatible renderer rules.
5. Private upload to R2, visible only to the administrator for testing.
6. A separate, explicit publish action that makes verified content public.

Before upload, the publisher must confirm that the selected placement and unit/paper still exist and must store their immutable IDs. Draft upload and public publication must remain separate actions.

### 5. Push and deploy only when explicitly requested

The listed commits are local on `main`. Pushing Git, deploying the frontend, and running production SQL remain separate operations.

## Relevant commits

- `4980d6a` — Add module-owned units and papers database metadata.
- `0b91ea3` — Add unit and paper Admin controls and Studio catalog selection.
- `02e3350` — Scope curriculum content to module placements.
- `28f66a3` — Add department-owned curriculum modules.

## Deviations

- The initial metadata design attached units and papers to the shared module. The requirement was clarified: content differs by semester. A follow-up migration corrected ownership to the exact module placement.
- The initial migration remains in Git history because it was already committed; the corrective migration follows it in sequence. Neither should be rewritten after deployment begins.
- Curriculum content metadata advanced to snapshot version 2 to make the ownership change explicit.
- The unfinished Content Studio and offline integration were completed before the database work was committed, rather than committing a knowingly unsynchronized state.
- The untracked `scratch/` backup was not inspected, edited, or committed.

## Escalations

- The repository is not currently linked through the Supabase CLI, so the live migration ledger and live schema are not verified from this workspace.
- The three latest curriculum-content migrations are not confirmed as applied to the live database.
- If live unit/paper rows already exist, placement ownership requires a reviewed mapping; the migration correctly refuses to guess.
- Existing bundled quiz content has not yet been backfilled into the new unit/paper metadata.
- Content Studio tabs after Setup remain incomplete.
- Production row-level-security behavior, database advisors, frontend deployment, and device acceptance remain unverified.
- No push, deployment, production SQL execution, or paid-service activation is included in the completed work.
