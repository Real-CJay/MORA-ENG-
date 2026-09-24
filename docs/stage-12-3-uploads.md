# Stage 12.3.b–c — private upload, validation and preview

**Historical handoff.** Current Studio behavior, scoped destination protocol,
deployed-state correction and manual instructions are in
[Content Studio integration repair](content-studio-repair.md). The old bulk
export/upload steps below are not the current Studio workflow.

Local repair, 2026-09-20. No production SQL, R2 activation, deployment, publication
or student delivery performed. 12.3.d publication and 12.4 loading remain separate.
CS prompt/merge/crop behavior, source banks and progress are unchanged.

## Package and protocol

Manager → subject → **Export for Admin Upload** reads all four existing arrays,
parses question objects and creates a NEW folder after confirmation. Existing
folders are never overwritten. Missing images or incompatible fields refuse export.

- `manifest.json`: Version 1 contract, authoring `versionId: null`.
- `<packId>.json`: `schemaVersion`, `subject`, `bucket`, `questions` only.
  Question fields: `id`, `text`, `opts`, `ans`, `unit`; optional `year`, `hard`,
  `exp`, `context`, `subject`, `type`. Block/unknown fields are not converted.
- `<assetId>.png|jpg|webp`: copied local images, referenced by hash-based identity
  in manifest `assets` and `questionImages`. No arbitrary URL fetching.

Admin → **Upload Content** selects manifest and all companions separately. The
current lexical auth session supplies the token. The server's draft UUID replaces
the template's null `versionId` BEFORE hashing/uploading; companions remain exact.
Duplicate JSON keys (including escaped duplicates) fail rather than being lost.

Authenticated POST actions:

- `begin` (`operationId`, `moduleKey`) → stable draft ID.
- `reserve` (`operationId`, `draftId`, `kind`, `filename`, `mime`, `bytes`, `sha256`)
  → immutable receipt/60-second PUT ticket. Kind: manifest/pack/image. Signed
  size, MIME, `If-None-Match: *`; browser sets Content-Length, not application JS.
- `complete` (`uploadId`) → server checks bounded bytes/MIME/hash, then records
  `stored_unvalidated`. This is NOT content approval.
- `status` (`draftId`) → owned receipt metadata for reconciliation.
- `validate` (`draftId`) → atomic database freeze/token; reread/hash every file,
  check manifest, live MCQs, units/papers, assets and global IDs, then atomically
  record diagnostics/manifest hash/ID claims. Late reservations cannot mutate it.
- `preview` (`uploadId`) → exact verified server bytes from a validated owned
  draft. Access rechecked after reading; no-store/nosniff; no public storage URL.

Only service-role RPCs can mutate private metadata; each checks protected admin
status/ownership/module availability. Anonymous/authenticated roles cannot call
them or read identity claims. No curriculum or progress records are changed.

Preview uses server bytes, not local files. Radio/check controls save nothing.
LaTeX is supported; HTML is shown as text without expanding renderer usage.
Packs/questions are paged and images load on demand; image retries are explicit.
Changing scored prompt/options/order/answer/context/figure requires a new question
ID. Explanation-only edits may retain the ID. The bundled-ID inventory has IDs,
module keys and scored hashes only; missing/ambiguous existing identity fails closed.

## Limits and recovery

256 KiB manifest; 2 MiB pack/image; 500 questions/pack; 20 packs, 5,000 questions,
200 images and 100 MiB/version including manifest. Images: max 4,096 pixels/side,
16 MP. Full container/CRC/segment bounds and dimensions checked BEFORE decoding;
actual decoding and hashes remain mandatory. Animation/appended payloads fail.
The conservative image gate also refuses EXIF/ICC/text metadata containers;
manually re-export clean static images rather than silently stripping metadata.

Shared limits: 1 GiB retained, 100 MiB new/day, 60 metadata operations/minute,
1,000 drafts. Orphans/reservations count; no automatic deletion/refund/paid upgrade.
Rate-limited? Wait a minute and Retry; status skips completed files so large
uploads progress rather than repeatedly spending quota on old reservations.

Account-scoped operation IDs ONLY are saved in sessionStorage for same-tab reload
recovery. Tokens, URLs, files and preview content stay in memory. After interruption,
reselect the identical original export. Lost PUT responses reconcile 412 through
completion/hash checks. Cancel blocks overlapping retries until the request settles.
Account/tab changes clear private in-memory UI and ignore late responses. New draft
removes the local recovery link, NOT stored objects. Invalid/frozen content needs a
new candidate to change bytes. There is no pretend abandon API or retry loop.

## Local automated checks

Dependencies: `npm.cmd ci --prefix tests`; Python requirements in
`tools/requirements.txt`. Deno 2.9.6 must be cached for offline npm invocation.
Pinned decoder/WASM imports require network/read permission:

```powershell
node --test tests/content-upload.test.cjs tests/content-validation.test.cjs tests/content-upload-ui.test.cjs
python -B -m unittest discover -s tools/tests -p test_content_upload_package.py
python -B tools/content_upload_package.py --inventory --check
npm.cmd exec --offline --package=deno@2.9.6 -- deno check --config supabase/functions/content-upload/deno.json supabase/functions/content-upload/index.js
npm.cmd exec --offline --package=deno@2.9.6 -- deno test --allow-net --allow-read --config supabase/functions/content-upload/deno.json supabase/functions/content-upload/runtime_test.js
python -B tools/check_sync.py --base 9ec4825 --reviewed --inventory --output .local-reports/sync-status.json
```

Node tests use actual isolated PostgreSQL (PGlite), handler and synthetic memory
storage. Deno tests decode PNG/JPEG/WebP and a 16 MP synthetic PNG; refuse malformed,
oversized, appended and animated inputs. Local wall timings are NOT hosted CPU
proof. `--reviewed` requires actual review and never replaces browser acceptance.

## Manual browser checks

```powershell
$env:MORA_TEST_PORT='4193'
node tests/serve.cjs --content-upload
```

Open `http://127.0.0.1:4193/content-upload-test` (not the real app root).

1. **Select synthetic files → Upload and validate → Load verified preview**.
   Choose `2` → **Check answer**: “Correct. Nothing saved.” `1` is incorrect.
2. Select files, **Lose next completion response**, upload. Stable error appears;
   **Retry same draft** recovers without duplicates. Reload/reselect also recovers.
3. **Select invalid answer → Upload and validate**: `INVALID_LIVE_MCQ`; no preview
   or publication button for that draft.
4. Select files, **Delay next request**, upload, **Cancel request**: retry remains
   blocked until the old request settles, then safely resumes completed work.
5. **Student** clears admin UI; **Admin** reopens. Switching during a delayed
   request must not let its late response reopen the screen.
6. Browser offline: stable error, reconnect/retry explicitly. Check keyboard
   radio/buttons and narrow mobile layout. No real progress writes occur.

The harness uses only local synthetic data and memory storage. Restarting the
server discards its DB/files; stale recovery receipts safely begin fresh drafts.
It is not included in the production page. Browser checks passed locally for
upload/retry/preview/answer checking, invalid answers, role changes and mobile layout.

## Database-first activation — separate authorization required

1. After Stage 11/12.2, apply MISSING migrations in order:
   `20260916122337_content_upload_reservations.sql`,
   `20260919191600_content_validation.sql` (repaired SQL delimiters),
   `20260920075557_content_validation_repair.sql`. Do not replay applied scripts.
   The additive repair replaces the unsafe writer, adds freeze/hash/identity
   checks, and returns prior validated/invalid drafts to draft for fresh checks.
   Private files and diagnostics remain intact.
2. Keep private schema unexposed; verify grants/RLS/hosted advisors. Docker/full
   Supabase advisors were unavailable locally; PGlite does not verify the gateway.
3. Private R2 Standard, public access disabled, bucket-scoped credentials. Edge
   secrets: `R2_ACCOUNT_ID`, `R2_PRIVATE_BUCKET`, `R2_ACCESS_KEY_ID`,
   `R2_SECRET_ACCESS_KEY`, `UPLOAD_ALLOWED_ORIGINS`; standard Supabase URL/anon/
   service-role environment variables. `UPLOAD_ALLOWED_ORIGINS` must include each
   exact app origin used for browser uploads, including an explicitly approved
   localhost port for local-to-hosted testing; do not use a wildcard. Never expose
   secrets in clients.
4. R2 CORS: exact approved origins, PUT, Content-Type, If-None-Match. Deploy the
   pinned Edge backend/current inventory before the client. No public GET proxy.
5. Hosted synthetic gates still pending: CORS, signed length, conditional PUT,
   expired/tampered tickets, JWT/auth revocation, quotas, timeouts and complete
   maximum-candidate CPU/memory. Local tiny-image timing cannot pass this gate.
6. Publication/delivery stay disabled. R2 free transfer does not eliminate
   Supabase invocation/egress or R2 operation/storage usage.
