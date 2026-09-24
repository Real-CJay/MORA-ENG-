# Stage 12.3.a — Content and asset contract

**2026-09-24 scoped implementation amendment:** see
[Studio repair](content-studio-repair.md). Uploaded candidates now identify an
explicit placement, bucket and unit/paper entry; published heads use that scope
rather than replacing a shared module's entire content. Module/question IDs and
the flat-live-MCQ public gate remain unchanged. Strict block V2 validation permits
private preview only. Historical unscoped versions are retained, not remapped.

Status: contract approved by the user, 2026-09-16. No upload endpoint,
database migration, Worker deployment or live loader is implemented here.
Storage/provider direction, 2 MiB limits and compatible-MCQ publication are
approved. The user delegated the protective question-ID policy and authorized
implementation. Existing application and authoring contracts remain active until
their explicitly scoped adapters are implemented.

## Scope and boundaries

### 12.3.b execution decision — 2026-09-16

The original Worker-only implementation was paused. Workers Free documents
10 ms CPU per request. A local synthetic 4,000 × 4,000 RGB PNG (56,255 bytes,
within the approved limits), decoded 100 times with Pillow 12.3.0, averaged
12.19 ms process CPU and 12.26 ms wall time per decode. The first five-run check
had coarse Windows process-clock resolution; the batch measurement reduces that
quantization. Fixture creation was excluded. No real images/files were read or
written and no dependencies were installed.

This native local benchmark is a warning, not proof of Workers/Wasm performance.
No compatible pinned Worker decoder has been certified against the 10 ms budget;
the contract's full-decode gate remains unsatisfied. Do not weaken validation,
claim image safety from headers, or silently upgrade Workers.

Approved subsequent direction: Supabase Edge Functions handle authenticated
upload reservations and validation; browsers upload directly to private R2 using
short-lived, exact-size, create-only signed tickets. Workers Free is for later
published-free delivery, not image decoding. No Vercel upload backend or second
project. Full image decoding still requires a pinned Edge-compatible decoder and
measured runtime acceptance in 12.3.c; byte hashes alone do not establish safety.
The local private transport implementation is documented in
[12.3.b handoff](stage-12-3-uploads.md). No hosted resources were changed.
Sources: [Workers limits](https://developers.cloudflare.com/workers/platform/limits/),
[Vercel function limits](https://vercel.com/docs/functions/limitations).

- R2 Standard stores new image bytes and immutable JSON question packs. Existing
  backend stores references, versions, operation receipts and publication state,
  not full question/image payloads. Existing bundled banks remain untouched.
- A focused Worker in this repository uses a private R2 binding. `workers.dev`
  is for early testing; Workers Free and its request limits are explicit. No
  second frontend, paid upgrade, domain purchase or service activation here.
- Stage 12.3 uploads, previews and publishes content metadata. Stage 12.4 adds
  student loading, dynamic units/papers, image resolution and offline downloads.
  Publication alone must not mark unsupported content as playable in old clients.
- Academic correctness is the administrator's responsibility. Synthetic fixtures
  remain outside production content and saves; no real content inspection.

## Version 1 envelope

These names define a new delivery envelope, not a replacement for schema v2.
Reject unknown envelope versions/fields, duplicate JSON keys and invalid types.
Only UTF-8 JSON and separate image files; no JS, ZIP, PDF, executable HTML or
arbitrary URL imports. Never execute uploaded code or fetch user-supplied URLs.

| Field | Meaning |
| --- | --- |
| `contentVersion` | Integer 1, independent of authoring `schemaVersion: 2` |
| `moduleKey` | Existing immutable curriculum module identity |
| `versionId` | Server-generated UUID; frozen once validation begins |
| `units` | Unique positive integer IDs and labels, preserving runtime numeric unit identity |
| `papers` | Unique nonempty `year` keys and labels, preserving current full-paper grouping |
| `packs` | References containing `packId`, source bucket, SHA-256, bytes and question count |
| `assets` | References containing immutable `assetId`, SHA-256, bytes, MIME type, width and height |
| `questionImages` | Question ID → primary image asset ID and plain-text alt text |

Server generates object keys; clients cannot choose keys, backend owner IDs,
publication flags or trusted hashes. Hashes cover exact stored bytes; validate
before writing immutable content, never mutate after hashing. SHA-256 is an
integrity check, not proof of authorization. Reject conflicting bytes for an
existing ID. Do not leak physical R2 keys or provider URLs into question identity.
Upload receipts and draft records may change; validated content bytes may not.

Each pack retains `schemaVersion: 2`, `subject: moduleKey`, `bucket`, `questions`
and optional existing authoring metadata. Source buckets are exactly `pastUnit`,
`pastPaper`, `targetNormal`, `targetHard`; `allTarget` is derived, never uploaded.
Multiple bounded packs may contribute to a source bucket. Each uploaded question
occurs once in a version; reject duplicates rather than choosing one silently.

Published version 1 requires the existing flat live fields: nonempty `text`, at
least two string `opts`, integer zero-based `ans`, valid `id` and numeric `unit`.
The unit must exist in the manifest; full-paper `year` must resolve in `papers`.
Validate `subject`, bucket/hard consistency and all final destination overrides.
Never infer an answer index from option text or flatten block-only content.
Optional legacy presentation fields must satisfy the existing safe-markup gate;
preserve legitimate LaTeX. Do not introduce additional renderer surfaces.

Block/schema-only types remain preview-only even if schema validation succeeds.
Version 1 remote publication initially supports flat MCQs and their primary
image mapping only. Reject nested/block image references or presentation that
cannot be faithfully delivered; keep the original available for private preview.
Existing bundled hybrid/renderer behavior is unchanged. No automatic conversion.
For new uploaded images use `questionImages`, not remote URLs in `img`; reject
ambiguous dual references. Stage 12.4 explicitly adapts approved references into
the current image interface. Bundled `IMAGES/...` handling remains separate.

## Initial limits

All limits are checked server-side, on streamed bytes as well as declarations.
MiB means 1,048,576 bytes. Oversize requests stop before full buffering.

| Resource | Limit |
| --- | --- |
| Manifest/control JSON | 256 KiB |
| One question pack | 2 MiB; 500 questions |
| One module version | 20 packs; 5,000 questions; 100 MiB including assets |
| One image | 2 MiB; 4,096 pixels on either side; 16 million decoded pixels |
| Images per version | 200 |
| Unit/paper label | 120 characters |
| One question, including presentation | 64 KiB encoded JSON |
| New uploads | PNG, JPEG, non-animated WebP only |

Verify extension, MIME, signature and actual decodability/dimensions; reject
SVG, animated/polyglot/invalid files. Decoder dependencies must be pinned and
tested within the chosen Supabase Edge CPU/memory limits before hosted activation.
The approved follow-up moved image validation off Workers Free; the Worker is
reserved for later delivery. Local decode timings are not hosted CPU evidence.
If decoding/validation cannot fit, stop and propose alternatives; never silently
skip validation or upgrade the plan. Existing bundled synthetic SVG is unaffected.
Limits apply to new uploads, not retroactive rewriting of bundled data.

## Identity and history

Module keys and existing question IDs never change during migration. Reserve
new question IDs globally and transactionally against uploaded and bundled IDs.
Build a content-safe bundled-ID inventory; never parse real prose into AI output.
Existing IDs may recur in later versions of the same module, not another module.
Existing ambiguous/colliding IDs block affected uploads for review; do not repair
history automatically. Shared curriculum appearances reference one version.

For an already published question, changes to its prompt, options/order, correct
answer or figure require a new ID: old results cannot reliably interpret a
different question. Explanation-only corrections may retain the ID. Removed IDs
stay reserved and historical versions remain available for authorized recovery.
No deletion, remapping or recalculation of historical progress in this stage.

## Operations and failure semantics

1. **Begin draft:** authenticated admin chooses module; server checks access and
   reserves stable operation/version IDs and aggregate byte budget atomically.
2. **Upload:** bounded, admin-verified requests to reserved private slots. Same
   operation + same hash returns its receipt; same operation + different payload
   is a conflict. Duplicate/concurrent requests cannot overwrite accepted bytes.
3. **Validate:** freeze candidate; re-read/hash all objects and check schema,
   live compatibility, unit/paper references, assets and global ID ownership.
   Store structured content-safe diagnostics and the validated manifest hash.
4. **Preview/review:** display the exact validated bytes with unsaved answers.
   Unsupported content is clearly preview-only and cannot be published. Editing
   creates a new candidate and invalidates prior validation/review approval.
5. **Publish:** explicit confirmation, current admin authorization, operation ID
   and expected module content revision. Recheck validation and object presence;
   transactionally claim question IDs, record receipt and switch active pointer.
   Repeated receipt cannot repeat effects. Curriculum status is not auto-published.
6. **Recover:** after timeout/lost acknowledgement, fetch operation status before
   retrying. Do not interpret network failure as rollback. Revision conflicts
   retain entered work and require reload/review, never automatic overwrite.

R2 and Postgres do not share a transaction. Immutable private objects must exist
before the atomic database pointer change. Failed steps leave private orphans,
not partially published content. No object-delete capability in ordinary upload
flows; cleanup/retention needs separate explicit approval. Show retained bytes
and failed uploads so costs are visible; stop uploads at the configured budget
instead of deleting recovery versions automatically. A rollback selects a prior
validated version through the same revision-checked publication process.

## Permissions, delivery and cost controls

- Revalidate identity and the protected `user_profiles.is_admin` flag on each
  sensitive operation. Do not trust browser role claims or user-editable metadata.
  Preserve existing authorization, explicit grants and RLS. New tables/functions
  need separately reviewed additive migration and isolated role tests.
- Secrets stay server-side. Draft preview requires fresh admin authorization and
  `Cache-Control: no-store`; no tokens in URLs, public logs or public caches.
  Reject guest/student/admin-revoked calls and stale account UI responses.
- The Worker serves public objects only through a validated published-free
  manifest membership check. No arbitrary key proxy, bucket listing or public
  `r2.dev` access. Missing authorization/publication data fails closed.
- Initially check public eligibility before any cache hit. Published free bytes
  can be cached by immutable version/hash; keep publication checks separate from
  byte caching. Private responses/errors are never stored in public caches.
  Restrict CORS to configured app/local origins, but never use Origin as auth.
- Archiving stops new server-authorized access, not copies already downloaded.
  Previously public content cannot become confidential; premium delivery remains
  separate and is never enabled by changing a free manifest flag.
- Bound control-call timeouts and retries; no automatic retry loops. Enforce
  shared admin request/byte reservations, not instance-local counters. Initial
  application upload budget: 1 GiB retained and 100 MiB newly accepted per day,
  configurable server-side after explicit review. Count orphans and reservations.
  These reduce risk, not a hard R2 billing cap; other account usage still counts.
- Measure Worker requests/CPU, backend eligibility-read load, R2 operations and
  retained versions with synthetic load tests before activation. No hidden paid
  queue, image service, Worker upgrade or second hosted backend project.

## Required implementation acceptance

| Area | Synthetic checks before accepting 12.3.b–d |
| --- | --- |
| Contract | Boundary sizes, unsupported versions/fields, malformed JSON, duplicate keys/IDs, wrong module/unit/paper, derived bucket rejected |
| Answers/images | Correct canonical MCQ, preview-only blocked, missing/changed image, fake MIME, dimension bomb, SVG/path/URL injection |
| Access | Guest/student denial, revoked admin, forged owner, no draft bytes/metadata via public endpoint/cache or guessed ID |
| Reliability | Parallel upload/publish, same receipt/different payload, interruption at every boundary, lost response, quota reservations and orphan accounting |
| History | Shared placements keep one bank; changed scored content requires new ID; existing totals and bundled banks untouched |
| UI | Exact candidate preview, no saved answers, explicit publish/cancel, conflict review, offline refusal, account/tab changes, phone and keyboard |
| Delivery | Published free membership only, draft/error no-store, eligibility failure closed, missing object failure; 12.4 owns student/offline acceptance |

Future tests belong in focused content-contract/Worker/isolated database suites;
map them in `tools/compatibility.json` when implemented. Existing live-import
tests are baseline evidence only, not proof these new operations work.
Update importer prompts only when their supported contract actually changes.

## Review and rollout

Manual check for this specification: review limits, flat-MCQ-only publication
and new-ID-on-scored-change rules above. No server command or new app screen is
needed; the current UI should be unchanged. Contract approval is now recorded.
Then implement local synthetic tests, reviewed additive server support and admin
UI in bounded units. Apply database changes before dependent clients only with
separate live authorization. Stage 12.4 remains separate; no deployment here.

Supabase skill guidance informed grants, admin checks and draft isolation.
Current changelog/security guidance was checked on 2026-09-16; no backend
implementation or live query was needed for this documentation-only unit.
Sources: [API security](https://supabase.com/docs/guides/api/securing-your-api),
[changelog](https://supabase.com/changelog), and the provider links in the roadmap.
