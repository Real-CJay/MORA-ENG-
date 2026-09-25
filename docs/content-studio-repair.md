# Content Studio integration repair — 2026-09-24

## Status and ownership

Local repair of Stage 12.3.c–d, starting from `main` at `17f34db`.
On 2026-09-24 the existing production Supabase project received the scoped
migration and `content-upload` version 6 after a verified CLI database export.
No real-content inspection, progress changes, paid activation, frontend deploy
or Git push is included.

The read-only hosted review on 2026-09-23 found `content-upload` version 4 and
the curriculum units, placement ownership, department ownership, validation
and publication migrations already recorded. That deployed validator did not
contain the newer V2 branch. “The infrastructure does not exist” was therefore
incorrect. Hosted R2 operation and full acceptance remain unverified.

## Private V2 draft identity correction

A corrected private upload of the same paper returned HTTP 409
`UPLOAD_QUESTION_ID_CONFLICT` on 2026-09-24. An earlier validated but unpublished
V2 draft had registered 80 question IDs. This paper has no public revision.
The additive `20260924163708_private_v2_draft_identity` migration keeps identity format and
duplicate checks, but stops preview-only V2 validation from reserving global
scored IDs. Publishable legacy content retains its existing collision checks.
No question IDs, drafts, stored files or old reservations are deleted. The
existing frozen draft can be retried with its original receipt after the
migration; `begin` and `status` reuse its files. Future Stage 12.4 publication
must reconcile the 80 private-only registrations before enabling V2 release.
The upload UI now explains any remaining scored-ID conflict in plain language.
It was applied to the existing hosted project as migration `20260924163708`.
For this correction, 31 focused Node tests, JavaScript syntax and
`git diff --check` passed. The compatibility checker passed all 23 suites and still
requires manual review of 26 previously changed documentation/prompt paths.
Post-migration read-only checks found the affected draft still `validating`
with all three files stored, the previous 80 ID rows intact, and the scoped
public revision still 0. The service role alone retained validation RPC access.
An admin retry in the original browser session is still required to verify the
hosted end-to-end recovery; do not create a new draft for that check.
On 2026-09-25, a separate 80-question private draft was confirmed validated;
the original frozen draft is still `validating`. This confirms a later private
upload, not recovery of that original receipt.

To check manually: in the failed paper's **5. Private Testing** tab, click
**Retry same draft**. Expect **Validated**, then **Load verified preview**.
In **6. Public Release**, expect the V2 preview-only notice and no Publish
button. The install-banner console notice is unrelated to upload validation.

## What changed

- Studio and Edge use `js/content_schema.js` for the private V2 contract:
  strict JSON, typed blocks/answers, resolved stimuli, image references,
  duplicate IDs, and incompatible chunk/registry conflicts.
- Schema validation and public compatibility are separate. Complete V2 block
  packs can be uploaded and answered privately; the current public gate still
  accepts only the approved flat live MCQ format. No automatic flattening,
  new live renderer/scoring support, or “now playable” claim.
- Figure hashes and shared stimuli participate in scored identity. Explanation
  corrections alone do not change it. Existing historical IDs/progress stay intact.
- Studio packages bounded chunks, checks exact numeric units against the selected
  placement, preserves catalog labels and stores actual crop dimensions. It does
  not coerce strings or manufacture unit declarations to bypass validation.
- Studio Setup can create draft units and past papers for the selected placement
  and rename their display names through the existing revision-checked Curriculum
  operation. Unit numbers and paper keys remain fixed; no semester or module
  creation was added to Setup. A blank unit number takes the next number in that
  placement when saved. Uncertain saves refresh before retrying.
- Setup also accepts an existing complete Schema V2 JSON pack. It runs the same
  schema and destination checks as the chunk path, then opens Guided Cropping;
  it does not upload or publish. Invalid text remains available for correction.
- Chunk validation now sorts by the source's whole-paper position, never by the
  order chunks arrive. New prompts require `source.order` and preserve printed
  `source.qno`; older packs can derive order only from an unambiguous numeric
  `qno` or `_QNNN` ID. Conflicts, missing order and duplicate positions are
  correction errors. A selected chunk can be edited/revalidated in place after
  confirmation; source ranges appear beside each chunk. Cropping and packaging
  use that same ordered pack.
- Code panels display uncolored text, keep indentation, offer Copy and horizontal scrolling. Option
  markers and answer content share a row and long answers wrap inside it.
- Tab 5 delegates to the existing receipt-based uploader. It reuses operation IDs,
  reconciles stored slots, handles lost acknowledgements/conditional PUT, and
  scopes receipt metadata by backend, account and package fingerprint. No content
  or credentials are persisted in those receipts.
- Private preview reads verified server bytes, resolves only authenticated blob
  images, and uses the existing renderer inside this admin-only workspace.
  **Retry image** now detects V2 question/shared-stimulus image references and
  fetches fresh verified bytes, replacing and revoking the previous blob URL.
  Answers never call progress/save APIs. Tab 6 is a separate confirmed release.
  Source edits invalidate the old candidate; account changes cancel work and clear
  previews. Matching remains typed-pair/manual as applicable, not drag-and-drop.

## Destination/publication contract

The additive migration is
`supabase/migrations/20260924061313_studio_scope_validation.sql`.

- Scoped `begin` requires `moduleKey`, `placementId`, `entryId`, `bucket`, and
  stable `operationId`. Manifest fields include the same destination. The server
  checks the placement/module chain and registered unit/paper; missing or archived
  destinations fail closed.
- Public heads are keyed by **placement + bucket + unit/paper entry**. Uploading
  one unit must not replace another unit or another semester's content. Module
  and question identities stay shared; data is not duplicated by curriculum edits.
- `publishStatus` uses that destination and the service-only
  `content_scope_status` RPC. `publish` retains stable receipts, expected revision,
  immutable versions and rollback. A published parent chain is required.
- `publicationEligible` and `validationVersion: 2` are server diagnostics, never
  browser authority. Release rechecks stored content; SQL independently refuses
  preview-only/unscoped/old validation receipts. Guest/student grants remain denied.
- Legacy unscoped drafts/publication history are preserved, not guessed into a
  semester. New unscoped begins/publications are refused after this migration.
  Legacy Python bulk exports still work for local recovery/validation; their
  messages now warn they are not upload-ready. Destination-aware repackaging is
  required; this repair does not silently change their output or select a semester.

## Verification and manual checks

### Past-paper JSON correction

The generated master prompt now lists the numeric unit keys registered for the
selected semester and module appearance and marks `unit` required on every
question. If none exist, use **New unit** in Studio Setup before copying prompts.
The correction prompt names missing-unit question IDs,
lists the same allowed keys, and instructs the model to preserve question types,
answers and source content. It asks for human classification when the source does
not establish a unit. Studio rejects missing, string, or unregistered units in
Tab 3 before merging. Existing JSON is not rewritten automatically; review each
unit assignment against the paper.

The chunking example and import now use only supported V2 type/block/mode labels.
Per-chunk instructions repeat the exact destination, paper key and unit rule.
The older Python V2 prompt now explains Studio's numeric-unit requirement; its
CLI inputs, output files and legacy mode are unchanged. The older Python
validator still treats a missing unit as a warning, so its success alone does
not establish Studio upload compatibility.

Focused Node suites cover schema, actual Studio UI, scoped SQL, transport,
publication, old uploader regressions and validation. The scoped migration also
runs after the actual curriculum migration chain in an isolated PGlite database.
Pinned Deno checks/decode tests cover synthetic PNG/JPEG/WebP and a 16 MP PNG.
These are local checks, not hosted CPU/memory or R2 acceptance.

Recorded local results: **40 focused Node tests and 4 Deno runtime tests passed**;
syntax and diff checks passed. Desktop browser checks passed for lost-ack retry,
verified MCQ/exact-numeric answers, preview-only release refusal and Student
workspace clearing. The setup screen was also inspected at 390 px width.
Full PDF cropping/device acceptance and hosted maximum-candidate tests remain
manual gates; no real source figures were used during this repair.

From the repository root:

```powershell
$env:MORA_TEST_PORT='4195'
node tests/serve.cjs --content-upload
```

Open **http://127.0.0.1:4195/content-upload-test**, not the real app root.
If that server is already running, reuse its URL rather than starting a second
process on the same port. Otherwise change the port to an unused one.

1. **Load synthetic V2 → Upload Private Draft → Load verified preview**.
   Confirm the Python code appears in a bordered, plain-text panel and Copy
   works. The answer marker and text appear on one row. Choose **B / 2 → Check
   answer**: Correct. No answers are saved.
2. **Next question**: enter `-2` and `2`; it is correct. `2.001` must be wrong
   because the example uses exact numeric comparison (tolerance zero).
3. **Next question**: use the two pair selectors. Choosing Item 1 for the
   first left item disables Item 1 for the other; Item 1 then Item 2 scores
   Correct. **Next question**: enter a written response, reveal the model
   answer, and self-assess. Exam preview hides feedback until submission and
   excludes this manual question from its automatic score. Nothing is saved.
4. **6. Public Release**: this V2 example is clearly preview-only and has no
   Publish button. This is intentional, not a failed deployment.
5. Reload the fixture, choose **Lose next completion response** before uploading,
   then **Retry same draft**. Validation resumes without another draft/file copy.
6. **Select invalid answer**: validation fails before an upload can begin.
7. **Student** clears the workspace. **Admin** reopens it. Repeat during a delayed
   upload; late responses must not reopen private content.
8. Change the semester/destination after merging: confirmation is required and
   the old merged candidate/crops/preview are cleared. Check narrow mobile width
   and keyboard navigation; the tab ribbon scrolls horizontally.
9. In **1. Setup**, choose **Semester 1 → Synthetic math**. Use **New unit**
   or **New past paper**, enter a display name (and a paper key for a paper), then
   **Save draft**. The new item should appear selected. **Rename selected**
   changes its display name, not its fixed number/key. Leave a unit number blank:
   the first synthetic math unit created this way should get number 3, the next
   number 4. These are synthetic,
   private draft catalog writes, not writes to the hosted curriculum.
10. Choose **Semester 1 → Empty module**, create a past paper, then a unit. Its
   master prompt remains blocked until the unit exists; afterward select the
   paper and confirm the allowed unit appears in the prompt. A lost response
   or revision conflict must retain the entered values for explicit review.
10. In **1. Setup**, select a destination and paste a complete V2 pack into
    **Already have a complete V2 JSON?**. **Validate full JSON & open cropping**
    should open Tab 4 without visiting prompt or chunk tabs. A wrong subject,
    bucket, unit or paper year must show errors and remain on Setup.
11. In **3. Validate & Merge**, paste numbered synthetic chunks in order
    3 → 1 → 2. Each card shows its actual source range; the merged pack and
    cropping list follow 1 → 2 → 3. Use **Edit / replace** to correct one
    selected chunk and confirm replacement. A duplicate or conflicting source
    position must be rejected rather than silently reordered.
12. In a private V2 preview, navigate to an image-based question or a question
    with a shared stimulus image. **Retry image** should be enabled; click it
    and expect **Image reloaded.** with the figure still visible. On a question
    without an image, it should remain disabled. This UI fix is local until
    the frontend is deployed.

The harness uses synthetic metadata, in-memory storage and isolated SQL only.
Restarting it discards its server-side drafts; it is not another hosted project.

### Localhost upload CORS

Earlier on 2026-09-24 the deployed `content-upload` function returned HTTP 403
`ORIGIN_DENIED` to an OPTIONS request from `http://localhost:4195`, without an
`Access-Control-Allow-Origin` header. Its strict `UPLOAD_ALLOWED_ORIGINS` setting
does not include that exact local origin. This is a hosted configuration gate,
not a Schema V2 error. The admin client now reports the relevant origin/setting
instead of an unexplained `Failed to fetch`. Do not replace the allowlist with
`*`. A separately authorized hosted change should add the exact development
origin if live-backend testing from that address is intended, then verify OPTIONS
returns 204 with the matching allow-origin header. This was subsequently fixed:
version 6 returns OPTIONS 204 and the exact allow-origin for
`http://localhost:4195`; an unauthenticated POST returns 401
`SIGN_IN_REQUIRED`. The synthetic
`/content-upload-test` route does not require that hosted change.

## Rollout / remaining gates

1. Done: a CLI-based roles/schema/data export is stored outside the repository
   at `C:\Users\LENOVO\Documents\MoraQuizBackups\mora-20260924-113919`.
   The files are nonempty; data has 63 COPY sections including Auth and app
   tables. No restore test was run. Keep this private backup off Git.
2. Done: applied only `studio_scope_validation` to the existing project as
   migration `20260924061313`. Service-only scope grants were verified. Five
   older drafts remain unscoped; no historical destination was guessed.
3. Done: deployed matching Edge code **including its shared schema dependency**
   as `content-upload` version 6. Frontend/service-worker deployment remains
   separate; do not deploy the client ahead of the database.
4. Done for the small hosted happy path: signed in as the existing admin at
   `http://localhost:4195/admin`, selected the already-draft Semester 3 /
   Mathematics / Calculus destination, uploaded a one-question synthetic V2
   pack through Studio, and received **Validated**. The exact server copy loaded
   in private preview and marked the synthetic answer correctly. Public Release
   showed revision 0 and no V2 Publish control. The synthetic draft remains
   private in the hosted project; no real questions or public versions changed.
   This verifies an authenticated manifest/pack R2 PUT, validation and private
   read on the configured local origin. Unauthenticated POST and OPTIONS/CORS
   were checked separately earlier. Hosted boundary/stress cases—direct object
   denial, expired/altered signed PUT, revoked users, missing assets, lost
   acknowledgement, and maximum-candidate CPU/memory—remain unverified there;
   isolated tests cover their logic but do not prove hosted limits.
5. Stage 12.4 student delivery is still separate. Publishing metadata does not
   enable student loading. A V2-to-live adapter or broader live question support
   needs a separately approved scope; this repair does not introduce it.

The repository-wide sync checker excludes the 11 pre-existing root-level
one-off patch/diagnostic scripts and three now-unused local highlight assets by
exact filename. They remain untracked and were not deleted, committed or
declared synced. New tools still require mapping.
See `tools/compatibility.json` for the exclusions and the generated
`.local-reports/studio-repair-sync.json` for the latest inventory.

## Deviations and escalations

- Tactical reuse: the tested uploader now serves Studio's private/release tabs,
  avoiding two competing upload implementations.
- Ownership clarification: release is per placement and entry, not a whole-module
  replacement, to preserve independently uploaded units/papers.
- Hosted authenticated R2 acceptance, frontend deployment and legacy destination
  mapping remain separate gates. Existing historical progress is untouched.
- Supabase least-privilege and Postgres guidance informed the service-only RPCs,
  scoped foreign keys/indexes and short transactional publication locks.
