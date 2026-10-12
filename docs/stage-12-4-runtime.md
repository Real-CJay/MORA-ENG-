# Stage 12.4.a — question runtime foundation (local)

Hosted private-draft recovery rollout (2026-10-04): the additive
`content_owned_drafts` migration is applied to the existing Supabase project;
the RPC is executable by the service role, not guest or signed-in database
roles. `content-upload` version 17 now accepts the separately configured exact
`http://localhost:4173` origin; the existing production origin still passes,
an unrelated origin gets 403, and an unsigned POST gets 401. No wildcard or
alternate host is implied. The committed v110 frontend was deployed as preview
`mora-aue976n45-januparansindu-6726s-projects.vercel.app`, verified for
`/admin`, its scripts and a missing-asset 404, then promoted to the existing
`mora-eng.vercel.app` production alias. Hosted metadata still shows zero public
V2 versions. A signed-in admin must manually list/recheck an existing private
draft and preview it; no draft was published during rollout. The earlier note
below describes the local checkpoint.

Private-draft recovery update (2026-10-04, local checkpoint): Content Studio Tab 6
can list the signed-in admin's validated private drafts and recheck one against
its immutable stored files. The result shows safe publication reason codes,
without question text, a JSON rebuild or a second upload. A service-only
`content_owned_drafts` migration and updated `content-upload` Edge function
must be deployed before this works on the hosted app. Recheck never publishes;
an eligible draft still requires exact private preview, explicit confirmation
and a revision check. An ineligible draft remains private. Hosted public V2
acceptance and the light-mode pass remain open.

Release-candidate update (2026-10-03): local client and upload-function
entrypoints now opt in to the validated free-V2 publication capability. The
reusable handler remains default-off. The local synthetic harness also opts
in; it has no real question bank or hosted writes. The UI still requires a
private upload, verified preview, explicit confirmation and revision check.
No draft is automatically public. Hosted Edge/frontend rollout and positive
student/offline/rollback acceptance are separate; the historical checkpoint
notes below describe their state when recorded.

Rollout checkpoint (2026-10-03): `content-upload` was deployed with the
reviewed opt-in. The current Vercel preview is
`https://mora-jkgfizad7-januparansindu-6726s-projects.vercel.app`;
production has not been promoted. Its upload/delivery origin preflights pass.
Fresh `/admin` and `/quiz/math` requests return the app after changing the
`cleanUrls` rewrite destination to `/index`, while a missing `.js` stays 404.
The preview's guest browser load succeeded. A signed-in admin must test the
private draft and public action, then a student/open-browser and cold-offline
run must be checked before rollout is considered accepted. No synthetic
questions were published to hosted storage.

Production capability update (2026-10-03): the tested preview was promoted
to the existing `https://mora-eng.vercel.app` alias. Direct `/admin` and
`/quiz/math` requests, the `v=109` client shell, service worker, missing-asset
404, and upload/delivery exact-origin preflights passed on production. Hosted
metadata still reports zero published V2 versions. This enables an admin to
perform the private-preview and explicit-publication workflow; it does not
prove a real published paper's student, offline or rollback behavior. Keep
the first paper under manual review until those checks pass. No Git push was
performed.

Status note: sections below record the state of each earlier slice when it
landed. The current 12.4.c narrow capability and remaining rollout boundary
are described under “publication identity foundation” below.

Current staged rollout (2026-10-03): the existing project has all seven
additive V2 capability migrations from `20261003133537` through
`20261003133627`, individually applied after a user-schema backup at
`C:\Users\LENOVO\Documents\Mora Quiz Backups\2026-10-03\mora-prestage-user-schemas.dump`.
The archive includes `public`, `mora_private`, `auth`, `storage` and the
migration ledger; it does not include R2 object bytes and has not been
test-restored. The hosted `content-upload` and `content-delivery` functions
are active. The new frontend deployment is a Vercel **preview** of `0f1bcb7`:
`https://mora-m5sdanazy-januparansindu-6726s-projects.vercel.app`.
The uploader's exact-origin list now accepts both this and the previous
preview; unrelated origins are denied. The small multi-origin Edge change is
committed as `e11f627` but not pushed. Neither frontend production nor public
V2 publication was enabled. Hosted metadata still reports zero published V2
versions and zero active publications. Focused local tests passed (37/37
before the Edge adjustment, 29/29 after it), the compatibility checker passed,
and the new preview rendered and loaded its bundled Semester 1 catalog.
Authenticated private-upload, student, cold-offline, role and rollback checks
on this exact preview are still required before any public release. Sections
below are historical implementation checkpoints, not current rollout status.

Current hosted checkpoint (2026-10-02): `content-delivery` is active and a
frontend preview of `ed9b1bc` is ready. The existing Supabase project's
`content-upload` is now revision 9 with the committed `a902583` uploader code.
`UPLOAD_PREVIEW_ORIGIN` is set to the exact Vercel preview origin, alongside
the unchanged `UPLOAD_ALLOWED_ORIGINS`. Hosted OPTIONS returned 204 for that
preview and 403 for an unrelated origin; an unsigned POST returned 401.
The deployed uploader still sets `allowV2Publication: false`, and the hosted
public-entry count remains zero. At deployment time, an authenticated private
upload and complete student/browser/offline flow still needed acceptance. No
Git push or production frontend promotion occurred in this checkpoint.

The user then confirmed that the private upload worked in the Vercel preview.
This confirms that path, not public delivery or all role/offline cases. The
next code-display single-choice capability below is local only; its migration
has not been applied to the hosted database or deployed Edge function.

Hosted SQL checkpoint (2026-09-27): the existing Supabase project now has
`20260925033628`, `20260925191800`, `20260926081440`, `20260926091144`,
`20260926132426` and `20260926134411` recorded as applied. The first already
existed and was verified against its local definition; the other five were
applied individually after a scoped `public`, `mora_private` and migration-ledger
backup at `.local-reports/supabase-backup-20260927-pre-v2.custom`. That archive
does not include Auth, Storage or R2 and has not been test-restored. Live checks
found 81 private-only IDs classified, 81 old registrations preserved, zero
published versions, no anonymous delivery-RPC grant and no security-advisor
errors. Earlier unrelated migration-history drift remains; do not bulk `db push`
or mark older migrations applied without individual review. Matching Edge and
frontend code have not been deployed. Hosted end-to-end, offline and browser
acceptance remain open; this SQL checkpoint does not enable V2 publication.

Rollout safety switch (local, 2026-09-29): `content-upload` refuses V2
publication unconditionally in its local handler configuration; the admin client
also hides the V2 publish action and explains the pause. The default-off server
guard is authoritative, including direct API calls. Isolated tests opt in only
to prove the narrow publication/rollback contract. Legacy-format publication
and private V2 validation/preview remain unchanged. The publication switch
remains local. On 2026-09-30 a full database backup was saved under
`.local-reports/` and the read-only `content-delivery` function was deployed to
the existing project. A Vercel preview of `ed9b1bc` was deployed without a push
or production promotion. The delivery function accepts an additional exact
preview origin from `DELIVERY_ALLOWED_ORIGINS`, leaving the uploader's
`UPLOAD_ALLOWED_ORIGINS` unchanged. Hosted browser/offline acceptance remains
open; no public V2 version has been enabled by this rollout.

Preview-upload origin (deployed 2026-10-02): the uploader adds one exact HTTPS
origin from `UPLOAD_PREVIEW_ORIGIN` to its existing allowlist. Invalid values
are ignored. Its local validation code is deployed, but the public V2 gate
remains hard off. The former v6 note described an earlier hosted revision.

The classic-script `MoraQuestionRuntime` now gives bundled MCQs and V2
questions one side-effect-free grading interface. Bundled option IDs retain
their canonical identity after shuffle. It never saves an answer.

The existing block renderer powers private V2 practice/exam preview. Practice
can check immediately; exam defers feedback until submit. Numeric answers are
exact by default, multiple selection requires an exact set, and matching
requires the complete set of stable ID pairs. Written answers use a text area
and self-assessment. Manual answers are excluded from automatic percentages.
The synthetic harness contains these modes. No response-history or save shape
has changed.

`MoraPublishedContent` assembles version-pinned, hash-verified published packs
and referenced assets from an injected transport. It accepts placement and
unit/paper scope, never arbitrary object keys. It is not connected to students
yet: the restricted delivery endpoint, structured response persistence,
offline verification and publication capability gate remain Stage 12.4.b–c.
The historical private-only V2 publication block remained in force through
the foundation slice below; the narrow local capability is described next.

## Stage 12.4.c publication identity foundation (local)

`20260926132426_published_question_identity_registry.sql` is additive and is
now applied to the hosted project. It snapshots old registrations only
when their IDs belong to validated private-only V2 drafts and have no known
publishable draft, published version or legacy answer/performance history.
The old `curriculum_question_ids` rows are not rewritten or deleted. Existing
published versions are backfilled into a protected identity registry; a
conflict aborts the entire migration. New immutable-version insertion claims
each ID in the same transaction. A revised private-only ID can be claimed,
but subsequent publication must keep its module and scored hash. This migration
alone did not change the V2 release gate.

Run `node --test tests/published-question-identities.test.cjs` for synthetic
classification, backfill, conflict and permission checks. The hosted rollout
used the scoped backup and rechecked private-only versus published/progress
classification before applying SQL. This foundation alone
does not make a private draft public or change the student app.

`20260926134411_v2_publication_capability.sql` and the matching Edge validator
add one local-only release capability: a scoped past paper or unit containing one pack
of ordered, text-only, single-choice V2 questions with no figures, stimuli,
code, draft questions or other answer modes. Corrected private drafts may
reuse IDs; publication, not validation, claims their scored identities. A
later scored change under a published ID is refused. All other V2 formats
stay private preview-only. This is not full V2 support. Both migrations are
hosted, but the matching Edge/client versions are not deployed.

Run `node --test tests/v2-publication-flow.test.cjs`. The synthetic test
uploads a two-question paper, publishes it, loads it through restricted
delivery, completes an exam attempt, revises the explanation, rolls back and
checks incompatible-format and changed-answer refusal. A separate synthetic
test publishes two units, runs a mixed practice using their pinned versions,
and confirms code, multiple-choice and draft unit questions remain private.
No real content or hosted project is touched. Desktop/mobile browser and hosted role, offline,
asset and version checks remain before public rollout.

## Stage 12.4.c code-display single-choice capability (local)

The additive `20261002165356_v2_code_mcq_publication_capability.sql` allows
the new `v2-code-mcq-v1` diagnostics tag in the service-only validation RPC.
The validator assigns it only to one-pack, placement-scoped unit/paper V2
content with single-choice answers and text/code blocks. `mcq` and
`code_output` question types are supported when code-output questions show
code in the prompt or options. Figures, stimuli, math/table blocks, other
answer modes and draft questions remain preview-only. The existing
`v2-text-mcq-v1` capability is unchanged. Code is displayed, never executed.

`node --test tests/v2-publication-flow.test.cjs` uses an isolated synthetic
database to publish and score code-display papers and units, refuse an unknown
capability, and retain the default-off server guard. For a visual local check,
run `node tests/serve.cjs --content-upload` and open `/content-upload-test` on
the shown port. Click **Load code-choice candidate**, **Upload Private Draft**,
and **Load verified preview**. The Python code should appear as a code panel;
select **2** and check the answer. The test backend is in memory, and public
V2 publishing remains unavailable. Neither this migration nor the matching
validator has been deployed; desktop/mobile and hosted student/offline
acceptance remain open.

## Stage 12.4.c image single-choice proof (local)

`20261002171330_v2_image_mcq_publication_capability.sql` adds the
`v2-image-mcq-v1` tag to the service-only validation RPC. The validator
requires one placement-scoped pack, single-choice answers, published questions,
declared and verified image assets, and only text/code/image blocks. Image-based
questions must show their figure in the prompt or options. Unused assets,
unrendered `q.images`, stimuli, math/table blocks and other answer modes do not
receive this capability. The student renderer now receives verified blob URLs
as image records, retaining alt/caption metadata; the authored source path is
never fetched. A changed scored figure under a published question ID is refused.

Run `node --test tests/v2-publication-flow.test.cjs` for the isolated synthetic
upload, publication, delivery, scoring, figure-change and refusal checks.
The public V2 switch remains off. This migration, validator and student fix
are local only. Hosted student/offline browser acceptance and aggregate image
decode CPU/memory checks are still required before any public release.

## Stage 12.4.c shared-stimulus single-choice proof (local)

`20261002201308_v2_stimulus_mcq_publication_capability.sql` adds the
`v2-stimulus-mcq-v1` diagnostics tag to the service-only validation RPC.
Single-choice paper/unit questions can reference one shared stimulus containing
text, code and declared images. Every stimulus must be used; all assets must be
declared and verified. Standalone `q.images`, math/table blocks and other answer
modes remain preview-only. Shared prompt text and scored image hashes are part of
each question identity, so changing them under a published ID is refused.

`node --test tests/v2-publication-flow.test.cjs tests/published-cache.test.cjs`
checks synthetic publication, scoring, delivery, changed-prompt refusal and an
offline copy containing an image referenced only through the shared stimulus.
For a visual private-preview check, run `node tests/serve.cjs --content-upload`
on a free `MORA_TEST_PORT`, open `/content-upload-test`, click **Load
shared-stimulus candidate**, then **Upload Private Draft** and **Load verified
preview**. Both questions should display the same shared code panel; choosing
**2** should mark each correct without saving progress. The local harness does
not publish or visually test the image-bearing student route.
The public V2 switch stays off. The migration and validator are local only;
hosted browser, image-decode CPU/memory, role and rollback acceptance remain.

## Stage 12.4.c math/table single-choice proof (local)

`20261003041815_v2_math_table_mcq_publication_capability.sql` adds the
`v2-math-table-mcq-v1` diagnostics tag to the service-only validation RPC.
Single-choice paper/unit questions may use math and table blocks in their
prompt, options, explanation and shared stimulus. The existing one-pack,
complete-asset, published-placement, answer-identity and free-delivery rules
remain. Standalone `q.images` and other answer modes stay preview-only. KaTeX
renders untrusted content with `trust: false`; table cells remain text.

`node --test tests/v2-publication-flow.test.cjs tests/content-studio-schema.test.cjs`
checks publication, delivery, scoring, invalid block refusal and safe rendering.
For one visual local check, run `node tests/serve.cjs --content-upload` on a free
`MORA_TEST_PORT`, open `/content-upload-test`, click **Load math/table candidate**,
**Upload Private Draft**, then **Load verified preview**. Both questions should
show math/table blocks; choosing **2** should mark the first correct. No answers
are saved. The public switch is still off; SQL and validator remain local only.
Hosted/browser student, offline, role and rollback acceptance remains open.
The table preview uses content-width columns inside a bounded horizontal scroll
region, so a two-column table no longer looks like a full-width empty panel.

## Stage 12.4.c text-only multi-select proof (local)

`20261003044433_v2_multi_select_publication_capability.sql` admits the
`v2-multi-select-text-v1` diagnostics tag in the service-only validation RPC.
One-pack papers and units may mix ordinary single-choice and text-only
multi-select questions. Correct choices are stable option labels; grading
requires the exact set, with no partial automatic marks. Other match rules,
shared stimuli, images, code, math and tables in a pack containing multi-select
remain private-preview-only until separately proved. The public V2 switch and
client publish action remain off. This migration and Edge validator are local.

`node --test tests/v2-publication-flow.test.cjs` covers paper/unit publication,
restricted delivery, exam feedback lock, versioned response saves, changed
answer refusal, service-only grants and unsupported-combination refusal. For
a local visual check, run `node tests/serve.cjs --content-upload` on a free
`MORA_TEST_PORT`, open `/content-upload-test`, click **Load multi-select
candidate**, **Upload Private Draft**, then **Load verified preview**. Select
**2** and **4** for question 1 and check: it should mark correct; selecting
**3** too should mark incorrect. Nothing is saved. Hosted student/offline,
mobile, role and rollback acceptance remains open before public enablement.

## Stage 12.4.b student attempt repair (local, incomplete)

The student V2 path now requests published manifest/packs/assets as bytes,
uses the server's `itemId` parameter, queues a completed attempt once, restores
responses with the renderer's `response` option, keeps exam feedback hidden
until submission, and offers an explicit retry if queueing fails. A manual-only
result has no automatic percentage. Synthetic integration tests cover the
paper-to-save path; this is not hosted or browser acceptance. Placement-aware
catalog selection, multiple selected units, structured history/retry, and
offline opening still need repair. Public V2 publication remains disabled.

The catalog repair keeps `content_kind` as `none|bundled`. A remote module with
published unit/paper metadata is only a candidate in the curriculum; its page
requests the placement-scoped free publication list before showing playable
entries. It does not create a fake `SUBJECTS` record, and a shared module's
other-semester entries are not merged into this placement. Direct curriculum
links use the same placement lookup. This is local code only; hosted delivery
and browser acceptance are still pending.

## Manual check

Run `node tests/serve.cjs --content-upload` (set `MORA_TEST_PORT` first if
the default port is occupied), then open `/content-upload-test` at that port.
Choose **Load synthetic V2 → Upload Private Draft → Load verified preview**.
The two matching selectors must prevent right-side reuse; Item 1 then Item 2
scores Correct. The written question accepts text and offers self-assessment
only after revealing its model answer. Switch to **Exam preview**: no check
button or explanation appears before **Submit preview exam**; the manual
response is excluded from the automatic score. Nothing is saved. Test the
real app separately before any future public rollout; this harness is local.

The V2 upload remains preview-only and cannot be published. Hosted migration,
deployment and live content acceptance are not part of this local unit.

## Stage 12.4.b offline-cache slice (local)

`MoraPublishedCache` now downloads a published free version through an injected
restricted transport, verifies every referenced asset with the published loader,
and marks that version ready in one IndexedDB transaction. An interrupted or
invalid download leaves the previous ready version available. Older revisions
cannot replace a newer ready revision. Offline opening revalidates the stored
manifest and packs; referenced images are checked again when opened. Drafts are
not accepted. This is not yet connected to a student download button or public
delivery endpoint, so it must not be interpreted as a live offline feature.

Run `node --test tests/published-content.test.cjs tests/published-cache.test.cjs`
to check successful offline opening, an image failure, an update, an old-version
retry, and draft denial using synthetic content. No hosted data or real papers
are touched. Browser cross-origin delivery and storage-quota acceptance remain
for the endpoint/UI integration; structured responses and public V2 are still
gated.

## Stage 12.4.b response-contract slice (local)

`MoraV2Responses` captures option identities, selected sets, numeric/text
values, matching IDs, and written responses with an explicit format and pinned
content version. Capture stores no correctness. Marking uses the shared runtime;
automatic totals and manual completion/self-assessment are reported separately.
An all-manual attempt has no automatic percentage. No V2 responses are yet
persisted or displayed in student history, and local marking is not a trusted
server-side leaderboard result.

Run `node --test tests/v2-responses.test.cjs tests/question-runtime.test.cjs`.
Expected: all synthetic tests pass, including version mismatch, shuffled-set
identity, exact numeric marking, matching and manual-score exclusion. There is
no new student-facing control or hosted change in this slice.

## Stage 12.4.b personal-progress slice (local)

The additive `v2_personal_progress` migration creates account-owned V2 answer
and session tables. Authenticated reads are restricted by owner RLS; writes use
the existing receipt ledger through a new authenticated RPC. A repeated receipt
has no second effect, older imported answers cannot overwrite newer ones, and
failed writes retain their outbox entry. The server rejects client correctness
fields. Session totals are explicitly `client_*` personal summaries and are not
inserted into legacy performance or leaderboard tables. This is a temporary
trust boundary: public V2 rankings require server verification later.

Guest V2 operations retain stable IDs, can be retried after partial import,
and are locked to the first account that claims them. V2 history combines
cloud rows with account-owned pending operations; late responses from a prior
account are rejected. This section describes its earlier local slice; the
progress migration is now confirmed hosted, while frontend rollout is pending.

The local `MoraV2Attempt` controller now snapshots questions and their content
version, keeps exam feedback hidden until completion, and excludes paused time.
Completion freezes the automatic/manual summary before any async save. Persistence
queues answer receipts before the one session receipt, pins the original account
(or guest), and retries uncertain queue failures with the same operation IDs.
Post-completion manual self-assessment gets a separate answer receipt. The
controller is loaded by the app shell for private preview, but **student quizzes
do not invoke it yet**; it cannot make V2 public.

Private V2 preview now uses that same controller for answer capture, exam
completion and the automatic/manual summary. It passes callbacks that refuse
all persistence, so preview cannot write progress. Practice self-assessment is
captured before completion; unanswered written questions cannot be self-marked.
The older live-MCQ preview remains unchanged.

From the repository root run `node --test tests/v2-progress-database.test.cjs
tests/v2-progress-client.test.cjs tests/database.test.cjs tests/outbox.test.cjs`.
Expected: all synthetic checks pass, including cross-account denial, duplicate
receipts, manual-only sessions, unchanged legacy totals, guest retry, and the
pending overlay. No real question bank, hosted SQL, R2 asset or payment is used.

For the attempt controller, run `node --test tests/v2-attempt.test.cjs` from
the repository root. Expected: exam feedback is refused before completion,
pause time is excluded, repeated completion returns the same result, a failed
or unconfirmed queue call retries the same operation ID, and a changed manual
self-assessment queues only its answer again. This is a local synthetic check;
there is no new student screen to navigate to yet.

Browser check (local synthetic only): run `node tests/serve.cjs --content-upload`
and open `/content-upload-test` on the printed port. Choose **Load synthetic V2**,
**Upload Private Draft**, then **Load verified preview**. In Practice preview,
answer Question 1 and check it; feedback appears immediately. Switch to Exam
preview: feedback and explanations remain hidden until **Submit preview exam**.
At Question 4, an empty response has disabled self-mark buttons after submit;
with a response, choosing **Partially correct** updates the separate manual
summary. The page must continue to say that nothing was saved. This check does
not deploy or publish content.

The remaining student integration, restricted free delivery and public release
checkpoints are specified in `docs/stage-12-4-v2-completion-plan.md`. These
local runtime tests do not prove those checkpoints complete.

## Student repair slices after Checkpoint 5 (local only)

The restricted catalog client now lists free published entries by placement;
it does not insert remote modules into the bundled question table. Student V2
completion queues its frozen attempt once, and the offline control downloads
and verifies the manifest, packs and required images before marking an entry
saved. Offline cache keys include the Supabase project, placement and entry.
A failed update retains the previous complete version. When catalog delivery is
unavailable, the page lists only saved entries still present in the cached
published curriculum metadata; opening them re-verifies the stored version.

Run `node --test tests/published-cache.test.cjs tests/remote-catalog.test.cjs
tests/v2-student-integration.test.cjs`. Expected: project isolation, failed
update retention, cold-offline listing and guarded completion pass. In an
authorized environment with published free content, open its curriculum
placement, click **Save offline**, then go offline and reload. The entry should
say **Saved offline** and open without network; a failed download must show an
error without replacing a prior copy. This frontend and restricted delivery
Edge function are **not deployed** by the local commits; the SQL foundation
is hosted. Multi-unit attempts,
structured history/retry, hosted acceptance and public V2 publication remain
unfinished. The public V2 publication gate stays closed.

History now rejects account-switched responses, shows legacy sessions if both
V2 tables are absent, and does not hide unrelated database errors as an empty
list. It escapes V2 module labels before display. Run `node --test
tests/v2-history-integration.test.cjs` for these synthetic checks. This
checkpoint alone did not provide per-attempt details; the later slice below
adds saved-response review, while full question review and retry remain open.

A bundled module can now also list free published hosted entries within its
selected placement. Those entries open a V2 attempt without mutating bundled
question arrays or selection state; legacy quizzes remain on their existing
route. Direct links still load bundled answer history. Retry-wrong excludes
manual/self-marked responses. Run `node --test tests/remote-catalog.test.cjs
tests/v2-student-integration.test.cjs`. In a local environment with a published
synthetic hosted paper placed under an existing bundled module, open that module
through Curriculum: both its original quiz modes and a **Published quizzes**
section should appear; starting either must use its own questions. Hosted
publication and browser acceptance are still pending.

## Per-attempt answer history foundation (local database migration)

`20260926081440_v2_attempt_answer_links.sql` links existing immutable answer
receipts to a completed quiz by session ID and question position. It does not
copy answer bodies into a second table. A bounded, owner-checked review RPC
returns at most 100 positions per page. Session rows may record up to 100
ordered source versions; old sessions remain readable, but cannot acquire a
guessed source mapping. This is personal history, not trusted grading or a
leaderboard input. Run `node --test tests/v2-attempt-links-database.test.cjs`
against the isolated PGlite fixture: two attempts of the same question must
retain their different answers, later self-assessment must update only its
attempt, and another user/anon must be refused. The migration is now applied
to the hosted project; matching client/Edge rollout remains separate.

The student attempt now queues each answer with its stable session ID and
question position. Guest attempts retain separate operations when they answer
the same question again. History offers **View saved responses**: it displays
the recorded values and self-assessments as text, with pagination, but does
not initially reconstruct original question content or grade an old response. Old
sessions without links explicitly say details were not recorded. Run `node
--test tests/v2-attempt.test.cjs tests/v2-progress-client.test.cjs
tests/v2-attempt-review-client.test.cjs tests/v2-history-integration.test.cjs`.
After the migration and compatible client are deployed, manually finish two
V2 attempts with different answers to the same question, open **Account →
History**, and choose **View saved responses** on each card. The answers must
remain distinct and code-like text must display without executing. This
client change is still local-only; the prerequisite migration is now hosted.

## Historical question review and bounded retry (local only)

`20260926091144_content_delivery_historical_version_head.sql` adds a
service-only exact-version head. It delegates authorization to the existing
restricted resolver: the version must have been published for that placement
and entry, with its complete parent chain still published and access still
free. The Edge function returns its trusted manifest hash; the client verifies
manifest and pack bytes before showing the old question. It never substitutes
the current version. Missing, archived, premium or legacy source metadata
leaves an explicit saved-response-only view.

History uses the shared locked question renderer. An attempt may
retry automatically wrong questions **on the loaded page**; manual/self-marked
work is excluded. Retry starts a new practice attempt pinned to that older
published version or ordered source versions and returns to History afterward.
Hosted/browser acceptance remains open. This does not enable public V2
publication or inspect real question banks.

## Mixed published-unit practice (local only)

Select two or more published unit cards under one module placement, then choose
**Start selected units**. The selected order pins the source list. An identical
question ID appears once and belongs to its first selected source; conflicting
copies fail closed. Every answer uses its owning version, while the session
records all selected versions. Images and stimuli are loaded from the owning
source. Existing single-unit and full-paper actions remain unchanged. Saved
mixed-source history reconstructs and retries from those pinned versions.
Offline mixed practice requires each selected unit to have a verified saved copy.

Run `node --test tests/published-content.test.cjs tests/v2-attempt.test.cjs
tests/v2-student-integration.test.cjs tests/v2-history-retry.test.cjs`.
After compatible client/server deployment, manually select two free units,
answer one question from each, submit, then open **Account → History → View saved
responses** and retry wrong answers. Check that a shared identical question
appears once. This local change does not enable broad V2 publication.

Run `node --test tests/content-delivery.test.cjs tests/published-content.test.cjs
tests/v2-history-review.test.cjs tests/v2-history-retry.test.cjs
tests/v2-history-integration.test.cjs`. After a separately authorized DB-first
rollout and deployment, complete a free V2 attempt, publish a newer version,
then open **Account → History → View saved responses**. The older attempt must
show its original questions and answers; **Retry wrong questions on this page**
must open only its wrong automatically marked questions. Archive the source or
remove free access: History must keep answers but not expose the question or
start a retry. These changes are currently local only.

## Offline runtime and retained-version control (local only)

Before marking a free V2 entry **Saved offline**, the controlling service worker
now confirms that every required app-shell asset is cached. The content cache
still verifies the manifest, packs and required images before its atomic ready
record. A failed or incomplete update keeps the previous copy. When the online
catalog shows a newer version, **Open saved version** starts the retained copy;
**Update offline** retries the newer download. An entry removed from the
published free listing is not offered online through this control.

Run `node --test tests/offline.test.cjs tests/published-cache.test.cjs
tests/remote-catalog.test.cjs tests/v2-student-integration.test.cjs`. Local
browser check: load `/` once online until the service worker controls it, then
go offline and reload. The app shell and cached curriculum should open, and
`MoraOfflineCache.verifyAppShell()` should have succeeded before going offline.
With an authorized free published V2 entry, save it, publish an update, and
fail the update download: the old version must remain available through
**Open saved version**. Full network-off entry opening and hosted cross-origin
acceptance are still pending; V2 publication remains disabled.

## Exact numeric publication proof (local only)

The isolated Stage 12.4.c proof admits text-only numeric V2 questions with
`answer.tolerance` absent or zero. Single-value `any` and multi-field `all`
answers use the existing numeric renderer, exact grading, versioned responses,
exam feedback lock and receipt-backed attempt saves. Papers and units retain
the existing placement and published-question identity checks. Nonzero
tolerance, rich blocks, shared stimuli, ordered/extra-field matching and mixed
answer-mode packs remain private preview-only. A service-only additive migration
recognizes `v2-numeric-exact-text-v1`; it has not been applied to the hosted
database. The Edge public-publication switch remains off.

Run `node --test tests/v2-publication-flow.test.cjs` for the complete synthetic
upload-to-attempt proof. For a local visual check, run
`$env:MORA_TEST_PORT='4213'; node tests/serve.cjs --content-upload`, open
`http://127.0.0.1:4213/content-upload-test`, and choose **Load exact numeric
candidate**. In private preview, enter `2` and `-2` to pass; replace either
with a non-exact value such as `2.001` to fail. No answer is saved or published.

## Combined V2 format publication proof (local only)

The Stage 12.4.c `v2-expanded-v1` capability covers one-pack published free
papers/units with supported combinations of short text, explicit numeric
tolerance, pair-selector matching, written/structured manual work, one-line
case-sensitive code output, rich multi-select and standalone question images.
The shared renderer now displays `q.images` in both private preview and student
practice/exam, once in the question body. Multiline automatic code output,
unsupported type/answer combinations, draft questions, unused/missing assets
and unpaired matching remain private-only or invalid. Automatic scores exclude
manual work. Existing narrow capability tags still apply to their old cases.

The additive SQL is service-only and local; the Edge public switch and client
publish control remain off. Isolated tests prove upload, explicit publication,
restricted delivery, answer grading, exam feedback lock, saves, changed-ID
refusal, and both paper and unit scope. Run
`node --test tests/v2-publication-flow.test.cjs tests/question-runtime.test.cjs`.
For one local preview round, start `node tests/serve.cjs --content-upload` with
an unused `MORA_TEST_PORT`, open `/content-upload-test`, and use **Load expanded
V2 acceptance set**. Upload it privately and open its verified preview; test
the eight questions in practice and exam modes. Nothing reaches hosted storage
or user progress. Hosted database, Edge, student/offline and rollback acceptance
are still separate before public release.
# Touch crop repair — 2026-10-10

Local-only frontend repair, assets v112 / shell v120. In Admin → Content Studio
→ Guided Cropping, load a PDF after importing a synthetic pack with an image.
Drag one finger diagonally on the PDF canvas; the selection rectangle should
follow without scrolling the page. Lift your finger, assign the image, and Save
Crop; the thumbnail should contain the selected region. Repeat at another zoom,
drag in the opposite direction, and release beyond the canvas edge. Dragging
with a mouse or pen must still work. A tap or interrupted gesture must not offer
Save Crop. Scroll outside the canvas normally; use zoom buttons for PDF zoom.
Do not use real question figures for AI verification. Physical touch-device
acceptance remains manual; automated pointer regression covers input handling.
No deployment is performed as part of this repair.

# Studio draft management and Setup workflow — 2026-10-08

Local changes: the private-draft drawer collapses, supports Hide/Restore, and
offers confirmed permanent deletion of never-published validated drafts.
Deletion hides and blocks the draft immediately, waits 75 seconds for signed
upload links to expire, then removes only database-listed private R2 objects.
Retry deletion completes interrupted cleanup; a durable tombstone blocks receipt
reuse. Published versions are retained for history and rollback, even if hidden.
Hide does not unpublish content or free storage. Deletion does not alter progress.

Studio-created units and papers are the same Curriculum records, not a second
copy. Setup's Publication readiness section publishes existing destination
folders in dependency order using revision checks and explicit confirmation.
After JSON import, it includes only the paper's used units; before import it
explicitly lists all unit folders. Failed/uncertain writes stop, reload, and
require review. Publishing folders alone never publishes question content.
All CS units 1–11 and the 2024 paper already exist; no records were recreated.

Manual checks (synthetic, no live writes):

```powershell
$env:MORA_TEST_PORT = '4207'
node tests/serve.cjs --content-upload
```

Open `http://127.0.0.1:4207/content-upload-test`. In Setup select a module and
create a draft unit/paper; it should be selected immediately without a second
Curriculum operation. Inspect Publication readiness, confirm its folder action,
and expect published folder statuses, not public questions. In Public Release,
find drafts; collapse/reopen the drawer, Hide, enable Show hidden drafts, Restore,
and select/recheck. Selection collapses the drawer. Delete an unused synthetic
private draft, wait until the displayed retry time, then Retry deletion. It
disappears; repeated cleanup must not create a draft. A published version has no
delete action. Test offline and cancelling deletion; neither should delete data.

Rollout pending: back up/check hosted migration history, apply
`20261008093950_content_draft_management.sql`, deploy the matching content-upload
function, then deploy frontend assets v111 / shell v119. These are separate
authorized actions, not performed by this local repair. Do not delete real drafts
or publish destination folders automatically during rollout.
