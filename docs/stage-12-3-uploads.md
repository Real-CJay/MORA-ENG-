# Stage 12.3.b — private upload transport

Local implementation only, 2026-09-16. No live SQL, R2 activation, Edge deployment,
Worker deployment, frontend upload screen or public delivery is included.
This is a backend checkpoint, not completion of Stage 12.3.

## Implemented boundary

Supabase Auth verifies the bearer token. A service-only RPC checks the current
protected admin flag and draft ownership on every operation. Private RLS tables
hold metadata only. Anonymous/authenticated roles cannot invoke the RPC or read
those tables. No progress, question banks or curriculum records are modified.

POST JSON `{ "action": "begin|reserve|status|complete", "payload": {...} }`:

- `begin`: `operationId` (UUID), `moduleKey`. Returns stable `draftId`.
- `reserve`: `operationId`, `draftId`, `kind` (`pack`/`image`), safe `filename`,
  `mime`, `bytes`, lowercase `sha256`. Returns stable `uploadId`, a 60-second PUT
  URL and required headers. Browser sends the exact Blob, not multipart/form-data.
  Its automatic Content-Length must match the signed length; never set that
  forbidden browser header manually. Signed `If-None-Match: *` prevents replacement.
- `complete`: `uploadId`. Server reads private R2 bytes (bounded/time-limited),
  checks MIME, length and SHA-256 and records `stored_unvalidated`.
- `status`: `draftId`. Returns owned reservation/receipt metadata after a lost
  response. Retry the original operation ID and payload, not a newly generated ID.

Tickets are bearer capabilities: keep URLs in memory, never log/cache them.
Revocation stops new operations immediately; an already issued ticket lasts up
to 60 seconds and can only write its reserved private slot. Completion rechecks
admin status after the read. A 412 upload response requires status/completion,
not overwriting an existing object. A wrong-hash slot remains reserved/private;
corrected bytes require a new reservation. No automatic deletion or quota refund.

Limits: 2 MiB per file, 20 packs/200 images/100 MiB per draft; globally 1 GiB
reserved retained bytes and 100 MiB new reservations per UTC day. Failed and
orphaned reservations still count. Shared limit: 60 successful metadata operations
per minute, not per instance. Metadata safety ceiling: 1,000 drafts (explicit
review needed before increasing). These are application limits, not billing caps.
All quotas are locked/updated in short transactions; no R2 I/O inside SQL locks.

**Not validated yet:** MCQ schema, figures, dimensions, image decoding, module
units/papers, question identity and publication eligibility. A MIME/hash match
is NOT safety approval. Only 12.3.c–d may introduce validated/published states.
Stored packs cannot become playable merely by creating curriculum metadata.

## Local checks (no account, spending or second project)

From the repository folder:

```powershell
npm.cmd ci --prefix tests
node --test tests/content-upload.test.cjs
npm.cmd exec --yes --package=deno@2.9.6 -- deno check --config supabase/functions/content-upload/deno.json supabase/functions/content-upload/index.js
npm.cmd exec --offline --package=deno@2.9.6 -- deno test --config supabase/functions/content-upload/deno.json supabase/functions/content-upload/runtime_test.js
python -B tools/check_sync.py --base 48d72e0 --reviewed --inventory --output .local-reports/sync-status.json
```

Expected: all upload tests pass. They exercise real isolated PostgreSQL logic
(PGlite), handler requests and the actual pinned signer, using synthetic bytes
and a mocked R2 transport. Deno checks the Edge entrypoint/import graph.
There is no new browser screen to test at this backend checkpoint. Existing
Admin → Curriculum and quizzes should appear unchanged. No local server is
needed for these checks. The full Docker Supabase stack/advisors were not run;
Docker is unavailable. PGlite is not evidence of hosted gateway behavior.

## Database-first activation checklist — separate authorization required

1. Review/apply only `20260916122337_content_upload_reservations.sql` after Stage
   11/12.2 curriculum prerequisites. Keep `mora_private` outside exposed schemas.
   Verify grants/RLS and hosted advisors; do not replay historical SQL.
2. Use a private R2 Standard bucket, public access disabled. Restrict S3
   credentials to this bucket; keep all keys out of frontend/files/logs.
3. Configure Edge secrets `R2_ACCOUNT_ID`, `R2_PRIVATE_BUCKET`, `R2_ACCESS_KEY_ID`,
   `R2_SECRET_ACCESS_KEY`, `UPLOAD_ALLOWED_ORIGINS` (comma-separated exact origins).
   Standard Supabase URL/anon/service-role environment variables are also used.
   Commit the pinned Deno lockfile; configure the custom JS entrypoint.
4. R2 CORS: exact approved app/local origins, PUT method, Content-Type and
   If-None-Match allowed headers. No wildcard public bucket policy. Origin is
   not authentication. No browser GET/list permissions are needed in this unit.
5. Before enabling admin uploads, use synthetic data to verify real-browser
   Content-Length signing and R2 conditional PUT, expired/altered tickets,
   blocked replacement, interrupted upload, Edge JWT validation, revocation,
   timeouts and quota accounting. These live integration checks are **pending**.
6. Do not enable public delivery. Add full validation/preview/publication first;
   benchmark a pinned Edge-compatible decoder against actual Edge limits before
   claiming image support. R2 transfer being free does not eliminate Supabase
   invocations/egress or R2 operation/storage usage.
