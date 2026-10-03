# Stage 12.4 — V2 completion handoff for Antigravity

This is a historical execution checklist under the existing **12.4.b** and **12.4.c** roadmap units, not a new stage or permission to deploy. The current status and rollout boundary are in `docs/master-plan.md` and `docs/stage-12-4-runtime.md`. The user has requested a combined local format-acceptance batch and one consolidated manual test round; do not treat this older one-checkpoint-at-a-time handoff as a reason to seek approval after every format. Review the diff, run the listed tests, manually check the behavior, and commit exact approved files. Do not accept a claim of completion based only on `node --check` or a synthetic harness.

## Starting point (verify again before each checkpoint)

- The student path and restricted delivery have local synthetic coverage, but hosted end-to-end, desktop/mobile, and offline acceptance remain open. The V2 progress, delivery, attempt-link, historical-head, identity and text-only capability SQL are recorded on the existing hosted project. Delivery and uploader Edge functions are active; the frontend is on a Vercel preview, not production. The user confirmed a private preview upload worked.
- Text, code-display, declared-image, shared-stimulus and math/table single-choice V2 papers and units have local synthetic publication coverage. The combined local proof now also covers multi-select, numeric tolerance, short text, matching selectors, manual/self-marked work, one-line case-sensitive code output and standalone `q.images`; it does not replace hosted acceptance. Later capability SQL and validator changes are not hosted. Unsupported combinations remain preview-only.
- The staged rollout has a hard-off server V2 publication switch and a client-side hidden publish action. Do not enable the server switch or remove the UI pause until the hosted acceptance gate passes.
- Private upload, private preview and the scoped publication metadata already exist. Use `mora_private.content_entry_publication` keyed by `(placement_id, bucket, entry_id)` from `20260924061313_studio_scope_validation.sql`. The older `content_module_publication` is legacy; do not build student delivery around it.
- Catalog modules still use `content_kind: none|bundled`. Remote availability is derived from the scoped published entry, not a new module kind or a fabricated `SUBJECTS` record.
- Keep bundled MCQs, old IDs/progress, private drafts and the previous published version intact. No real bank/export inspection by AI; use `examples/synthetic/catalog.json` and synthetic fixtures.

## Mandatory instructions for every Antigravity prompt

1. Read `AGENTS.md`, `docs/master-plan.md`, this file, `docs/stage-12-4-runtime.md`, and only the files named for the checkpoint. Report `git status --short`, branch, HEAD and last 15 commits first. If tracked files are already dirty, identify ownership and stop unless explicitly told to continue them. Ignore untracked scratch scripts and exports.
2. State the exact files to edit and the intended data/security contract **before editing**. Keep the change scoped; no React, TypeScript, build-step rewrite, unrelated styling or broad refactor.
3. Work only on the named checkpoint. Do not silently repair adjacent auth, routing, progress, schema or UI problems. Escalate structural choices with 2–3 options and a recommendation.
4. Test both success and refusal paths. Include role/account switching, stale responses, retries and offline/version changes when relevant. Run `git diff --check`, relevant Node/database tests, and `python -B tools/check_sync.py`; inspect any `REVIEW NEEDED`/`UNMAPPED` report instead of blindly marking it synced.
5. Show an exact-file diff summary, actual test results and skipped checks. Give local manual navigation/actions and expected result. State explicitly whether hosted SQL, Edge code or frontend is deployed (normally **no**). Do not push, run production SQL, deploy, create another project, enable paid services, or expose service credentials without separate authorization.

Known failure patterns to guard against: private test success being called public readiness; changing a manifest without matching server validation; zero image dimensions or omitted unit declarations; confusing R2 bucket CORS with Edge Function CORS; changing `auth.js` globals without browser tests; treating a preview as the live quiz; and claiming a draft is public-ready while the release gate still says false.

## Ordered checkpoints

The restricted-delivery slice of 12.4.c comes before student client wiring because
it is that client's security boundary. This dependency does **not** mark 12.4.b
complete, enable publication, or combine the two stage units into one commit.

### 1. 12.4.b contract preflight — read-only, stop for a decision if ambiguous

**Do:** Trace a single synthetic published entry from the scoped DB head through the immutable manifest/pack/asset loader, cache, registry, URL and student view. Write down the precise request/response shapes, identifiers, version/hash and error states. Check hosted migration status **read-only** before planning deployment. Distinguish the scoped publication head from legacy module-wide records. Decide how `none`, `bundled`, and a future published remote-content state should be represented, including a module with no supported content and a shared module in two placements.

**Don't:** Add an endpoint, change `content_kind`, seed curriculum, guess an ID mapping, use direct R2 public URLs, or edit real content in this checkpoint. If the catalog/delivery mapping needs a database-shape change, present options and request approval first. A production backup and separate authorization precede any hosted migration.

**Pass:** A short contract table and synthetic cases for one shared module, two entries, missing content, draft/archived ancestry, and a legacy bundled module. No app behavior changes.

### 2. 12.4.c restricted free delivery — server foundation before client wiring

**Do:** Add a narrow read-only delivery interface for the **active, published, free** entry selected by `(placement_id, bucket, entry_id)`. Resolve R2 keys only on the server from the scoped publication head and validated upload records. Return only bounded head/manifest/pack/asset operations with correct content type, CORS and immutable-version/hash information. Check the complete published parent chain and entry status. Allow a pinned immutable version only when it belongs to that entry and is permitted by the release policy. Preserve revision/rollback semantics. Test guest, student and admin positive reads and draft, archived, premium, arbitrary-key, cross-placement and oversized-request denials.

**Don't:** Use `content_module_publication` as the active head, accept browser-supplied object keys, grant browser access to `mora_private` or service credentials, open the R2 bucket to the public, expose drafts through a query parameter, or implement entitlements/payments. A separate admin preview already exists and is not this endpoint.

**Pass:** Isolated DB + function tests and browser CORS checks use synthetic published fixtures to show only the intended free version is retrievable. Publication of V2 stays disabled. Hosted deployment requires separate authorization; a local endpoint is not hosted acceptance.

### 3. 12.4.b catalog, links and availability — client integration only

**Do:** After checkpoint 1's contract is approved, make published remote entries discoverable under the correct semester/department/stream/placement without duplicating shared question banks. Keep existing module keys and bundled routes. Resolve direct links and back/forward only after the catalog loads; reject stale account/navigation responses. Show unavailable/archived content clearly and provide explicit retry. Ensure a new dynamic module can be selected without requiring a hard-coded `SUBJECTS[moduleKey]` array. Keep active attempts pinned when metadata refreshes.

**Don't:** Treat a module record alone as proof that question files exist, turn a draft into a public card, change existing progress keys, replace bundled loading, or silently select another placement/entry when a link is invalid. If a new `content_kind` or schema migration is needed, implement it only after checkpoint 1 approval and test backward compatibility.

**Pass:** Synthetic direct-link and navigation tests cover new/old modules, shared placements, missing assets, empty catalog, offline cache, archive and reordered responses; browser desktop/mobile checks show no regression in bundled quizzes.

### 4. 12.4.b student V2 attempt UI — shared runtime, no new grading rules

**Do:** Use the same `MoraV2Attempt`/question rendering and marking contract as private preview. Pin the starting immutable version and source order. Support practice and exam behavior, matching selectors, exact numeric values, multi-select exact set, code display without execution, written text and post-answer self-assessment. Keep manual completion separate from automatic score. Route submit and timeout through the existing guarded completion behavior; full-paper mode must not inherit a prior question-count limit.

**Don't:** Copy the preview UI into a second grader, use renderer-owned save/check controls, reveal exam feedback early, count self-marked work in automatic percentages/leaderboards, execute uploaded code, infer missing matching pairs, or rewrite the old MCQ engine. Preview and student question/answer behavior must agree, even if surrounding controls differ.

**Pass:** The same synthetic pack behaves identically in private and student practice/exam on desktop/mobile. Test shuffle identity, timeout, double submit, pause/background timing, keyboard controls, missing image retry and all supported answer modes. Existing bundled MCQ tests still pass.

### 5. 12.4.b progress, history and guest/offline reconciliation

**Do:** Wire student V2 answers/sessions to the existing account-pinned receipt/outbox and versioned response contract. Apply the additive `20260925033628_v2_personal_progress.sql` on an **isolated** database first; any hosted migration needs backup and separate authorization before a client depends on it. Show structured answers in history/review/retry, keep manual-only attempts without an automatic percentage, and preserve older integer MCQ history. Retain failed or unacknowledged operations. Guest import retries must not duplicate a session or overwrite newer cloud answers.

**Don't:** Coerce V2 answers into legacy option indices, write client-derived correctness into trusted performance/leaderboard tables, assign ownerless legacy work to an account, drop pending work on logout, or call an unsuccessful save “synced.” Do not deploy a client that calls a missing hosted RPC.

**Pass:** Isolated DB and two-account browser checks cover interrupted/lost acknowledgements, concurrent enqueue, logout/login, guest partial import, newer cloud answers, all-manual attempts and unchanged legacy totals.

### 6. 12.4.b offline download and version switching

**Do:** Wire the verified published cache to a student download/open action. Confirm manifest, every pack, every required image and runtime dependency before marking ready. Keep the previous working version if download/update fails. Scope cached versions by backend project, account where appropriate, placement and entry; invalidate stale async results. Give a stable error and an explicit retry. Test cold offline startup and cross-origin responses in a real browser.

**Don't:** Cache error/404 HTML as the app shell, mark a module downloaded after only the manifest, replace an active attempt mid-quiz, expose a cached private draft, or rely on the synthetic in-memory test alone.

**Pass:** Browser network-off tests open a complete free published version, reject a partial update, preserve the old version and never lose an in-progress attempt. Existing bundled offline content still works.

### 7. 12.4.c V2 publication gate and ID reconciliation — last code checkpoint

The identity-registry foundation preserves legacy private reservations and
claims public IDs transactionally. Its SQL is hosted and 81 private-only IDs
were classified without deleting the old registrations; zero versions are
published. This does not authorize enabling the V2 gate. Recheck classification
and isolated migration tests before any further publication rollout.
Text, code, image, shared-stimulus and math/table single-choice scoped paper/unit capabilities,
plus text-only multi-select, now pass local synthetic publication flows. Code/image/stimulus/math-table/multi-select SQL and matching
Edge changes remain local; other V2 formats remain preview-only. This
does not replace desktop/mobile, offline, asset, role or hosted acceptance;
do not describe the full V2 gate as open or deploy the narrow gate alone.

**Do:** Review private-only question ID registrations separately from identities already published. Preserve published history and verify the local registry migration against the hosted preflight. Revalidate older drafts against the final V2 contract, including complete assets, supported answer formats, response persistence and delivery. Broaden the existing narrow capability only after each additional format passes acceptance. Keep explicit admin confirmation, revision conflict refusal, idempotent receipts and previous-version rollback. Test publication/rollback against the exact immutable version student delivery reads.

**Don't:** Flip the gate solely because preview works, delete or rewrite historical IDs, infer ambiguous old shuffled answers, auto-publish an upload, publish partially supported formats, or expose premium content. If a scored identity was already public and changed, stop and present migration/history options; do not reuse it silently.

**Pass:** Supported synthetic V2 publishes and reads correctly; incompatible/old drafts remain blocked; repeated publish is idempotent; conflicting admin edits fail; guests/students never read a draft; rollback restores the prior immutable version. Independent human review required before hosted enablement.

### 8. Rollout and acceptance — separately authorized operations

**Do:** Review exact-file commits and the complete automated + browser acceptance matrix. Verify which migrations are already hosted; back up the existing project. On approval, roll out additive DB support, compatible Edge delivery, client code, and **finally** the V2 capability gate. Test private upload, admin preview, explicit publication, student/guest read, offline, history and rollback on the hosted project. Record exact deployed revisions and a rollback path.

**Don't:** Run all historical SQL scripts, create a second hosted project, enable paid infrastructure, push/deploy without approval, or label local tests “live acceptance.” Do not open publication if any prior checkpoint is incomplete.

**Pass:** All role, version, progress and offline checks are observed against the deployed revisions. Academic correctness and real-paper review remain the user's manual responsibility.

## Handoff template after each checkpoint

```text
What I did: exact files, contract, commit hash (if committed), local/hosted status.
Tests: commands and results; browser actions and expected/observed behavior; skipped checks.
Deviations: none, or every approved adaptive change.
Escalations: none, or 2–3 options + recommendation; stop before structural changes.
Next checkpoint: name only; do not start it automatically.
```
