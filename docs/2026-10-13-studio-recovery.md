# Content Studio autosave and local project recovery — 2026-10-13

Approved next workflow batch, starting from clean tracked `main` at `93b9152`.
This does not renumber the roadmap, change Smart, or authorize hosted rollout.
Local assets v116 / shell v124; production remains v114 / shell v122.

## Behavior and boundaries

- Setup selection, unfinished full/chunk JSON, chunk analysis and its raw draft,
  validated chunk source text, merged JSON, crop asset IDs/dimensions/PNG blobs,
  PDF filename/page and zoom are saved after a 500ms debounce. Save now is explicit.
- Data lives in `mora-studio-workspaces-v1`, a separate IndexedDB database. Keys
  include backend project, administrator account and a random workspace ID.
  No existing student progress, session shape, auth or upload-receipt keys change.
- Local workspace recovery lists only the current admin's backend/account scope.
  **This is device-local, not encrypted or cloud backup.** Browser-profile users
  or code with same-origin access can read local device data. Use a trusted
  browser profile and delete local copies on shared devices. Clearing browser
  site data removes these copies. Preview/production origins have separate stores.
- Restore requires the current admin catalog. It resolves the existing placement
  and unit/paper, reparses chunks and merged JSON, and checks current schema/unit/
  paper metadata. It never trusts stored `valid` flags or recreates curriculum.
  Missing destinations or invalid merged content fail without deleting the saved
  copy or replacing current authoring data. Invalid chunk source remains editable.
- Restore enters Setup or Guided Cropping, not the public-release tab. Runtime
  controllers, PDF documents, object URLs, auth tokens, upload tickets, upload
  candidates/receipts and publication authority are not serialized. Existing upload
  UI is closed before recovery; private cloud drafts remain recoverable separately.
  No local recovery action uploads, publishes or resumes a server mutation.
- PDFs are not stored. Saved crops remain usable, with new object URLs after
  reload; reselect the PDF to crop more. A different filename requires confirmation
  when crops exist. Unsaved Curriculum create/rename forms are not recovered.
- A new destination forks the authoring workspace rather than deliberately
  overwriting the earlier saved project. Save as new workspace explicitly creates
  an independent copy. Deleting a local copy is confirmed, revision-checked and
  never touches cloud drafts, published content or student progress. Deleting the
  active copy pauses autosave so it is not immediately recreated.
- Transactions use revision checks. A competing window cannot silently overwrite
  newer saved data: autosave pauses; restore latest or save a separate copy.
  Storage failure does not claim success and keeps the previous committed copy.
  Save status stays visible outside the collapsible drawer, without rerendering
  typed text on every keystroke. Unconfirmed changes still warn before leaving.
- Limits are explicit: 64 MiB per local workspace, 100 chunk/analysis entries,
  200 crops, 2 MiB per raw JSON field/chunk and the existing 2 MiB/4096-pixel/16M
  pixel crop limits. Browser quota can be smaller. Failed saves do not evict other
  projects. Retry or use existing merged-JSON export; that export is not a crop
  backup. Abrupt shutdown can lose edits made before autosave commits; only a
  confirmed Saved locally status is evidence of a completed transaction.

## Verification

Synthetic-only Node tests exercise scoped persistence across store instances,
PNG blob recovery, stale writes/deletes, invalid limits, missing storage, raw JSON
autosave, restore/revalidation, mismatched destination, UI conflicts/new copies,
quota failures and account changes while a read is delayed. Existing Studio
upload/private-draft/publication tests continue to exercise the real UI/handler
against isolated synthetic SQL and in-memory storage.

The browser suite uses `/content-upload-test` with a synthetic PDF renderer and
actual canvas PNG cropping, real IndexedDB and reload. Desktop recovery and
390px touch-enabled mobile recovery check image decoding/new object URLs,
reselect-PDF behavior, confirmed local deletion and zero upload/curriculum POSTs.
The crop is created at desktop width before the mobile recovery check. The
mobile fixture hit existing crop-control/layout interference; this suite does
**not** certify mobile cropping or physical touch. That remains separate manual
acceptance, not hidden by a force-click or a claimed successful mobile crop.
No real question content or hosted writes enter these checks.

```powershell
node --test tests/studio-workspace.test.cjs tests/content-studio-ui.test.cjs
$env:MORA_TEST_PORT = '4199'
node tests/serve.cjs --content-upload
# Separate terminal; optionally pass the installed Playwright package path:
node tests/studio-workspace.browser.cjs
python -B tools/check_sync.py --base 93b9152 --reviewed --inventory --output .local-reports/sync-status.json
```

## Manual acceptance — one batch, local frontend

1. Reload `http://localhost:4173/admin`, apply the update if offered, then Content
   Studio. Select a destination and paste JSON without validating it. Wait for
   Saved locally, reload, expand Local workspace recovery and Restore: unfinished
   text and setup should return without any upload.
2. Validate/merge chunks, crop images, Save now and reload. Restore: expect the
   current schema/destination recheck, retained thumbnails, and a request to
   reselect the PDF if more cropping is needed. It must not resume publication.
3. Create another paper workspace, then Refresh saved workspaces. Confirm the
   earlier saved project remains available. Restore does not recreate units.
4. Open the same saved project in two windows, edit/save in one, then edit/save
   in the other. Expect conflict/paused autosave; Save as new retains both copies.
5. Switch accounts while loading/restoring; old-account labels/data must not appear.
   Use the same account on a different backend/origin: it must not reuse this slot.
6. Simulate unavailable/full storage: expect a failure notice, not a Saved claim.
   Do not close unconfirmed work. Delete local copy: confirm only local recovery
   disappears, current unsaved authoring stays in memory and cloud drafts remain.
7. Confirm existing private upload/recovery/publication still requires its own
   buttons, preview and confirmation. Student quizzes/progress and Smart are unchanged.

## Handoff

Deviations: PDF binaries and unsaved curriculum mutation forms are excluded;
recovery is device-local and unencrypted. Mobile recovery uses a desktop-created
synthetic crop; mobile crop interaction remains unverified.

Escalations: local frontend rollout and hosted acceptance are separate. If mobile
cropping is needed immediately, choose a scoped crop-layout repair (recommended)
or keep desktop cropping until that repair; do not broadly redesign Studio here.
Next planned workflow batch: unified release-readiness checklist. Smart discussion
stays deferred until after Stage 14 quiz release readiness.

## Crop-layout follow-up — 2026-10-13

The separately approved next-stage repair starts from `f8637d9`. Local assets
are now v117 / shell v125; production remains v114 / shell v122. This follow-up
supersedes the earlier desktop-created mobile recovery fixture limitation, not
the physical-device acceptance boundary.

- The PDF editor and 320px checklist retain the wide-screen two-pane layout.
  At 900px or narrower they stack. File, zoom, page and crop-assignment controls
  wrap; controls have 44px minimum heights. Assignment has an accessible label.
- Intrinsic sizing is bounded; long image IDs wrap in the checklist instead of
  making the document wider. Visual PDF zoom still uses its own scrollable pane.
  No auto-fit/resizing of the 2x render bitmap and no crop-coordinate changes.
- No changes to schema, curriculum, authoring storage, upload authority,
  publication, student progress, auth, Smart or theme styling outside the cropper.
- Regression evidence: a long synthetic image ID widened the old page to 1524px
  at a 1280px viewport. The updated browser suite verifies page-width containment,
  stacked/wide layout, actual canvas PNG creation, native touch drags at
  320/390/768px, desktop mouse drag at 1280px, 140x140 recovered PNG dimensions,
  visual zoom to 180% with the same 480px bitmap, internal horizontal scrolling,
  save/reload/revalidation/new object URLs and confirmed local deletion.
  No hosted requests or curriculum/upload writes; no browser script errors.
- Touch-tap limitation is explicit: raw CDP drag followed by an emulated tap
  produces pointer events but no click in the installed headless Edge, including
  a standalone button/canvas page without Studio and without preventDefault.
  The suite therefore uses **normal unforced mouse activation of Save Crop**
  after the native touch drag. It does not bypass hit testing, force-click,
  dispatch a fabricated click, or claim physical-phone tap acceptance. Cropper
  event behavior was not changed to accommodate this automation limitation.

Verification uses the verification skill's full-story boundary checks; a passing
layout screenshot alone was not treated as successful cropping or recovery.

One-batch manual check (local frontend, not deployed): open
`http://localhost:4173/admin` → Content Studio → choose Setup → validate image-
bearing V2 JSON → **4. Guided Cropping**. At desktop width expect two panes;
at phone/tablet width expect the checklist below the PDF. Choose a PDF, drag a
selection with a finger, tap Save Crop and inspect its thumbnail. Zoom in/out;
the PDF may scroll inside its pane, but controls/labels must stay on screen.
Save now, reload and Restore: the thumbnail should return and the PDF must be
reselected to crop more. Real-device finger taps and hosted frontend rollout
are still separate acceptance/actions. No backend deployment is needed here.

Next approved workflow direction remains the unified release-readiness checklist;
Smart review stays deferred until after Stage 14. No new numbered stage is added.

### Separate recovery gap discovered during this repair

Saving or removing a crop updates the checklist without scheduling the existing
workspace autosave. If the PDF-load save has already completed, the stored PNG
list can stay stale while the status still says Saved locally. A separate
synthetic desktop diagnostic waited for the PDF metadata save, created a crop,
then waited 750ms: IndexedDB contained **0 crops**. Explicit Save now changed it
to **1 crop**. Removing a crop has the same missing schedule call in source;
that removal case still needs a behavioral regression test.

This layout batch deliberately does not change authoring-save behavior. Before
readiness acceptance, choose either (1) approve the focused save/remove autosave
hook repair and delayed-crop/removal recovery tests (**recommended**, retaining
the existing store/keys/limits), or (2) temporarily use Save now after every crop
change and track this as unresolved. Do not treat the current recovery status as
proof that newly created/removed crops were automatically saved.

### Crop autosave follow-up — 2026-10-15

The separately scoped follow-up adds `scheduleWorkspace` after a PNG crop is
created and after a crop is removed. The existing 500 ms debounce, store, keys,
limits and conflict behavior are unchanged. The synthetic browser check waits
until PDF metadata is saved before cropping, then verifies both the created crop
and its removal persist through separate reload-and-Restore cycles without
pressing Save now. It ran at 1280, 768, 390 and 320 px; no upload or hosted
write occurred. Local assets are v118 / shell v126; production stays v114 /
shell v122. Physical-device taps and hosted rollout remain open.

Manual check (local only): open `http://localhost:4173/admin` → Content Studio
→ select Setup → validate image-bearing V2 JSON → **4. Guided Cropping**. Wait
for **Saved locally**, choose a PDF, drag a crop and press **Save Crop**. After
**Saved locally** returns, reload and use **Local workspace recovery → Restore**;
the crop thumbnail should return. Press **Remove**, wait for **Saved locally**,
reload and Restore again; the image should be **Pending** with no thumbnail.
Do not use Save now in this check. PDFs still require reselection after reload.
