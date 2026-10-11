# Public delivery origin repair — 2026-10-11

## Cause and scope

Publication succeeded, but hosted content-delivery version 8 ignored the exact
`UPLOAD_LOCAL_ORIGIN` and `UPLOAD_PREVIEW_ORIGIN` settings already accepted by
content-upload. Requests from `http://localhost:4173` failed before SQL resolution
with `DELIVERY_ORIGIN_DENIED` (403), without an allow-origin header.

Delivery now includes those explicitly configured origins alongside existing
`UPLOAD_ALLOWED_ORIGINS` and `DELIVERY_ALLOWED_ORIGINS`. Optional preview origins
must be exact HTTPS origins (maximum four); the optional local origin must be an
exact HTTP localhost origin. Other ports/hosts are not implicitly allowed.
Responses vary by Origin so cached headers are not reused across origins.

## Hosted rollout

User authorized the repair and delivery deployment. Deployed content-delivery
version 9 to the existing project `zjjvtqcuaqyccxdklvbs`. Only its index.js and
core.mjs changed relative to hosted version 8; bundled storage/upload dependencies
were preserved exactly, rather than rolling out unrelated local dependency edits.
Retrieved deployed source and verified every file against the submitted bundle.
Rollback source is retained in ignored
`.local-reports/content-delivery-pre-origin-fix-20261011.json`.

No secrets, database rows/policies, question data, publication capability gates,
frontend deployment, or upload function were changed. Existing guest/free delivery
configuration (`verify_jwt: false`) remains unchanged; the restricted resolver
still checks published parents, free access, and version ownership.

## Verification

- Nine synthetic delivery tests passed, including exact origin handling,
  denied origins not reaching SQL, unpublished version denial, archived ancestors,
  premium exclusion, and historical version ownership.
- Hosted unauthenticated GETs from localhost:4173 returned 200 with the exact
  allow-origin header: pastPaper listed one entry; pastUnit listed zero.
- Hosted localhost preflight returned 200; unconfigured-origin preflight returned
  403. No real question text, images, or pack bodies were inspected.
- JavaScript syntax and diff checks passed. Compatibility check result is recorded
  by the generated inventory, not inferred from deployment success.

## Manual check

Reload `http://localhost:4173`, navigate Semester 1 → Common Modules → Computer
Science → past papers. The published 2024 entry should appear instead of
“Could not check published content.” If the page is already open, use its Retry
button. Open the paper and confirm loading and answering. No re-upload or
re-publication is needed. Browser quiz acceptance remains the user's check;
the hosted listing/origin failure is verified repaired.

Pending touch-cropping edits and existing scratch exports remain outside this
repair's commit. No push was performed.

Deviations: none.
Escalations: none for the origin repair.
