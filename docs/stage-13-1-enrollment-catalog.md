# Stage 13.1 — read-only enrollment catalog

Local implementation, 2026-10-15. The dedicated `/catalog` route presents
published departments first, then modules grouped under Semesters 2–8. Semester
and stream filters are optional. Common-semester modules appear separately.
Department and stream grouping uses published identity IDs; missing IDs are
reported instead of guessed from labels. Module cards use existing placement
routes and quiz entry behavior. No enrollment, progress, auth, database or
content mutation is part of this stage.

The public curriculum registry is the source. It validates a published-only
snapshot and retains its existing cache/offline behavior. The catalog does not
read real question text. Synthetic checks cover renamed identity rows, shared
module keys and placements, empty semester groups, old snapshots without
identity IDs, archived/draft exclusion by registry validation, direct routing,
and desktop/mobile layout. Enrollment mutation, enrolled-only dashboard and
progress preservation belong to Stages 13.2–13.4.

## Checks

Run `node --check quiz_app.js`, `node --check js/app_enrollment_catalog.js`,
`git diff --check`, `node --test tests/curriculum.test.cjs tests/runtime.test.cjs`,
`node tests/enrollment-catalog.browser.cjs <playwright module directory>`, and
`python -B tools/check_sync.py`. Record the exact results for this candidate;
the document alone is not test evidence.

## Manual acceptance

Local only: run `node tests/serve.cjs` from the repo root and open
`http://localhost:4173/catalog` in a desktop browser and at a narrow phone width.
Use `localhost` exactly: hosted content delivery accepts that configured origin,
while `127.0.0.1` is a different origin and its published-content requests fail.
Choose a published department. Expect one section per Semester 2–8, including
an explicit empty state where no module is published. Choose a semester and a
stream, then reset each to All. Expect only matching published modules in the
selected section and no duplicate cards for the same placement. Open a module;
expect its existing curriculum URL and existing quiz menu, then use **Browse
modules** to return to the catalog. Reload `/catalog`, use browser Back/Forward,
and retry offline after the public snapshot is cached. Verify a renamed
department remains one department, and that draft/archived entries are absent.
Do not create or edit real curriculum content merely for this check.

On 2026-10-16, a read-only local browser check loaded public catalog revision
43 from the server with no registry error and found no published Semester 2–8
entries. The department selection portion of manual acceptance is therefore
waiting for approved published curriculum data; the synthetic checks exercise
that behavior without changing live data.

This stage is committed locally only. The last documented production frontend
is assets v114 / shell v122; this candidate uses assets v119 / shell v127 and
has no hosted, physical-device or authenticated acceptance yet. Deployment,
backend changes and the remaining Stage 13 units require their own scope.
