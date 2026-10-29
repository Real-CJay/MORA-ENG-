# Historical release evidence through 2026-10-29

Historical evidence only. Old URLs, open gates and local-only statements describe
their recorded dates. Use [the active checklist](release-readiness-checklist.md)
and [roadmap](master-plan.md) for current work.

## Previous roadmap checkpoints

- **2026-10-29 integrated browser acceptance:** after the owner cleared old
  chat-specific browser denials, the exact protected v128 preview passed
  authenticated dashboard reload, enrolled-only semester navigation, published
  paper/unit menus, guest bundled/direct-route Back/Forward and two disposable
  student accounts' enrollment, opt-out, leave/rejoin, A → B → A isolation and
  student admin-route denial. The separate synthetic loopback fixture passed
  native failed-worker installation, retained shell/module, repaired activation
  and a new-page cached startup during controlled network failure. No app repair,
  publication or deployment occurred. Native results use synthetic dependencies
  and fixture version labels; they are not a phone or hosted upgrade/rollback
  pass. Existing accepted quiz checks and explicit deferrals remain intact;
  Stage 14 production rollout/recovery gates remain open. See
  [scope, evidence and remaining boundaries](#integrated-browser-acceptance--2026-10-29).

- **2026-10-28 connected core-framework integration (local):** two new synthetic
  regressions connect the actual semester/module clients, published loader/cache,
  quiz start/Finish, attempt controller, durable outbox and history/review helpers
  to the real migrations in isolated PostgreSQL. The complete student journey
  passes offline start/completion, A → B → A isolation, lost-acknowledgement retry,
  one cloud session, opt-out/leave/rejoin, shared placements and revision-aware
  rename with retained history. A second case refuses a delayed quiz load after
  an account switch. No application failure or runtime repair was established.
  The checker now includes these tests in enrollment-progress. This narrows the
  integration evidence gap without claiming browser/SSO/native-worker acceptance.
  Runtime stays v128 / shell v136; Januda remains deferred. See
  [journey, limits and verification](#connected-core-framework-journey--2026-10-28).

- **2026-10-28 owner deferred Januda until after the framework:** the owner will
  repair Januda Ayya AI later, after establishing the core quiz framework.
  The AI environment finding below is retained as deferred work, not a blocker
  for completing the core curriculum/enrollment/quiz/progress/offline framework.
  Do not configure secrets, activate providers, change AI UI or request AI setup
  while this deferral stands. Continue Stage 14 in complete framework work batches;
  preserve accepted checks, the phone-authoring deferral and the Mechanics hold.
  This does not approve a new deployment or declare remaining acceptance passed.

- **2026-10-28 production candidate prepared; Januda configuration decision:**
  exact reviewed runtime `33a9e69` (v128 / shell v136) now has a local production-
  target build using the existing project's production settings. All 228 static
  output files and the Node 24 handler match reviewed source bytes; the held
  Mechanics figures and private/dev files remain excluded. No deployment occurred.
  Non-decrypted environment metadata exposes a concrete pre-existing gap:
  Januda needs Supabase server settings and an AI provider key, while production
  lists only the older JWT secret. The unchanged handler returns 503 in a local
  synthetic missing-configuration reproduction without network requests. Stop at
  this environment boundary and obtain the owner's choice before secrets/provider
  activation or production release. Existing passed checks remain accepted; other
  Stage 14 integration/recovery gates stay scoped as recorded. See
  [candidate, recovery plan and decision](#production-candidate-and-environment-blocker--2026-10-28).

- **2026-10-28 Stage 14 consolidated acceptance:** the owner reaffirmed that the
  requested protected-v128 Pause/Resume, paused Finish, retained-answer and
  exactly-once history/reload checks had already passed. Record these as
  owner-reported acceptance; do not request them again without a relevant change
  or concrete failure. The owner requested larger work batches. Continue the
  existing Stage 14 as complete user-flow/release-readiness batches, preserving
  explicit deployment approval and existing content boundaries. Browser access
  was declined for both the protected preview and a new isolated local native
  worker check; neither is an agent-run browser pass. Phone authoring remains
  deferred and Mechanics 2019 held. See [one consolidated readiness record](#consolidated-stage-14-acceptance--2026-10-28).

- **2026-10-25 native V2 Pause/Resume controls (protected preview):** the owner approved
  exposing the native header control, locking answers/navigation while paused
  and retaining Finish. Practice/exam buttons now support pointer and native
  Enter/Space without shortcut interference; paused exams can finish from any
  question. Inputs and rebuilt self-assessment controls lock while paused.
  Synthetic desktop and 390/320 px browser checks passed. With separate explicit
  deployment approval, exact source `33a9e69`, assets v128 / shell v136, is now on
  protected preview `dpl_8nxKL8QN8nmJHCsCx9aka2QTuDEb`. All 57 deployed static
  checks and exact-origin CORS/metadata checks passed. Only the resulting delivery
  origin was added; prior origins, unrelated settings and protection are unchanged.
  Production remains v114 / shell v122. Hosted student/device acceptance remains
  separate; Stage 14 stays open. See [rollout and manual check](#native-pauseresume-preview-rollout--2026-10-25).

- **2026-10-25 paused V2 exam Finish repair (protected preview):** the owner approved finishing
  while paused with already captured answers. Finish no longer tries to rewrite
  locked input before completing. Captured/blank responses, paused elapsed time,
  active final-answer capture, repeat submission and resumed timeout have focused
  regressions; a synthetic browser check uses the actual renderer/timer/finish
  functions with local-only receipts. With explicit approval, source `eb96014`
  is now on protected preview `dpl_Hnud2Sirwgdg8cSq1H24ngkATSb9`, assets v127 /
  shell v135, with only its exact delivery origin added. All 57 static checks and
  CORS/metadata/protection checks passed; production remains v114 / shell v122.
  The 12 held recovered Mechanics figures remain excluded. V2 exam has no visible
  Pause control; exposing one needs a separate UI decision, and the controlled
  paused-Finish check is not a native deployed-UI pass. Stage 14 and the
  phone-authoring deferral remain open. See [rollout and manual check](#fixed-preview-rollout--2026-10-25).

- **2026-10-24 approved enrollment refinement (protected preview, SQL hosted):** owner-approved option A
  adds explicit semester membership, semester-first Browse Modules, personal
  My Semesters / My Modules, and an admin Auto-enroll toggle per appearance.
  Defaults are applied once on joining and remain removable. Existing canonical
  module selections and legacy/V2 progress are retained. Assets v126 / shell v134
  are now on an explicitly authorized protected preview of `a5f1406`; production
  remains v114 / shell v122. Twelve held Mechanics figures are excluded from the
  preview. Its additive migration was authorized and applied to the existing
  backend as `20261024074551`. Hosted join/duplicate/account/guest checks passed
  with test membership rolled back. No live defaults are enabled and no new
  curriculum or questions are added. This is enrollment maintenance before
  resuming Stage 14 acceptance, not a new stage or release signoff. See
  [behavior, checks and rollout](2026-10-24-semester-enrollment.md).

- **2026-10-24 Mechanics 2019 recovery (partial/local):** the owner-supplied
  scan provides 12 figures for 17 affected questions and verifies printed Q1–20.
  Draft copies also restore Q17–19's shared introduction/sign convention.
  Q12's figure is physically truncated in the scan and remains unresolved; Q16
  has a marked choice requiring owner review. No answers/IDs, original bank or
  runtime code changed, and no publication occurred. See
  [source recovery and remaining input](2026-10-24-mechanics-2019-recovery.md).
  The owner explicitly held the whole paper for later review and requested the
  next stage. Continue Stage 14 verification independently; this is not content
  clearance or authorization to skip any release gate.

- **2026-10-23 published source limit repaired (local):** review finding 4
  now uses the existing 100-source save/history boundary for practice, browse
  and retry. A 21-paper topic works normally; attempts retain their 5,000-question
  limit and original owning versions. Synthetic database, offline and desktop /
  phone-width browser checks cover the repair. Assets v125 / shell v133;
  no migration or deployment. Remaining real-content and Stage 14 hosted/device
  gates are open. See [repair and manual check](2026-10-23-published-source-limit.md).

- **2026-10-23 older-client compatibility (local):** owner-approved option 1
  moves additional topics from delivered questions into hash-verified optional
  manifest metadata. Current clients restore all memberships; frozen documented
  v114 clients open the same bytes with primary-unit behavior. Inline-only
  drafts remain private until repackaged. Assets v124 / shell v132 and upload
  validator are local only; no SQL migration. The 20-source limit and real-paper
  gates remain open. See [contract, checks and rollout order](2026-10-23-v2-old-client-compatibility.md).

- **2026-10-23 V2 topic reconciliation (local):** review findings 1–2 are
  repaired: combined views reconcile only unit metadata, and menus/progress
  filter matching copies before deduplication using catalog source order.
  Original owning versions and strict content/asset conflict checks remain.
  Assets v123 / shell v131; no deployment or real publication. Old-client rollout,
  the 20-source limit and paper migration gates remain open. See
  [repair and manual check](2026-10-23-v2-topic-reconciliation.md).

- **2026-10-23 V2 multi-unit membership (local):** owner-approved `unitKeys`
  retains one primary unit, canonical question ID and owning version while
  allowing a question in both topics. Studio/upload validation checks every
  referenced unit; published counts, practice and offline metadata use the
  unique union. No SQL or progress-key change is needed. The 379 classified
  paper questions now have local V2 candidates, including all three dual-topic
  Maths questions once. Assets v122 / shell v130 and the matching Edge validator
  are local only. Missing Mechanics figures, source/presentation review,
  bundled identity/history cutover and coordinated rollout remain open; Stage
  14 is not complete. See [contract and acceptance](2026-10-23-v2-multi-unit-membership.md).

- **2026-10-21 Stage 13.4 progress preservation verified locally:** integrated
  synthetic database/client checks confirm legacy/V2 history, counters, sessions,
  receipts and original attempt versions survive unenrollment/re-enrollment,
  renaming, shared placements and archive. Desktop/mobile browser checks also
  retain pending progress through account switch and real reload using native
  IndexedDB. No runtime or schema fix was needed; assets remain v121 / shell v129.
  Stage 14 is the next roadmap unit. Signed-in hosted browser persistence,
  device/offline acceptance and frontend rollout remain open release gates.
  See [Stage 13.4 evidence and manual checks](stage-13-4-progress-preservation.md).

- **2026-10-21 enrollment database migration applied:** with explicit user
  authorization, the Stage 13.2 source migration was applied to the existing
  backend as `20261021144623`. Hosted schema/grants, rollback-only ownership and
  duplicate checks, REST endpoint permission denial and unchanged security
  advisors were verified. No test enrollments were retained. Local assets v121 /
  shell v129 can now use that backend; the frontend remains undeployed.
  Authenticated browser persistence remains open; Stage 13.4 is locally verified
  as recorded above. See
  [migration evidence and check now](2026-10-21-enrollment-migration.md).

- **2026-10-21 Stage 13.3 enrolled-module dashboard (local):** `/dashboard`
  lists only the current account's enrolled published modules, deduplicates
  shared modules with explicit location links, and offers catalog/sign-in
  prompts or distinct loading/error states. It uses the existing enrollment
  service without changing progress or schema. Assets v121 / shell v129 are
  local only. The Stage 13.2 hosted migration is now applied as recorded above;
  frontend rollout and hosted progress acceptance remain open. See
  [Stage 13.3 checks](stage-13-3-enrolled-dashboard.md).

- **2026-10-21 Stage 13.2 module enrollment (local):** account-owned selection
  uses one record per stable module ID, with database duplicate protection and
  published-only insertion. The catalog now offers Enroll/Unenroll and prompts
  guests to sign in. The additive migration and assets v120 / shell v128 were
  originally local only; hosted SQL is now applied as recorded above, while
  frontend rollout remains separate. Stages 13.3–13.4 are locally completed;
  hosted browser acceptance remains open. See
  [Stage 13.2 checks](stage-13-2-enrollment.md).

- **2026-10-15 Stage 13.1 enrollment catalog (local):** `/catalog` provides
  department-first browsing across published Semesters 2–8, with optional
  semester and stream filters. Stable department and stream identities join
  renamed placements, and module cards use the existing curriculum route.
  It is read-only: enroll/unenroll (13.2), the enrolled-only dashboard (13.3)
  and progress preservation acceptance (13.4) remain open. Assets v119 / shell
  v127 are local only; the last documented production frontend remains v114 /
  shell v122. See [Stage 13.1 checks](stage-13-1-enrollment-catalog.md).

- **2026-10-15 unified release-readiness checklist (local planning):**
  [one consolidated checklist](release-readiness-checklist.md) now tracks the
  exact candidate, Stage 12 acceptance, Stage 13 enrollment dependency, Stage 14
  quiz/offline/content gates and separately authorized hosted rollout. It records
  existing evidence without claiming Stage 14 completion or changing app/backend
  behavior. Enrollment implementation and hosted authenticated/offline/rollback
  acceptance remain open. Smart remains deferred until after Stage 14.

- **2026-10-15 scoped Studio crop autosave repair (local):** saving or removing
  a crop now schedules the existing workspace autosave. Synthetic browser checks
  wait for the PDF metadata save, then verify crop creation and removal each
  survive reload without pressing Save now. The storage shape, account/project
  scope and upload/publication behavior are unchanged. Assets v118 / shell v126
  are local only; production remains v114 / shell v122. See the
  [crop autosave follow-up](2026-10-13-studio-recovery.md#crop-autosave-follow-up--2026-10-15).
  Next workflow work is the unified release-readiness checklist; hosted rollout,
  physical-device and authenticated/offline acceptance remain separate.

- **2026-10-13 scoped mobile crop-layout repair (local):** Guided Cropping
  keeps the PDF and checklist side by side on wide screens and stacks them at
  900px or narrower. File/page/zoom/assignment controls wrap, long image IDs no
  longer widen the page, and PDF zoom scrolls only inside its pane. Existing
  2x bitmap resolution, crop coordinates, upload/save contracts and Smart remain
  unchanged. Synthetic browser checks now create crops at 320/390/768/1280px,
  rather than creating them on desktop before resizing for recovery. Native
  touch drags pass; Save uses normal unforced mouse activation because Edge's
  emulated post-drag tap fails on an independent minimal page too. Real-phone
  taps remain manual acceptance. Assets v117 / shell v125 are local only;
  production remains v114 / shell v122. See the
  [crop-layout follow-up and one-batch check](2026-10-13-studio-recovery.md#crop-layout-follow-up--2026-10-13).
  Next scoped workflow work remains the unified release-readiness checklist.
  No hosted rollout, push, backend change or broad Studio/theme redesign.
  A separate diagnostic found missing autosave triggers after crop save/remove;
  explicit Save now works. Before readiness acceptance, recommend a separately
  approved focused trigger/test repair; alternatively require Save now after
  each crop change and keep this gap open. It is not silently included here.

- **2026-10-13 Studio autosave/project recovery (local):** authoring work now
  has a separate account/backend-scoped IndexedDB store. Setup, pasted JSON,
  chunk analysis/chunks, merged JSON and PNG crops can be saved and explicitly
  restored after reload; restored content is revalidated against current
  curriculum and schema. PDFs must be reselected. Conflicts pause autosave and
  offer a new copy; failed writes retain the previous snapshot. No student
  progress/auth/upload receipt storage was changed and nothing auto-publishes.
  Assets v116 / shell v124 remain local; production stays v114 / shell v122.
  See [recovery limits and batch acceptance](2026-10-13-studio-recovery.md).
  Next scoped workflow work is the unified release-readiness checklist; current
  frontend rollout and hosted acceptance require separate authorization.

- **2026-10-13 Smart behavior deferred by the user:** leave both bundled and
  V2 Smart unchanged while finishing the quiz. Revisit the intended behavior
  after **Stage 14 — Quiz release readiness**, before beginning the later mobile
  work; this is a follow-up checkpoint, not a renumbered/new stage. Review unseen/
  wrong mixing, repeated-miss weighting, the legacy unseen-first startup filter,
  its all-correct zero-weight fallback, manual exclusion and version-safe history.
  Agree on behavior and any counter/history changes before implementation.
  Next scoped workflow work remains Studio autosave/project recovery, then the
  unified release-readiness checklist. Local v115 parity rollout and remaining
  authenticated/offline acceptance are separate gates, not automatic deployments.

- **2026-10-12 published practice setup parity (local):** the user's “full
  parity” request adds unit chips, bulk selection, version-aware answered counts,
  Standard/Weak Areas/Smart, count presets/custom counts, read-only unit browsing,
  source downloads, and the existing practice/exam/timer chooser to database-only
  published modules. New curriculum/Studio entries inherit this automatically.
  Bundled menus and progress contracts stay unchanged. V2 Smart uses latest
  wrong/unseen status; the legacy repeated-miss counter is not available for V2.
  Offline/unavailable history is explicitly unknown, not invented unseen progress.
  Assets v115 / shell v123 are local only; production remains v114 / shell v122.
  See [scope, tests and one-batch manual acceptance](2026-10-12-published-practice-parity.md).
  This approved parity batch precedes the separately scoped Studio autosave work;
  it does not authorize another deployment, new performance schema or push.

- **2026-10-12 frontend rollout complete:** approved frontend commit `99b65ed`
  was staged on the existing Vercel project and that exact production build was
  promoted to `https://mora-eng.vercel.app`. Assets v114 / shell v122 include
  touch cropping and the automatic colour-coded published menus. All 26
  compatibility suites, synthetic desktop/mobile attempt checks, deployed asset
  integrity/direct routes, production-origin access checks and read-only hosted
  guest menus passed. No SQL, Edge deployment, real paper mutation or Git push.
  Physical touch cropping, authenticated account/offline/rollback acceptance
  remain distinct; this does not declare all Stage 12.4 acceptance complete.
  See [rollout evidence and remaining work](2026-10-12-frontend-rollout.md).
  Recommended next workflow repair: scoped Studio autosave/project recovery,
  followed by a unified release-readiness checklist. These still need their own
  implementation scope; no autosave or new storage contract was added here.

- **2026-10-12 published-module menu parity (now deployed):** database-only V2 modules
  now use full-paper/unit-wise → past/target → normal/hard → year/unit menus.
  Published papers automatically supply unit-wise views using their existing
  question IDs and source versions; target categories use only explicit banks.
  Colour-coded icon/cards now follow the existing module, paper and target
  accents automatically for future entries as well; quiz/save behavior is unchanged.
  Existing bundled menus remain unchanged. Assets v114 / shell v122 are now
  deployed through the approved rollout above; see
  [implementation and batch checks](2026-10-12-published-menus.md).

The older dated entries below are historical checkpoints, not the current live
state. In particular, earlier "local only" and "zero public versions" statements
must not be used to undo the completed rollout or the user's published paper.

- **2026-10-10 touch crop repair (local):** Studio Guided Cropping now uses
  captured pointer events for touch, pen and mouse. Only the PDF canvas disables
  native touch scrolling; zoom-scaled selection stays inside image boundaries.
  Interrupted drags discard the selection. No backend or content changes.
  Frontend assets v112 / shell v120 require a separately authorized deployment.

- **2026-10-08 Studio draft management and folder workflow (local):** private
  drafts use a collapsible list with Hide/Restore and confirmed permanent deletion.
  Published versions cannot be deleted. Cleanup waits 75 seconds for existing
  upload tickets to expire, retains a tombstone, and is explicitly retryable.
  Setup shows publication readiness and can publish existing curriculum folders
  through revision-checked writes; content publication remains separate.
  Studio and Curriculum already share the same unit/paper records. The live CS
  placement, units 1–11 and 2024 paper exist; no duplicate records were created.
  Recovery is already hosted and the latest corrected private draft is eligible;
  its destination folders still need publication. This new management migration,
  Edge update and frontend changes require a separate authorized rollout.

- **2026-10-04 private-draft recovery (local only):** the production release UI
  is present, but the existing CS V2 drafts report `publicationEligible=false`
  and no public version exists. A scoped service-only draft-list migration,
  safe validation reason codes, and an admin **Find existing private drafts →
  Select and recheck** path are being verified locally. Recheck uses the exact
  immutable uploaded copy; it does not require rebuilding JSON or upload a new
  draft. The migration, Edge function and frontend are **not deployed** by this
  local unit. An ineligible frozen draft stays private; any required content
  correction will need a new validated version, not a weakened publication gate.

- **2026-10-03 Stage 12.4 staged rollout:** the seven additive V2 format-
  capability migrations are applied to the existing Supabase project. Its
  uploader and restricted delivery functions are active, and a frontend
  preview of `0f1bcb7` is ready at
  `https://mora-m5sdanazy-januparansindu-6726s-projects.vercel.app`.
  A pre-rollout database archive is stored outside Git. The user previously
  confirmed private upload on the older preview, but authenticated upload,
  student, offline, role and rollback acceptance on this new preview remain
  open. No V2 entry is public; the server/client public switches stay off.
  Next sequence approved on 2026-10-03: smooth question/answer transitions,
  complete V2 public-release acceptance and rollout, then check light mode as
  a separate visual pass. The transition repair is local until separately
  deployed; it does not itself enable publication.
  See [runtime and rollout](stage-12-4-runtime.md).

- **2026-10-03 local release candidate:** the transition-stutter fix is
  committed as `9764493`. The reviewed free-V2 publication switch is enabled
  in local client and upload-function entrypoints; the reusable handler still
  defaults off. Synthetic publication/delivery/attempt tests pass, but this
  switch is not yet hosted and no private draft was automatically published.
  Apply the Edge/frontend rollout separately, then verify a reviewed draft on
  the exact deployment before calling public V2 acceptance complete. Light
  mode remains the next separate pass.

- **2026-10-03 rollout checkpoint:** the reviewed upload function is hosted and
  the candidate frontend is at
  `https://mora-jkgfizad7-januparansindu-6726s-projects.vercel.app`.
  Fresh `/admin` and `/quiz/math` links load after correcting Vercel's
  `cleanUrls` rewrite destination; missing assets still return 404. Exact
  upload/delivery CORS preflights pass for this preview. It is not yet the
  production alias. No hosted V2 content has been published automatically;
  authenticated admin, student and offline checks on this candidate are open.

- **2026-10-03 production capability:** the corrected preview was promoted to
  the existing `https://mora-eng.vercel.app` project. The new client and
  service-worker versions, fresh direct routes, and upload/delivery origin
  preflights pass. The database still has zero published V2 versions. The
  first reviewed real draft must be explicitly published by an admin and
  checked as a student/guest, including offline and rollback behavior, before
  Stage 12.4 is called fully accepted. Do the light-mode pass afterward.

- **2026-09-24 Studio integration repair:** local 12.3.c–d repair reconciles
  strict private V2 validation, semester/entry ownership, receipt-based retries,
  verified private preview, Setup creation/renaming of units and past papers,
  direct full-V2 JSON import to cropping,
  and the separate live-MCQ publication gate. See
  [current repair, manual checks and rollout](content-studio-repair.md).
  Hosted review on 2026-09-23 confirmed Edge function v4 and the earlier
  curriculum/content/publication migrations exist. The scoped migration and
  matching Edge function v6 are now deployed on the existing project; the
  frontend is local only. A tiny synthetic hosted private upload and verified
  preview passed on 2026-09-24; hosted boundary/stress checks remain open.
  Older “nothing activated” statements below describe historical units, not
  the current live state. Stage 12.4 remains separate.

- Approved units/papers database foundation (2026-09-20): additive migration
  and synthetic permission/compatibility coverage implemented locally. Separate
  placement-owned units and papers preserve numeric unit keys and string paper keys,
  so one shared module can have different content in each semester/location;
  no question/progress changes or automatic real-content backfill. See
  [contract and checks](curriculum-content-metadata.md). The follow-on
  [Admin controls and Studio selectors](curriculum-content-ui.md) are implemented
  locally. The foundation migrations were recorded live on 2026-09-21;
  hosted acceptance and the new scoped-publication repair remain pending.
  This is a scoped prerequisite, not a renumbered stage.

- Department-owned modules (2026-09-21): [shared versus department ownership](department-owned-modules.md)
  is implemented locally. Admins can create a module inside a department; one
  shared department identity constrains it across semesters while shared modules
  remain reusable everywhere. Module plus first placement creation is atomic.
  The migration is recorded live; hosted acceptance remains pending.

- Stage 12.3.a: [content/asset contract](stage-12-3-content-contract.md) approved
  on 2026-09-16. Limits, immutable identity rules, private staging,
  publication and synthetic acceptance are specified, not implemented. No live
  upload support or delivery change. 12.3.b private transport is implemented
  locally; 12.3.c validation/upload UI repair is locally implemented, including
  atomic freeze, strict manifests/MCQs, image preflight/decode, global identity
  checks, recoverable receipts and server-backed unsaved previews. See
  [historical checks](stage-12-3-uploads.md). Publication support exists locally
  and in the reviewed hosted function/SQL, but Studio integration required the
  linked repair above. Student delivery and hosted acceptance remain pending.

- Baseline: main at `8686330`, including repairs `1573184`, `04ff920`, `f3dd264`.
- 7.0C: closed for the approved local audit/repair scope; see [closeout](stage-7-0c-closeout.md).
- Stage 8: implemented locally; see [sample bank and verification boundary](sample-bank-contract.md).
- Stage 9, including approved extensions 9.5–9.7: implemented locally; see [explorer and manual checks](stage-9-sample-explorer.md).
- Stage 10: scoped chat-controls pilot and approved minimize/mobile-split fixes implemented locally; see [dependencies and checks](stage-10-decomposition.md).
- Stage 11: implemented; curriculum migration applied to the existing live backend on 2026-09-14 to repair missing RPCs. See [verification and migration mapping](stage-11-curriculum.md). Frontend deployment remains separate.
- Stage 12.1: implemented locally; see [curriculum administration and checks](stage-12-1-curriculum-admin.md). No production migration or deployment performed.
- Legacy security repair: applied to the existing backend; user reports the supplied manual checks passed on 2026-09-15. Local icon fix and verification are recorded in [repair handoff](legacy-security-repair.md).
- Tutorial redirect maintenance: committed locally; manual first-visit acceptance pending (see below).
- Stage 12.2: implemented with shared identities, explicit semester linking, placements, ordering and publication/archive controls. Its migration and the missing admin guest-statistics RPC were applied live with authorization on 2026-09-16. See [contract and rollout](stage-12-2-curriculum.md). No frontend deployment performed in that repair. Next: 12.3 after content-storage/cost decisions. Remaining Stage 12 parts and Stages 13-19 remain unimplemented.
- Approved pre-Stage-10 maintenance: [tool compatibility checks and file inventory](tool-sync.md).
  This supports stage verification; it does not add or renumber a product stage.
- Production client revision and full hosted/device acceptance remain unverified.
- Manual CS preparation continues independently; Mechanics figures are excluded.
- Approved post-12.2 UI repair: clearer appearance/shared-module actions, human-readable
  locations, hidden technical IDs and responsive editor implemented locally. No
  database or deletion changes; see the Stage 12.2 handoff for manual checks.
- Each stage remains a separate verified unit. Production SQL, deployment,
  spending, commits and pushes require separate authorization.


# Unified quiz release-readiness checklist — 2026-10-15

This is a checklist for the existing Stage 12 acceptance work, Stage 13 and
Stage 14. It adds no stage, app behavior, curriculum data or deployment approval.
Use synthetic content for agent-run checks. Academic review of real questions,
answers and figures belongs to the owner; do not copy that content into reports.

## Evidence baseline

### Latest staging record — 2026-10-29

This updates the older preview/preparation entries below without replacing their
version-specific evidence. Runtime `33a9e69` (v128 / shell v136) was staged as
`dpl_7cz4Qw3rAXFhM2dcNjWJ8RqVA7aW` at
https://mora-ey97y0lcf-januparansindu-6726s-projects.vercel.app .
All 33 mapped compatibility suites passed at evidence commit `3420a5b`; 57
deployed file/route/exclusion checks passed for that exact staged package.
Only its exact delivery origin was added; prior origins and unrelated secret
digests were preserved. Anonymous staging requests retain Vercel protection.

Despite skip-domain staging, the secondary project alias was assigned to the
candidate. With explicit owner approval it was restored to the previous
`dpl_Cwc3t8sh1fLmnGhY1EyVsbtX2M2M`. Both named public addresses serve v114;
the candidate's actual assigned-alias list is empty. Deployment metadata's
historical alias field is not proof of current routing. No full-project rollback
or public promotion was performed.

The staged disposable student passed enrollment/reload and published CS menus.
The saved source and real staged shell survived a controlled desktop offline
page reload; single-unit selection and reconnect/progress recovery passed.
Networking was restored. This is not a physical-phone upgrade or browser-restart
test. No real question was opened or completed in this batch. Previously accepted
owner quiz/history and phone results retain their original scope.

Evidence: ignored `.local-reports/stage14-production-33a9e69-2026-10-28/`
contains `staged-http-results.json`, `alias-restoration-verification.json`,
`delivery-verification.json` and `release-domain-preflights.json`;
`.local-reports/staged-offline-network-2026-10-29.json` records offline evidence.

Remaining: the secondary origin
`https://mora-eng-januparansindu-6726s-projects.vercel.app` returned delivery 403;
the canonical public and staged origins passed. Adding the secondary origin or
redirecting that address requires a separate scoped decision. Do not promote
the candidate under this inspection/repair authorization.

Local weakness repair: show loading/unavailable membership instead of a false
zero count during initial authentication, enrollment loading or an enrollment
error. Check on a local server with a signed-in account and slow networking:
Home → My Semesters must show Loading, then the real count; a confirmed empty
account may show zero. The staged URL remains unchanged until another approved
package rollout. Januda UI changes remain deferred alongside its repair.

- **2026-10-28 connected framework integration passed locally:** actual clients
  and quiz start/Finish now run together against real isolated migration SQL,
  with synthetic publication, account isolation, offline completion, lost cloud
  acknowledgement, receipt replay and history preservation. Two focused tests
  passed and are permanently part of enrollment-progress compatibility coverage.
  This is connected client/database evidence, not a browser or hosted/device pass.
  See [full journey and remaining boundaries](#connected-core-framework-journey--2026-10-28).

- **2026-10-28 owner decision: Januda deferred until the framework is established.**
  The owner will repair the AI later. Treat the environment finding below as
  deferred AI work, not an automatic blocker for core quiz-framework readiness.
  No server-secret/provider/AI-UI change is authorized. Continue curriculum,
  semester/module enrollment, content delivery, attempts, progress and offline
  recovery as consolidated Stage 14 batches. Existing accepted checks stay passed;
  the remaining integration/recovery and explicit deployment gates remain real.

- **2026-10-28 production preparation found an environment blocker:** the reviewed
  v128 runtime builds locally with production project settings, and all 228 static
  outputs plus the Node 24 handler match their source hashes. The production
  Januda environment lacks the handler's required Supabase connection settings
  and provider credentials; a local synthetic reproduction returns 503 before any
  network call. This predates v128. No deployment or secret change occurred.
  See [complete candidate and recovery decision](#production-candidate-and-environment-blocker--2026-10-28).

- **2026-10-28 owner acceptance reaffirmed:** the owner said the requested four
  protected-preview checks had already passed: Pause locks/freezes, Resume retains
  question/answers, paused Finish reaches results, and the attempt remains exactly
  once in history after reloads. Accept this as owner-reported evidence for the
  requested v128 preview, not a fresh agent/device run. Do not ask for these again
  without a relevant runtime change or reported failure. The owner requested
  larger batches; see [consolidated remaining work](#consolidated-stage-14-acceptance--2026-10-28).

- **2026-10-25 native Pause/Resume preview deployed with separate approval:**
  [protected v128 / shell v136 preview](https://mora-iip9rmrbm-januparansindu-6726s-projects.vercel.app),
  deployment `dpl_8nxKL8QN8nmJHCsCx9aka2QTuDEb`, runtime source `33a9e69`.
  All 57 deployed static checks and exact-origin delivery checks passed. Protection,
  previous origins, unrelated settings and the production v114 deployment are
  unchanged. This supersedes the candidate-location notes below; their local,
  hosted and owner/device results remain scoped to their named versions.
  See [rollout and manual check](#native-pauseresume-preview-rollout--2026-10-25).

- **2026-10-25 native Pause/Resume (local only):** the owner approved the V2
  header control with paused answer/navigation locks and usable Finish. The
  implementation and synthetic browser checks below address the visible-control
  gap locally at v128 / shell v136. The deployed v127 preview does not include
  this UI. No further deployment is authorized by the local implementation reply.
  See [native controls evidence](#native-v2-pauseresume-controls--2026-10-25).

- **2026-10-25 fixed preview deployed with explicit approval:**
  [protected v127 / shell v135 preview](https://mora-2hrmufihu-januparansindu-6726s-projects.vercel.app),
  deployment `dpl_Hnud2Sirwgdg8cSq1H24ngkATSb9`, exact runtime source `eb96014`.
  All 57 deployed asset/route/exclusion checks and exact-origin delivery checks
  passed. Existing origins, unrelated settings and deployment protection are
  unchanged. Production remains on its previous v114 / shell v122 deployment.
  This supersedes the older candidate-location notes below, not their scoped
  historical evidence. See [rollout record](#fixed-preview-rollout--2026-10-25).

- **2026-10-25 paused exam repair (local):** owner-approved Finish while paused
  now uses responses already captured before pausing. Local assets are v127 /
  shell v135. The existing protected preview is still v126 / shell v134 and
  does not contain this fix. See [repair evidence below](#paused-v2-exam-finish-repair--2026-10-25).

- **2026-10-25 acceptance update:** owner-reported checks on the protected v126 /
  shell v134 preview passed cold offline Computer Science paper/unit menus and
  offline attempt completion followed by one history entry after reconnect and
  two reloads. Controlled local source/shell failure checks retained the previous
  copy; the shell lifecycle was modeled, not exercised on a physical device.
  The owner explicitly deferred phone Studio authoring on 2026-10-25. Mark it
  **deferred, not tested** and do not request it again unless the owner resumes
  phone authoring. This does not certify that feature or complete Stage 14. See
  [dated acceptance and deferral](2026-10-24-semester-enrollment.md).

- Owner-approved semester enrollment refinement has a protected preview at assets v126 / shell
  v134: explicit semesters, optional/removable automatic module defaults and
  personal navigation (implementation commit `fe1c4b9`). Its additive migration
  is hosted as `20261024074551`; hosted join/duplicate/account/guest checks passed
  with membership changes rolled back. Live defaults remain off. Recheck Stage
  13/14 signed-in navigation/device gates on this new candidate. The owner
  approved the runtime subset preview and its exact delivery origin; production
  remains v114. Held Mechanics figures are excluded. Local two-student A → B → A
  selection isolation passed, but does not certify the protected hosted browser
  or physical device. See
  [enrollment refinement](2026-10-24-semester-enrollment.md). The earlier local
  mobile automation timeout remains an inconclusive historical run; the later
  owner-reported preview checks supply the separately scoped phone evidence above.

- Mechanics 2019 has a partial local source recovery: 12 figures restored for
  17 questions; printed Q1–20 verified and draft shared context restored.
  Q12 is truncated in the supplied scan, and Q16 retains a marked choice.
  Publication/content review gates remain open. See
  [recovery record](2026-10-24-mechanics-2019-recovery.md).
  Owner instruction on 2026-10-24: keep the whole paper flagged for later review
  while independent Stage 14 verification proceeds. It remains uncleared for
  publication; Q12 and Q16 are explicitly open.

- Local review finding 4 aligns published practice/browse/history retry with
  the existing 100-source boundary. A 21-paper unit and 100-source save/review
  regressions pass; attempts still allow at most 5,000 questions. Assets v125 /
  shell v133. Hosted/device acceptance and real-content migration remain open.
  See [source limit repair and manual check](2026-10-23-published-source-limit.md).

- Local review finding 3 uses verified manifest topic metadata so the documented
  v114 client can open the same bytes and keep primary-unit behavior. Current
  clients restore all topics; inline-only drafts cannot publish. Assets v124 /
  shell v132 and upload validator are local; deployment and installed-device
  acceptance remain open. See [compatibility and rollout order](2026-10-23-v2-old-client-compatibility.md).

- Local review findings 1–2 have topic reconciliation and consistent filtered
  counts/progress (assets v123 / shell v131). Differing-topic copies are covered
  in synthetic desktop/mobile browser acceptance. Hosted rollout / installed-device
  acceptance and the 20-source practice limit remain open. See
  [repair rules and manual check](2026-10-23-v2-topic-reconciliation.md).

- Local V2 multi-unit support adds optional `unitKeys`, with one primary unit,
  canonical ID/version and unique combined selection (assets v122 / shell v130).
  The owner resolved all classification groups; 379 question candidates have
  382 memberships. These are not published or imported. Missing Mechanics
  figures, source/presentation review, bundled identity/history compatibility
  and coordinated frontend/Edge rollout remain open. See
  [multi-unit contract and manual checks](2026-10-23-v2-multi-unit-membership.md).
- The latest app-code commit before this checklist is `1918e19` (assets v118 /
  shell v126). The latest batches add
  published practice setup parity, Studio recovery, responsive cropping and crop
  autosave. They are committed locally, not deployed.
- The last documented production frontend rollout is `99b65ed` (assets v114 /
  shell v122) at `https://mora-eng.vercel.app`. It passed static integrity,
  direct-route, origin and read-only guest-menu checks on 2026-10-12. Recheck
  the exact live revision before hosted acceptance; this checklist does not
  assert that the alias is still on that revision.
- The local crop autosave batch passed four synthetic browser widths and the
  compatibility checker passed 26 suites. Those results do not certify a
  physical phone, hosted account persistence or offline use.
- Stages 13.1–13.3 have a local catalog, account-owned Enroll/Unenroll controls,
  and enrolled-module dashboard (assets v121 / shell v129). The Stage 13.2
  migration is now hosted as `20261021144623`; role/duplicate checks passed with
  test mutations rolled back. Stage 13.4 now has integrated synthetic database,
  client and native-browser-storage verification. Frontend rollout and
  authenticated browser/device acceptance remain open. Stage 14 requires those
  gates and cannot be marked complete from this evidence.
- The Smart behavior discussion remains deferred until **after** Stage 14.
  Existing bundled/V2 selection rules stay unchanged during this checklist.

## Gates to close before declaring Stage 14 complete

Status values: **documented local**, **documented hosted**, **open**, **deferred**.
A deferred check is not a pass. A previous
check proves only the revision and environment named in its evidence record.

| Gate | Current evidence | Required acceptance |
| --- | --- | --- |
| Candidate identity and regression | Protected preview `dpl_8nxKL8QN8nmJHCsCx9aka2QTuDEb` uses runtime source `33a9e69`, v128 / shell v136, including native Pause/Resume controls. Source regression and 57 deployed static checks passed; earlier browser/phone reports remain scoped to their named environments. | Record the exact candidate commit, asset/shell versions, syntax/diff results and fresh compatibility report before a further rollout. Resolve every failed, REVIEW NEEDED or UNMAPPED result. |
| Dynamic curriculum and routes | Exact protected v128 preview passed published CS paper/unit menus, unavailable target/unit states, enrolled-only semester navigation, guest bundled direct links and browser Back/Forward on 2026-10-29. Shared/renamed/archived/stale-response cases retain their existing synthetic evidence; only Semester 1 is currently published. | Keep synthetic topology/race evidence distinct from the live published topology. Do not create live semesters, archived entries or duplicate banks merely to exercise fixtures. Any further live topology rollout needs applicable same-candidate acceptance. |
| Stage 13 enrollment | Hosted migrations remain `20261021144623` and `20261024074551`. On the exact protected v128 preview, two new disposable students passed empty dashboard, join/enroll, reload, opt-out, leave/rejoin, one canonical module card and A → B → A isolation on 2026-10-29. | Preserve these signed-in browser results and the existing database duplicate/RLS/default/shared/progress regressions. No live auto-enroll defaults were enabled; default application remains synthetic/hosted rollback-only evidence, not a newly exercised live setting. |
| Existing and V2 quiz flows | Owner reaffirmed on 2026-10-28 that the requested v128 Pause/Resume, paused Finish, retained answers and exactly-once history/reload checks had passed. Earlier synthetic menu/progress, timer, retry and completion evidence remains scoped as recorded below. | Preserve accepted checks; do not repeat them without a relevant change or failure. Consolidate any remaining bundled/mixed-unit/order/feedback acceptance into one user-flow batch. Smart redesign stays deferred. |
| Account saves and permissions | Owner-reported v128 completion/history persistence remains accepted. Protected-v128 browser checks on 2026-10-29 confirm student `/admin` denial, empty new-student history and isolated enrollment after account switching. Receipt, RLS and lost-acknowledgement cases retain their connected database/client evidence. | No new completed attempt was created in this browser batch. Do not describe empty history as another exactly-once save test or request the owner's accepted quiz checks again. |
| Offline and update resilience | Owner phone offline menus/queued sync results remain accepted at their recorded revision. On 2026-10-29, the actual worker handlers passed native desktop-browser failed install, retained cache, repaired activation and new-page cached startup in a synthetic loopback fixture. | This closes the local native lifecycle gap. Physical-phone upgrade, deployed lifecycle and actual production rollback remain separate; selected-unit/missing-asset/retry regressions retain their recorded scope. Do not equate the synthetic shell/dependencies with the complete deployed app shell. |
| Studio authoring and publication | Local recovery/crop tests; hosted uploader/delivery exist and one paper was documented public. Phone authoring is deferred by the owner on 2026-10-25, not passed. | Resume physical touch crop/Save/zoom/autosave/restore/remove/PDF-reselection checks only if requested. If integrating additional reviewed content, separately approve and verify admin preview, explicit publish, guest/student delivery, revision conflict refusal and rollback to the prior immutable version. Do not publish or alter real content merely to complete this checklist. |
| Real content | CS publication is documented; academic correctness is outside agent testing. | Owner reviews the exact live paper, answer keys, figures, unit labels and intended availability. Integrate further CS content only when manually reviewed and live-compatible; otherwise release existing modules as the roadmap permits. |
| Hosted rollout and recovery | Protected v128 preview is deployed with exact delivery origin and 57 static checks recorded. Read-only production/provider checks on 2026-10-25 confirm the same prior v114 / shell v122 deployment. Previous production deployment is a recorded rollback target, not a tested rollback. | Production release remains separately authorized: stage a production build, verify that exact build and its environment, then promote it and check the production alias and actual rollback path. The preview must not be represented as an already-tested production build. No push, migration or production release is implied here. |

## One consolidated manual acceptance round

Prepare an admin account, two distinct student accounts, a guest session, a
physical touch device and a reviewed paper. Record the exact URL/revision in
the result. Use local or staged frontend for pre-rollout checks; repeat the
applicable flows on production only after an authorized rollout.

1. **Deferred by the owner on 2026-10-25; do not request unless resumed.**
   If resumed, open `/admin` → Content Studio on the candidate. With synthetic image-bearing
   V2 JSON, open **Guided Cropping**. Crop with a finger and tap **Save Crop**;
   after **Saved locally**, reload and Restore. Expect the thumbnail. Remove it,
   wait for **Saved locally**, reload and Restore; expect **Pending**. The PDF
   must need reselection. Check that no upload or publication occurred.
2. Open Semester 1 → Common Modules → Computer Science. Confirm Full Past
   Papers, Unit-wise Papers and the published paper. Choose one and several
   units; check labels/counts, selected question membership, full-paper order,
   Standard/Weak/Smart controls, custom count, Practice/Exam/timer and Back.
   Empty targets should remain Coming soon. Check a bundled module afterward.
3. As student A, complete an authorized practice attempt and inspect history.
   Switch to student B: A's counts/history must not appear. Return to A and
   confirm the result remains once. Check guest behavior and a deliberately
   interrupted save without deleting pending receipts.
4. Download required sources while online, close the app, disable network and
   reopen it. Expect the saved paper and selected-unit practice to load. Reconnect
   and verify one sync. Interrupt an update and confirm the prior copy still opens.
5. On the Stage 13.1 candidate, open `/catalog`; browse published departments
   and Semesters 2–8, then apply semester/stream filters and open a module.
   Expect the existing module route and a return path to the catalog. The
   Stage 13.2 backend is applied: enroll twice and unenroll. Check progress
   preservation and synthetic rename/shared placement, then return to the dashboard.
   Expect one enrollment, an enrolled-only dashboard,
   an empty-state prompt when none remain and intact historical progress.
6. On the exact staged/deployed candidate, repeat role, direct-route, offline
   and version checks. Only an approved admin should exercise a publication or
   rollback; verify student/guest visibility against that exact immutable version.

## Local student-flow verification — 2026-10-25

Source: `2e349a6`, assets v126 / shell v134 (unchanged runtime from preview source
`a5f1406`). Story: select a published synthetic source or unit, start an attempt,
complete it through the harness, and reflect its pinned local responses in the
unit menu. No real questions, credentials, accounts or hosted saves were used.

Command actually run:

```powershell
node --test tests/v2-attempt.test.cjs tests/v2-student-integration.test.cjs tests/v2-history-integration.test.cjs tests/v2-history-retry.test.cjs
```

**29 tests passed, 0 failed.** They cover exam feedback lock and frozen completion,
paused elapsed time, immediate practice feedback, same-receipt persistence retry,
source-version ownership, account-change refusal, legacy-history fallback,
safe history text rendering and retry against the original wrong-answer versions
(including the 100-source boundary).

Browser: IAB desktop at `http://127.0.0.1:4212/published-menu-test`, served by the
existing `tests/serve.cjs --published-menu` with `MORA_TEST_PORT=4212`.

- Full Past Papers → 2024 → Start → Exam → No Timer opened `examQuiz` with two
  synthetic questions, starting at source question 1. The harness finish action
  displayed **Saved 2 answers locally only**.
- Return to menu → Back → Unit-wise Papers → Past Paper Questions opened the
  expected units. Empty unit 3 was Coming soon and disabled. Unit 2 showed 1/1
  answered for its owning paper version.
- Deselect unit 2, set Custom to 1, Start Quiz → Practice → No Timer opened one
  unit-1 question. Finish displayed cumulative **Saved 3 answers locally only**.
  Return showed unit 1 at 1/2 answered and 1 unseen of 2.
- Weak Areas then showed 0 wrong automatically marked questions, 0 available and
  disabled Start Quiz. Captured browser error/warning logs were empty.

The initial sandbox server on port 4211 could not be reached by the browser; a
loopback-only server outside the sandbox resolved it on 4212. Stale accessibility
targets after reactive redraws required fresh state reads; subsequent actions
worked. Neither is recorded as an application defect.

Evidence screenshot: ignored `.local-reports/stage14-student-flow-2026-10-25.png`.
Manual reproduction: start that local harness and follow the actions above.
In-memory harness receipts/progress reset on reload. Its completion shortcut and
renderer are test scaffolding, not the production quiz/results interface; the
timer callback is stubbed. No live UI feedback lock, actual timer expiry, hosted
history persistence or deployment pass is inferred from those browser actions.
The selected Node regressions exercise those named logic boundaries only.

No app fix was needed or made. Only this evidence/checklist document changed;
its diff check passed. No full compatibility-suite rerun, new deployment,
publication or production promotion occurred. Stage 14 stays open, including
remaining exact-preview role/quiz/timer acceptance, owner content review and any
later authorized production rollout/recovery. Phone authoring stays deferred.

## Paused V2 exam Finish repair — 2026-10-25

The owner explicitly selected **allow Finish while paused** after reviewing two
options. The previous `finishQuizAttempt` tried to call `setAnswer` on a paused
V2 exam. The attempt correctly rejected that input write with
`ATTEMPT_NOT_ACTIVE`, before completion or persistence. A controlled reproduction
on source `373d1ab` retained the exam screen, `examSubmitted=false`, and zero
writes. No real content or hosted progress was used.

The one-line repair skips that redundant last-input capture while paused. Answers
have already been captured by the live renderer's onChange callback; paused
controls remain locked. The existing completion path freezes those responses,
excludes paused elapsed time, renders results and queues its usual receipts.
An active exam still captures its current input before completion. Canonical
question IDs, owning versions, receipt IDs, scoring and storage shape are
unchanged. Local assets are v127 / shell v135; no deployment is authorized by the
repair approval, and the current protected preview does not include the fix.

Focused synthetic regressions in `tests/runtime.test.cjs` passed for:

- paused exam with captured answer and with a blank response;
- paused time excluded from attempt/session and UI timer duration;
- repeat Finish producing one answer and one session receipt;
- active final-input capture still taking the latest answer;
- actual timer functions waiting through pause, then expiring after resume.

`node --check quiz_app.js`, `node --check service-worker.js` and
`git diff --check` passed after the edit. The cross-file compatibility run and
final inventory are required before committing the repair; their generated
results are kept at `.local-reports/paused-exam-finish-sync-2026-10-25.json`.
The initial sandbox run reported six failed Python check groups; a targeted
checker-test probe showed Windows access-denied errors creating/cleaning its
temporary synthetic fixtures. That failed result is retained separately as
`.local-reports/paused-exam-finish-sync-sandbox-failed-2026-10-25.json`. The final
run uses the same check scope outside the sandbox; only an actual PASS result
may be accepted. This environment repair does not waive failed checks.

Browser evidence: `http://127.0.0.1:4213/paused-exam-test`, an ignored loopback-only
fixture using the actual `renderV2Quiz`, `hydrateV2Question`, timer, completion and
results/review functions extracted from current `quiz_app.js`, plus the current
renderer/attempt/response scripts. The fixture injects one synthetic MCQ and
in-memory save callbacks. It does not load `auth.js`, real banks or Supabase and
does not enter real quizzes or progress.

Observed: Start exam → choose B → Pause locked both options and showed Resume;
Finish Attempt opened Quiz Complete with 1/1 (100%), the selected response and
explanation in locked review, Progress queued for sync, and exactly 1 answer /
1 session local receipt. The separate three-second expiry check automatically
completed a blank response at 0/1 with exactly 1 answer / 1 session. Browser
warning/error logs were empty. The timer is real in this fixture, unlike the
earlier published-menu harness. Screenshot: ignored
`.local-reports/paused-exam-finish-2026-10-25.png`.

Manual check while this local fixture is running:

1. Open `http://127.0.0.1:4213/paused-exam-test`, choose **Start exam (3 minutes)**,
   then select B. Before submission, expect no answer Check/reveal controls or
   correctness feedback.
2. Tap **Pause**. Expect Resume and disabled answer inputs. Wait, then press
   **Finish Attempt** without resuming. Expect Quiz Complete, 1/1, queued status,
   correct selected response and one local answer/session receipt.
3. Choose **Start expiry check (3 seconds)** and leave it blank. Expect automatic
   completion at 0/1 and one local answer/session receipt.

These are synthetic local UI/logic results, not a hosted-preview account/save
audit. Before a separately approved rollout, repeat paused Finish and timed
completion on that exact candidate with authorized test accounts. Stage 14,
remaining hosted/recovery/content checks and the Mechanics review hold remain
open. Phone authoring remains deferred; it was not tested or requested again.

## Save recovery UI and prepared fixed preview — 2026-10-25

Source: `eb96014`, local v127 / shell v135. The existing protected preview remains
the older v126 / shell v134; preparation below does not deploy the fix.

The local actual-function fixture at `http://127.0.0.1:4213/paused-exam-test` was
extended under ignored `.local-reports/` with a receipt ledger and a deliberate
lost acknowledgement after accepting the first answer receipt. Its scripts use
the actual completion/results/retry/leave functions and current V2 renderer and
attempt code. No app source, real bank, account, hosted row or backend setting
changed during this check.

Observed actions and results:

1. Start lost-acknowledgement check → choose B → Finish Attempt displayed 1/1
   and **Save was not queued. Retry before leaving.**, with **Retry save**.
   The synthetic ledger contained one answer and no session receipt.
2. Continue showed **Progress has not been safely queued. Retry the save before
   leaving.** Dismissing the alert left the same results visible.
3. Retry save displayed **Progress queued for sync.** The synthetic ledger then
   contained one answer and one session receipt despite two answer requests.
   Deduplication by the operation ID demonstrates reuse of the same receipt.
4. Continue then returned to the fixture's initial screen. The sole error log
   was the deliberately injected `SYNTHETIC_ACK_LOST`, not an unexpected error.

Result: **PASS, local synthetic browser flow**. Screenshot:
`.local-reports/lost-ack-retry-2026-10-25.png`. Repeat the actions above to check it
manually while the fixture is running; its ledger resets with a new check/reload.
This does not certify hosted receipts, account isolation or durable browser
storage. No app fix was needed. Full application tests were not rerun just for
the ignored fixture; a fresh candidate compatibility report is prepared
separately for the next rollout decision.

Prepared, not deployed: `.local-reports/stage14-preview-eb96014/public-source/`
contains 231 runtime files / 133,310,639 bytes from exact source
`eb96014377179615c28b2773345f858f8ff0509b`. The manifest is outside that folder.
It excludes the same 12 held recovered Mechanics figures, test harnesses, docs,
reports, private drafts, scratch, credentials, SQL and Edge source as the prior
approved runtime subset. All included file bytes are from Git, with no question
text or figures inspected by the agent.

All 38 index-referenced scripts/worker syntax checks passed and index-local
assets exist. Vercel CLI 62.2.0 dry inspection matches all 231 file paths, sizes
and SHA-1 hashes. Its ignored entry is the local `.vercel` directory. Compared
with the earlier approved `a5f1406` runtime package, only `index.html`,
`quiz_app.js` and `service-worker.js` differ: the paused-Finish repair and cache
versions. A validation-script assertion initially expected the CLI to name its
ignored link file rather than the whole directory; the corrected check verified
the directory exclusion and exact source-file set. No file-set mismatch occurred.

Read-only project inspection from the prepared folder confirmed `mora-eng`,
`prj_OZGTl2s4mt9K3CODLPS16GoBGbfU`, owner/team `januparansindu-6726s-projects`,
Other framework and root directory `.`. The sandbox blocked the first network
read; the same read outside the sandbox succeeded. No link/configuration was
changed remotely. Source/CLI results and the approval plan are outside the upload
folder in that report directory. Manifest SHA-256:
`a66359f2c0d3af1bcdbb6786e01958ce2a82720e1d0ab08dd0c23e0cc1b1214e`.

Next action requires explicit approval under AGENTS.md: deploy only this exact
runtime subset as a protected preview on the existing project, then add only its
resulting exact HTTPS origin to content delivery's `DELIVERY_ALLOWED_ORIGINS`,
preserving existing origins and every other setting. No upload-origin allowance,
production promotion, Git push, schema/Edge deployment, live default, new paper
or phone-authoring acceptance is included. The full review plan is at
`.local-reports/stage14-preview-eb96014/REVIEW.md`; a fresh generated compatibility
inventory belongs at `.local-reports/stage14-preview-eb96014/sync-status.json`.
Only an actual PASS may be accepted; a source/doc timestamp is not verification.

This step changes only this tracked evidence document; its diff check passed.
Stage 14 and applicable hosted/content/rollout/recovery gates remain open.
Phone authoring remains deferred, and Mechanics 2019 remains held for owner review.

## Fixed preview rollout — 2026-10-25

The owner explicitly approved **Deploy protected preview and allow its exact
delivery origin** for the reviewed `eb96014` runtime package.

- URL: https://mora-2hrmufihu-januparansindu-6726s-projects.vercel.app
- Deployment: `dpl_Hnud2Sirwgdg8cSq1H24ngkATSb9`, READY, preview, no aliases.
- Existing project/team: `mora-eng`, `prj_OZGTl2s4mt9K3CODLPS16GoBGbfU`,
  `team_hbUgGTO26aPLJ16sGiKPNgFM` / `januparansindu-6726s-projects`.
- Runtime source: `eb96014377179615c28b2773345f858f8ff0509b`, v127 / shell v135.
  The manifest SHA-256 is
  `a66359f2c0d3af1bcdbb6786e01958ce2a82720e1d0ab08dd0c23e0cc1b1214e`.
  Raw deployment metadata verifies both values, plus source asset/shell versions.
  CLI Git discovery also recorded checkout `0e3e7ec`, which differs from `eb96014`
  only in the evidence checklist; it is not the runtime upload provenance.
- Uploaded only the reviewed 231-file static/runtime subset. Twelve held recovered
  Mechanics figures remain absent. No draft/test/doc/report/credential/SQL/Edge
  source was uploaded. The same manifest and file hashes were rechecked before
  upload, and the fresh preparation report was CURRENT with 31 suites PASS.
- Anonymous preview access returns 302 to existing Vercel protection. Before/after
  project reads confirm unchanged SSO/password/trusted-IP protection settings.
- All **57 deployed static asset, route and exclusion checks passed** through
  authenticated Vercel curl, including the versioned `quiz_app.js?v=127`, shell
  v135, direct catalog/dashboard/admin/quiz routes, private/dev exclusions and a
  held-figure 404. App HTML is byte-exact with at most Vercel's appended feedback
  script. Excluded dev HTML clean-URL redirects lead to ordinary SPA, not a test
  harness; its excluded stylesheet is 404.
- Added only the new exact HTTPS origin to `DELIVERY_ALLOWED_ORIGINS`. The exact
  prior four-origin public value matched its stored SHA-256 digest before the
  append; all prior origins remain and every other setting digest is unchanged.
  No secret credential value was inspected. New-origin OPTIONS changed from 403
  before addition to 200 afterward. Production, localhost and all four prior
  delivery origins still pass; an unknown origin remains 403 without allow-origin.
- Guest CS catalog metadata returned one pastPaper entry and zero pastUnit /
  targetNormal / targetHard entries, all 200 with the exact new allow-origin.
  No question bodies, histories, answers or sessions were read/written by these
  probes. The uploader origin, SQL, Edge source, live defaults and papers are
  unchanged.
- Production remains `dpl_Cwc3t8sh1fLmnGhY1EyVsbtX2M2M`, source
  `99b65ed4a84e7a96fa2c2f64298d0469ccbc26f7`, v114 / shell v122. Provider reads
  before/after return the same production ID, and public HTML/worker agree.
  No Git push, production promotion or rollback was performed.

CLI `--skip-domain` was rejected as production-only before any upload. Retrying
with explicit `--target preview` deployed the approved candidate; no aliases
were assigned. A Supabase CLI help read initially hit sandbox telemetry-file
permissions; the read/mutation then used the established runtime outside the
sandbox. These are recorded execution issues, not initial clean passes.
The official Supabase changelog index and
[CORS guidance](https://supabase.com/docs/guides/functions/cors) were checked;
no SDK/CLI upgrade or CORS-handler rewrite was made.

Evidence remains under ignored `.local-reports/stage14-preview-eb96014/`,
including verified deployment metadata, static HTTP checks, delivery-origin
before/after results, production/protection boundaries and the reviewed manifest.
The manifest remains immutable; result/review files live outside public-source.
Only roadmap/evidence docs change in this rollout checkpoint.

### Manual check and remaining UI decision

Open the new preview on a desktop browser using existing Vercel access, then
sign into the app with an authorized test account. Browse Modules → Semester 1
→ Computer Science → Full Past Papers → an existing published paper → Exam.
Answer/navigate/finish normally and check results and Account → Quiz History
after reloading. Expect verified content to load without CORS errors, a retained
result and no duplicate completed attempt. Owner academic review remains
separate; no new paper or held Mechanics content is published to populate a test.

Native paused-Finish acceptance is **not** claimed on this hosted preview. The
controlled local fixture supplied an explicit button wired to the real pause
function. Current `renderV2Quiz` has no visible Pause/Resume control, and the
existing Space handler returns for `examQuiz`. Thus the paused-Finish branch is
repaired and deployed, but a native student V2-exam pause control is a separate
UI gap. Do not instruct the owner to click a nonexistent control. Options for an
owner decision: add Pause/Resume in the V2 quiz header (recommended, then check
real pointer/keyboard behavior), or defer exposing that control. No unilateral
UI change is included in this approved deployment.

Authenticated hosted quiz/role/device acceptance, applicable production/recovery
checks and content review remain open; static READY and origin checks do not
complete Stage 14. Earlier phone/offline results stay scoped to v126. Phone
authoring stays deferred, and Mechanics 2019 stays held for owner review.

## Native V2 Pause/Resume controls — 2026-10-25

The owner explicitly approved **Add native Pause/Resume controls locally**, with
answers/navigation locked while paused and Finish usable. This closes the native
control gap from the rollout review locally; it is not another deployment or
Stage 14 signoff. Base: `eb0c7af`; local assets v128 / shell v136. The protected
preview remains v127 / shell v135 and has not been changed by this work.

### Behavior

- The shared V2 practice/exam header has one native Pause/Resume button with
  pressed-state accessibility metadata. Focus returns to that control after
  its pause/resume redraw, so Enter and Space continue working.
- Pause uses the existing attempt/timer functions. Answers, Previous/Next and
  practice Check disable. Direct/stale navigation calls return without editing
  the captured answer or current question. Paused body shortcuts cannot navigate.
  Native V2 buttons retain their own Enter/Space activation rather than triggering
  the legacy practice Next shortcut. Existing non-V2 keyboard handling is retained.
- Paused exams show Finish from any question, including a middle question, so
  disabled navigation cannot trap submission. Existing practice Finish eligibility
  stays the same. The deployed paused-Finish repair handles completion, including
  captured/blank answers, paused time exclusion and normal receipt identity.
- Written answer controls and self-assessment buttons are locked after restored
  feedback renders. A delayed self-mark callback while paused cannot mutate the
  attempt. This does not expand renderer usage or expose its own Check control.
- Styling is limited to the new header control and disabled V2 navigation.
  No auth, backend, curriculum, question identity, source ownership, receipt key,
  storage shape or scoring rule changes are included.

### Verification

`node --test tests/runtime.test.cjs`: **22 tests passed**. New focused regressions
cover header state/Finish availability, paused direct navigation, native button
keys versus paused shortcuts, and delayed self-assessment controls/callbacks.
The existing real timer/completion tests retain captured and blank answers,
paused elapsed time, active final-input capture, one completion and resumed expiry.
`node --check quiz_app.js`, `node --check service-worker.js` and
`git diff --check` passed. The required generated compatibility inventory is
`.local-reports/native-v2-pause-sync-2026-10-25.json`; accept only its actual PASS
after checking all mapped/review results, not a prior report or file timestamp.

Browser: IAB desktop, then 390 px and 320 px responsive overrides (both reset
after the checks), using ignored loopback-only
`http://127.0.0.1:4214/native-pause-test`. This fixture uses actual current V2
header/renderer, keyboard, pause/timer, navigation, completion and results
functions. It injects three synthetic MCQs or a synthetic written question and
in-memory receipts. Unlike the earlier fixture, it supplies no separate test
Pause button: the only Pause control comes from `renderV2Quiz` itself.

Observed results:

- Exam: answer B on question 1 → Next → B on question 2 → Pause. The selected
  response remains; both options, Previous and Next disable, Resume keeps focus,
  the paused status appears, and Finish remains enabled. Resume with Enter
  restores answer/navigation on question 2. Space on Pause pauses once and
  retains focus; the timer remains frozen through the layout checks.
- Finish from paused question 2 completes with 2/3 (67%), retains both captured
  answers and the last blank response, queues progress, and records three answer
  receipts and one session receipt in the synthetic fixture.
- Practice: B → Check → Enter on Pause stays at question 1 instead of advancing;
  Next disables. Space on Resume restores the same checked answer and Next.
- Written: typed response → Pause disables textarea and Check. Resume restores
  the exact response. Check → Correct → Pause then disables the restored textarea
  and every self-assessment button. Enter on Finish completes with the retained
  written response and one correct self-assessment, no automatic percentage, and
  one answer/session receipt.
- At 390 px, document width was 375 px; at 320 px, 305 px (scrollbar excluded).
  No horizontal overflow, one native Pause control, and the wrapping header/control
  remained usable. These are responsive browser checks, not physical-phone tests.
- Browser error/warning logs were empty. Screenshots are ignored
  `.local-reports/native-v2-pause-desktop-2026-10-25.png` and
  `.local-reports/native-v2-pause-390-2026-10-25.png`.

The first written self-assessment browser check exposed enabled buttons created
after an earlier lock pass. The focused regression failed on that ordering,
then passed after moving the pause lock after feedback restoration. The same
browser case passed after restarting the fixture on the corrected source.
This is recorded as a found-and-repaired issue, not an initial clean pass.

### Manual check (local)

1. Open `http://127.0.0.1:4214/native-pause-test` → Start three-question exam.
   Choose B → Next → B → Pause. Expect Resume, frozen timer, disabled answers and
   Previous/Next, and enabled Finish.
2. Enter on Resume restores the same answer/question. Space on Pause pauses
   again. Finish without navigating: expect 2/3 and three answer / one session
   local receipts. The third unanswered question remains blank.
3. Start three-question practice → B → Check. Enter on Pause must not advance;
   Space on Resume restores Next on the same question.
4. Start written practice → enter text → Pause/Resume. Expect retained text and
   Check enabled only when active. Check → Correct → Pause: all self-mark controls
   must be disabled. Finish with Enter: expect manual-only completion and one
   answer/session receipt.

Fixtures never enter real quizzes or progress. The native UI is local only;
hosted/device acceptance and deployment need their own authorized step. Stage 14
remains open. Phone authoring stays deferred, and Mechanics 2019 remains held.

## Native Pause/Resume preview rollout — 2026-10-25

The owner separately approved **Deploy protected preview and allow its exact
delivery origin** for the prepared `33a9e69` package. This authorizes this preview
and its delivery origin; it does not promote production or complete Stage 14.

- URL: https://mora-iip9rmrbm-januparansindu-6726s-projects.vercel.app
- Deployment: `dpl_8nxKL8QN8nmJHCsCx9aka2QTuDEb`, READY, preview, no aliases.
- Runtime source: `33a9e69b263bf1e54dafbafe3d17ab42b23f6b44`, v128 / shell v136.
- Manifest SHA-256:
  `88d2d435722005606da6f9fa56b5f1dd234686e6bff144e3144a37fd5d8146ae`.
- Existing mora-eng project `prj_OZGTl2s4mt9K3CODLPS16GoBGbfU`, team
  `team_hbUgGTO26aPLJ16sGiKPNgFM` / januparansindu-6726s-projects. CLI project
  inspection from the exact upload folder confirmed Other framework and root '.'.
- 231 runtime files / 133,312,427 bytes, every included byte verified against Git.
  The file set matches the prior approved preview; only index.html, quiz_app.js,
  quiz_style.css and service-worker.js differ. All 38 syntax checks passed.
  Vercel CLI dry inspection matched every path, size and SHA-1 hash.
- Candidate compatibility: all 31 suites PASS on `33a9e69`; the generated
  `.local-reports/stage14-preview-33a9e69/sync-status.json` fingerprint was CURRENT
  before deployment. This precedes the evidence-only documentation update.
- Twelve held recovered Mechanics figures remain excluded, along with private
  drafts, tests, docs, reports, scratch, credentials, SQL and Edge source.

### Deployed checks

All **57** protected HTTP asset/route/exclusion checks passed through authenticated
Vercel curl. Scripts, stylesheet, worker and manifest match reviewed Git bytes;
HTML permits only Vercel's optional appended feedback script. Versioned
`quiz_app.js?v=128`, direct catalog/dashboard/admin/quiz routes, private/test/report
exclusions and a held Mechanics figure were checked. Excluded dev HTML follows
Vercel's existing clean-URL redirect into the ordinary SPA; its stylesheet is 404.
These are static serving checks, not signed-in quiz UI acceptance.

Supabase preflight confirmed the previous five configured origins before mutation.
Only the resulting exact HTTPS preview origin was appended to
`DELIVERY_ALLOWED_ORIGINS`, changing five entries to six. Every prior origin and
every other setting digest, including upload settings, stayed unchanged. The new
origin's preflight was 403 before addition and 200 afterward. Production, local
and prior preview origins remain allowed; an unconfigured origin remains 403.
Guest CS metadata succeeds with one pastPaper and zero entries in the three other
buckets. No question bodies, account history or progress were read or written.

Provider before/after checks confirm unchanged SSO protection
(`all_except_custom_domains`) and the same production deployment
`dpl_Cwc3t8sh1fLmnGhY1EyVsbtX2M2M`, source
`99b65ed4a84e7a96fa2c2f64298d0469ccbc26f7`. Public production HTML/worker remain
v114 / shell v122. Anonymous preview access still redirects to Vercel login (302).
No push, production promotion, schema/Edge deployment, upload-origin change,
default enrollment or publication occurred.

The restricted sandbox could not complete CLI dry inspection; the same read-only
inspection passed outside it. One changelog-file read initially used a path
relative to the upload folder and failed; the corrected repository-relative read
succeeded. Neither issue changed package bytes or remote configuration. Official
Supabase changelog/secrets documentation was checked before the origin update;
no function redeployment was required.

Generated evidence is under `.local-reports/stage14-preview-33a9e69/`:
`preparation-result.json`, `preflight-result.json`, `verified-deployment-metadata.json`,
`deployed-http-results.json`, `delivery-origin-change.json`,
`delivery-verification.json` and `provider-boundaries-after.json`.

### Manual check on this protected preview

1. Open the exact URL above using existing Vercel project access. Browse Modules
   → Semester 1 → Computer Science → Full Past Papers → the published paper.
   Start a V2 exam and select an answer.
2. Pause: expect Resume, frozen timer, locked answers and Previous/Next, and usable
   Finish. Resume: expect the same question and retained answer with time advancing.
3. Pause again and Finish from a middle question: expect results with captured
   answers retained and unanswered questions blank. With a test account, check
   Quiz History after reload for one completed attempt.
4. In V2 practice, Check an answer then activate Pause with Enter. Expect the same
   question, with Next disabled. Space on Resume must restore Next without losing
   the checked answer. Use only owner-reviewed content for this manual check.

No hosted signed-in/native-UI or physical-phone pass is inferred. The earlier
synthetic browser results remain local evidence. Phone authoring stays deferred,
Mechanics 2019 stays held, and applicable Stage 14 acceptance gates remain open.

## Consolidated Stage 14 acceptance — 2026-10-28

### Owner acceptance and work size

The owner explicitly reaffirmed that the four requested v128 preview checks had
already passed. Record the assertion on this date; the original execution date,
browser and device were not supplied. The accepted scope is Pause freeze/locks,
Resume retaining the question/answers, paused Finish reaching results with answers,
and one history entry retained after reloads. This is owner-reported acceptance,
not an agent screenshot, a new device run or certification of every Stage 14 gate.

The duplicate request was unnecessary. Subsequent work should group complete
user journeys and report one consolidated result, with one decision only where
an actual scope/access/deployment boundary requires it. This changes working
granularity within Stage 14, not stage numbering, app architecture, test claims
or the owner's explicit deployment/publication guardrails.

### Remaining evidence reviewed as one batch

| Area | Evidence retained / action | Remaining practical boundary |
| --- | --- | --- |
| V128 exam completion | Owner PASS for Pause/Resume, paused Finish, retained answers and one history entry after reloads; focused local regressions and synthetic browser checks already recorded. | No repeated micro-check request. A relevant code change or actual failure would justify focused rechecking. |
| Curriculum/enrollment/account isolation | Existing synthetic curriculum/semester/dashboard/progress checks, local frontend with hosted disposable students A → B → A and scoped hosted ownership checks are retained. | Full protected-candidate account/role/navigation matrix is not newly agent-verified. Keep it as one integrated acceptance boundary, not separate prompts per button/account. |
| Offline content and sync | Owner phone cold offline menus and queued attempt → reconnect → exactly-once history PASS are retained at v126, with failed source-update regressions. | These are not a native service-worker upgrade/rollback pass or a v128 phone rerun. Do not ask the owner to repeat them merely because documentation changed. |
| Native shell update recovery | An ignored loopback fixture was prepared from the current worker to exercise failed install, retained shell/subject cache, repaired activation and network-failed reopen with native browser APIs. It substitutes a synthetic shell/dependencies, localizes the CDN dependency and varies fixture cache-version labels. | Browser permission to the new loopback origin was declined before navigation, so the fixture was not executed in a browser. No native lifecycle PASS is claimed, and no alternate browser route was attempted. Existing modeled checks remain modeled. |
| Automated release coverage | All 33 suites in the complete compatibility manifest PASS, including guest statistics and legacy security that were outside the prior 31 selected suites. Content-safe output only; no live mutations or question inspection. Generated report: `.local-reports/stage14-consolidated-2026-10-28.json`. | Full-suite fingerprint was CURRENT before this result-only documentation edit. Runtime is unchanged; the report precedes that edit and the evidence commit. It does not certify hosted UI, physical devices or an actual production rollback. |
| Real content and authoring | Mechanics 2019 remains held and its recovered figures excluded from previews. Phone Studio authoring remains owner-deferred. No new publication or real-content inspection. | These holds are not new failed quiz checks. The roadmap permits release of existing modules without integrating additional unreviewed papers. Broader publication/authoring acceptance is not silently granted. |
| Production release | Protected v128 rollout/static/origin/protection evidence and the recorded v114 production recovery target are retained. No new deployment or provider mutation in this review. | Production needs its own explicit approval and a staged production build verified in its production environment. Preview PASS is not an actual promotion/rollback test. |

### Batch result and handoff

Runtime remains `33a9e69`, v128 / shell v136; this review changes supporting
documentation only. Browser access had been declined for Vercel and was also
declined for the new loopback check. No access/protection setting was weakened,
no blocked UI action was retried through another surface, and no credential was
requested. This is a concrete verification limitation, not evidence of an app bug.

Do not declare all Stage 14 gates complete from the accepted four-step story.
Keep the remaining protected-candidate integration, native update/recovery and
separately authorized production boundaries visible as larger work units. Do not
restart already accepted checks, defer progress on unrelated evidence gathering,
or request phone upload/authoring unless the owner resumes it.

To inspect this handoff, read the current evidence baseline and this matrix;
the protected preview URL remains the v128 URL recorded above. No new owner
manual test is required by this documentation update. If native browser testing
is resumed later with access granted, the local fixture's four labeled controls
cover baseline → failed update → repaired update → network-failed reopen as one
sequence; expected results are retained old/saved content on failure, successful
new activation afterward and a usable cached shell. It is not deployed.

## Production candidate and environment blocker — 2026-10-28

### Complete local release preparation

The owner requested continuing in larger batches. This batch froze the exact
reviewed runtime, inspected the production project/configuration without changing
it, built a local production artifact and prepared one staging/promotion/recovery
plan. Production staging and promotion remain separately authorized actions.

- Source: `33a9e69b263bf1e54dafbafe3d17ab42b23f6b44`, v128 / shell v136.
  Current evidence HEAD before preparation: `7798e88`; its intervening changes
  from the runtime source are documentation only.
- Existing project/team: mora-eng / `prj_OZGTl2s4mt9K3CODLPS16GoBGbfU` /
  `team_hbUgGTO26aPLJ16sGiKPNgFM`. Read-only provider inspection and CLI project
  inspection from the candidate folder confirmed this target, Other framework,
  Node 24, root '.', and unchanged deployment protection.
- Exactly 231 reviewed source files / 133,312,427 bytes, matching the v128 preview
  runtime subset. All 12 held Mechanics figures remain excluded.
- Vercel CLI 62.2.0 production settings/environment pull and `build --prod`
  succeeded locally. The CLI could not pull the existing protected JWT secret and
  wrote a placeholder; no secret value was decrypted or printed. No value was set.
- Build verification: all **228 static output files** match reviewed SHA-256
  hashes; the Node 24 function handler is byte-identical to reviewed API source.
  Its generated environment map is empty. There are no unexpected public output
  paths or private/dev/test/report/SQL/Edge/credential files in static output.
- Build manifest SHA-256:
  `68473ddbe6d6c4ef1b72bc8fab9f29ce0feea377263d3e4bc94892024068e6e6`.
  Local folder: `.local-reports/stage14-production-33a9e69-2026-10-28/`;
  artifact: `public-source/.vercel/output/`. This is not a deployed production build.
- The build reported pending npm install-script notices for two packages but
  completed successfully without approving those scripts. No build-step rewrite,
  package/source change or dependency installation approval override was made.

### Concrete failure boundary

Non-decrypted Vercel project environment metadata lists only
`SUPABASE_JWT_SECRET` for production, with `hiddenProductionEnvCount: 0`.
The actual `/api/januda` handler requires `SUPABASE_URL` and
`SUPABASE_SERVICE_ROLE_KEY` for trusted authentication/shared rate limiting, and
`OPENROUTER_API_KEY` or `GROQ_API_KEY` for a selected AI provider. The listed JWT
secret does not supply those settings. No secret values were needed to find this.

The API handler's Git blob is identical in current production source `99b65ed`
and candidate `33a9e69`: `95e8f33221ff6d13a1f9d0d89ce6c2d75a9b4b86`.
This is a pre-existing configuration gap, not a newly introduced quiz regression.
A synthetic local request to the actual handler with the required connection
settings absent returned **503**, with **zero external requests**. This reproduces
the configuration failure without a live AI call, provider charge, real question,
user token or progress write. It does not claim a live production AI test.

Owner disposition after this proposal: **deferred until the core framework is
established**. The choice below is retained as the historical escalation, not an
unanswered setup request or a mandatory prerequisite for core quiz release.
Do not resume AI configuration or alter its UI without the owner resuming it.

Stop Januda verification at this boundary. Do not bypass trusted rate limiting,
move privileged/provider keys into browser code, activate a paid service or change
secrets merely to make the production artifact appear ready. Required Tier 3 choice:

1. **Recommended:** repair the existing server configuration, then verify Januda's
   complete auth → shared limiter → provider → response journey as one batch.
   Keep credentials in server-side settings and obtain explicit provider/cost
   scope. Production promotion is not included in this choice.
2. Keep production unchanged and defer production release.

### Recovery plan and release conditions

The full proposal is the ignored `RELEASE-AND-RECOVERY.md` beside
`source-manifest.json`, `build-manifest.json`, `environment-metadata.json` and
`build-verification.json`. It records the exact files, missing settings, failed
local reproduction, commands and boundaries without secret values.

For a release including working Januda, resolve its configuration first. The owner
has since deferred that AI repair; it must not hold up core framework work. For
any core-only release, explicitly carry the AI deferral and resolve applicable
integration/recovery acceptance. An
explicitly approved staging run must deploy a **production-target** artifact
without assigning domains (`--prebuilt --prod --skip-domain`), verify that exact
deployment/environment, then obtain explicit promotion approval. Do not promote
the preview and describe the resulting production rebuild as already tested.
Any exact staged delivery-origin allowance must be included in its approval.

Read-only provider inspection confirms the existing production recovery target
`dpl_Cwc3t8sh1fLmnGhY1EyVsbtX2M2M`, source
`99b65ed4a84e7a96fa2c2f64298d0469ccbc26f7`, documented v114 / shell v122.
Before promotion, leave aliases unchanged when staging fails. After promotion,
rollback to the recorded deployment is a production mutation needing explicit
scope/approval. Verify aliases and served versions afterward; Vercel rollback
also disables automatic alias assignment until later promotion restores it.
Frontend rollback does not undo database changes, secrets, saved progress or
already-installed browser workers. The rollback is planned, not exercised.

No app source, auth, save keys, curriculum, backend settings or production alias
was changed. No browser access was retried after the prior permission denials.
The owner's accepted Pause/Resume/Finish/history and previous offline/sync checks
remain accepted; no repeat is requested. Phone authoring stays deferred and
Mechanics 2019 held. The complete 33-suite result recorded in the previous batch
remains runtime evidence; this local build does not replace missing hosted/native
acceptance or complete Stage 14.

To review this local-only handoff, inspect the candidate/recovery proposal and
`build-verification.json`. Expected result: build integrity PASS, with the original
AI configuration finding retained and now owner-deferred. The generated report
predates that scope decision; it does not imply AI setup is still required before
core framework work. Production should still point to the recorded deployment.
No manual quiz replay or AI-setup question is needed for this deferral.

## Connected core-framework journey — 2026-10-28

### Scope and actual results

This batch closes a specific test-coverage gap: earlier isolated tests did not
drive semester selection, published quiz completion and receipt-backed history
through the same client/database journey. It adds
`tests/framework-integration.test.cjs` to the existing enrollment-progress group
in `tools/check_sync.py` and maps the file in `tools/compatibility.json`.
There is no new stage, app feature, migration, hosted write or deployment.

`node --test tests/framework-integration.test.cjs`: **2 tests passed**.

1. **One complete synthetic student journey:**
   - Apply the actual curriculum, enrollment and progress migrations in isolated
     PGlite PostgreSQL. Normal student A joins Semester 1 through the actual
     semester client/RPC; the configured module default appears through the real
     module client and personal-dashboard model. Catalog and route resolution
     confirm the published placement and canonical module key.
   - Download a hash-verified synthetic paper through the actual published cache;
     disable the fixture network; start the actual V2 exam from its saved copy
     with no content transport calls. Original source order remains intact.
   - Answer the first question, leave the second blank and invoke the actual
     Finish function twice. The real attempt controller/save helpers/outbox retain
     exactly two linked answer operations and one session, with score 1/2. Pending
     review opens while the cloud transport is unavailable and retains the blank.
   - Reconnect as student B. B sees no A modules or history, cannot replay A's
     queued operations, and receives zero rows even when explicitly querying A's
     session owner through the real database RLS policies.
   - Return to A; let the first save commit in PostgreSQL, then inject loss of its
     acknowledgement. The outbox keeps all retry data. Replay uses real server
     receipts, yielding one cloud quiz session and two attempt-answer links.
     Two fresh history/review reads retain the selected answer and blank without
     duplicate sessions. These are database reads, not browser reloads.
   - Remove the automatic module and repeat Join: it stays removed. Explicit
     Leave → Rejoin reapplies current defaults, matching the approved contract.
     Join Semester 2's department/stream appearance: one canonical module has two
     locations. Rename through the actual revision-aware admin SQL write path;
     student labels update while module keys, saved history and attempt review
     stay intact. B remains unable to open A's attempt afterward.
2. **Load/account race:** hold the synthetic published response while A starts an
   exam; switch to B before delivery resolves. The actual start function refuses
   to install A's attempt, leaves no queued progress and exposes no A modules to B.

The initial harness construction exposed missing fixture prerequisites and an
incorrect test assumption about explicit rejoin defaults. Published metadata,
runtime dependency and baseline owner-read policy were supplied, and rejoin/rename
actions were aligned with the existing approved contracts. No production code was
changed to make the tests pass, and no application defect is claimed from those
fixture failures.

### Boundaries and verification

The suite runs actual classic-script clients, content validation/response/attempt
modules, extracted application start/Finish and auth save/history functions,
IndexedDB outbox logic and real migration SQL. A narrow synthetic query adapter
connects the Supabase-client call shapes to owner-scoped PostgreSQL transactions.
That adapter does not contact Supabase or emulate browser SSO. IndexedDB is the
existing fake-indexeddb test implementation; rendered screens, real DOM events,
physical-device storage and native worker lifecycle are not tested here.

The generated full compatibility report is
`.local-reports/framework-integration-sync-2026-10-28.json`. Accept only its actual
suite results, review/unmapped status and current fingerprint before committing;
the isolated two-test result does not replace the required compatibility gate.
Syntax/diff checks accompany this test/tooling change. No real question text,
figures, exports, hosted credentials or user progress were inspected.

Runtime remains source `33a9e69`, assets v128 / shell v136. The previously prepared
production artifact is unchanged. Januda and phone authoring remain deferred;
Mechanics 2019 remains held and excluded. The owner's passed Pause/Resume/Finish,
history/reload and earlier phone offline/sync acceptance remain accepted.

The remaining integration boundary is now specifically real browser
rendering/events/route navigation and the deployed auth/transport environment,
plus native update/recovery and separately authorized production rollout. Do not
describe the whole framework as untested or ask for the accepted button checks
again. This local suite does not itself complete Stage 14.

To inspect this work locally, run
`node --test tests/framework-integration.test.cjs` from the repository root.
Expect the connected journey and delayed-load/account-switch case to pass, with
no browser opening or hosted/network side effects. No repeat owner manual test
or new deployment is required for this regression-coverage change.

## Integrated browser acceptance — 2026-10-29

### Protected preview: account, enrollment and navigation

Environment: desktop in-app browser; exact protected preview
`https://mora-iip9rmrbm-januparansindu-6726s-projects.vercel.app`, deployment
`dpl_8nxKL8QN8nmJHCsCx9aka2QTuDEb`, runtime source `33a9e69`, v128 / shell v136.
The observed script URL was `/quiz_app.js?v=128`. The owner completed normal
sign-in. The browser permission failure was traced to this chat's separate saved
deny list; the owner cleared it. No agent edit to browser policy or protection
bypass was used. Access and normal preview navigation then succeeded.

**PASS, with actual hosted auth, transport, browser events and reloads:**

- The existing account's dashboard retained Semester 1, Material Science and
  Computer Science after a real reload. The home semester view showed those two
  enrolled modules; the catalog offered the other published modules for selection.
- Computer Science opened through its canonical published route. Full Past Papers
  showed the 2024 paper with 80 questions. Unit-wise Papers showed ten populated
  units and an unavailable unit; targets remained disabled/Coming soon. Empty
  selection disabled Start; selecting one and two populated units updated the
  source and eligible counts. The initial all-unit selection was restored.
  No real question, answer, figure or attempt-review content was opened.
- Under the standing authorization to register fake test credentials, normal UI
  signup created two disposable non-admin students, named Mora Framework A/B
  20261029. Credentials stayed in tool memory and were not written to evidence.
  Both began with an empty dashboard rather than the existing account's modules.
- A joined Semester 1 and selected Mechanics. Full navigation/reload retained one
  module card. Direct `/admin` navigation settled on **Access denied.** A's Quiz
  History settled on **No quizzes yet**, with no inherited attempt list.
- B began empty, then independently joined Semester 1 and selected Mathematics.
  Returning to A restored Mechanics with no Mathematics. After A's later changes,
  B still had one Mathematics card and no Mechanics.
- A left Semester 1; the dashboard remained empty after reload. Rejoining restored
  its retained Mechanics selection once. Removing Mechanics left the joined
  semester visible with **No modules selected** after reload. Re-enrollment again
  produced exactly one Mechanics card. This verifies UI cardinality; the existing
  database tests provide concurrent/duplicate-write evidence.
- After test sign-out, the guest dashboard showed its sign-in prompt and no
  personal modules. The bundled Materials Science direct route showed 461 unit
  questions and unavailable full papers. Real browser Back/Forward returned
  between that menu and the guest dashboard. The final preview is signed out.

Browser error/warning collections for the existing-account, student and final
guest flows were empty. No app defect or production repair was established.
Only disposable account/profile/enrollment records were written to the hosted
backend. They are retained; no account deletion, real quiz completion, curriculum
write, publication or deployment occurred. The original account's enrollments
were not modified. No live auto-enroll flags were enabled for testing.

Evidence is under ignored `.local-reports/`: `preview-dashboard-before-2026-10-29.txt`,
`preview-dashboard-after-reload-2026-10-29.txt`, `preview-catalog-2026-10-29.txt`,
`preview-past-paper-menu-2026-10-29.txt`, `preview-unit-selection-2026-10-29.txt`,
`preview-enrolled-semester-2026-10-29.png`, the `preview-student-a-*` and
`preview-student-b-*` state records, `preview-student-admin-denied-2026-10-29.txt`,
and `preview-guest-bundled-module-2026-10-29.txt`. These contain menu/account-test
metadata, not question excerpts or credentials.

### Native worker update and recovery: synthetic local fixture

Environment: `http://127.0.0.1:4228/`, ignored fixture
`.local-reports/native-worker-acceptance-2026-10-28.cjs`; actual browser Service
Worker, Cache Storage and MessageChannel APIs. The fixture serves the current
worker handlers, localizes the CDN URL, substitutes synthetic shell/dependency
responses and varies only fixture shell/asset version labels. Current source
worker SHA-256:
`063fe00d294cea8df726ae33878a7535da449f386801e183e41bbebdd5be064e`.

**PASS:**

1. Baseline worker became the controller; CHECK_APP_SHELL acknowledged readiness,
   and CACHE_SUBJECT saved the synthetic module in `mora-quiz-subjects`.
2. A deliberately unavailable required dependency rejected the next installation.
   That worker became redundant; the baseline worker, shell and subject remained.
3. The repaired candidate installed and activated after SKIP_WAITING. Activation
   removed both old/failed shell caches, kept the repaired shell and retained the
   persistent subject cache. CHECK_APP_SHELL still acknowledged readiness.
4. The fixture server then destroyed GET connections. A newly opened browser page
   loaded the cached shell; an uncached probe returned the worker's 504 fallback.
   The repaired controller and saved module remained available. The fixture was
   reconnected afterward.

Evidence: `.local-reports/native-worker-upgrade-2026-10-29.json`,
`native-worker-cold-reopen-2026-10-29.json` and the matching cold-reopen PNG.
These are native browser lifecycle results, not the older modeled simulation.
They do not certify a physical-phone upgrade, the complete deployed shell,
deployed Vercel lifecycle, or an actual production alias rollback.

### Handoff and remaining boundaries

This batch changes evidence documentation only. Existing accepted quiz/history
and phone offline/sync results remain accepted; Januda, phone authoring and the
Mechanics 2019 hold remain unchanged. Only Semester 1's existing published
topology was available. Shared/renamed/archived/default/race cases retain their
synthetic and scoped database evidence; no live curriculum was seeded to test them.
Production remains the separately recorded v114 deployment. Production rollout,
its environment checks and actual recovery still require their explicit approval;
this browser batch does not declare all Stage 14 gates complete.

Manual review: on the protected preview, sign in normally, open My Modules and
reload; expect only that account's selected modules under its joined semesters.
Browse Modules → Semester 1 → Computer Science opens the paper/unit menus; do
not start real questions merely to review this evidence. For the isolated native
sequence, start `node .local-reports/native-worker-acceptance-2026-10-28.cjs`, use
fresh site storage for that fixture origin, run its four numbered controls in
order, open a new page at the same URL while disconnected, then reconnect. Expect
the four lifecycle results above. This optional reproduction is local only; no
repeat owner acceptance is requested. The required compatibility/diff gate is
recorded in `.local-reports/browser-acceptance-sync-2026-10-29.json`; inspect its
actual results and fingerprint before the next-stage commit.

## Result record

For each gate record: date, environment/URL, commit and asset/shell version,
backend revision where relevant, account role, actions, expected/observed result,
and evidence location. Mark **pass** only after the named check runs on that
revision; otherwise mark **open** or **failed** with a concrete issue. Stage 14
is complete only after all applicable gates and owner content review are recorded;
mark a conditional gate **not applicable** with its reason when no new content is
being integrated.
Then remind the owner to revisit Smart behavior before Stage 15.

Sources: [master plan](master-plan.md), [frontend rollout](2026-10-12-frontend-rollout.md),
[published practice parity](2026-10-12-published-practice-parity.md),
[Studio recovery and crop follow-ups](2026-10-13-studio-recovery.md), and
[Stage 12.4 completion handoff](stage-12-4-v2-completion-plan.md).

## Archived maintenance and deviation checkpoints

### Maintenance — first-visit tutorial destination

User report, 2026-09-15: on the first visit, completing the tutorial / Januda
Ayya tutorial opens Materials instead of the home page. Implemented locally:
the timer demo previously entered the real quiz-start path when timers were
disabled. The demo now cannot queue a quiz/Januda continuation, does not write
navigation history, and ignores obsolete asynchronous steps. Original selection
is restored exactly; account changes cancel without restoring stale state.
Delivery: asset query 90 / worker v94. No deployment or production changes.
Runtime tests use synthetic metadata only; browser/device acceptance remains
manual. Commit after verification and before 12.2; do not renumber stages.

- Reproduce with a fresh isolated browser profile and synthetic content. Inspect
  startup routing and tutorial completion/skip/close handlers; do not assume the cause.
- A normal first visit to `/` must finish on the home/curriculum screen, without
  automatically selecting Materials or starting a quiz. Tutorial demonstrations
  must not leave behind a module selection, quiz attempt or saved progress.
- Preserve intentional module deep links and returning-user navigation; test them
  separately rather than forcing every startup to home. Preserve auth/recovery routes.
- Test complete/skip/close for both tutorials, reload, back/forward and delayed
  catalog/auth responses. Add regression coverage, sync docs/tools, then commit.
- Manual acceptance: in a fresh private window open `/`, complete both tutorials:
  home appears; repeat skipping them. Reload and follow an explicit module link:
  each reaches its intended destination. Do not clear an existing user's saves.

### Recorded deviation review — 2026-09-15

Review of stage handoffs/roadmap, not a fresh full-code audit:

- Stage 10 deliberately stopped after the chat-controls pilot; broad decomposition
  is optional, not unfinished mandatory work. Its geometry fixes were approved.
- Stage 9 preview-only matching remains typed pairs; dedicated pairing/subpart
  grading is not implemented or silently enabled for live quizzes.
- Stage 11 went live under separate repair authorization; Stage 12.1 required no
  new migration. The later legacy security migrations are a separate repair unit.
- Shared department identity across Semesters 2–8 is an approved future data-model
  extension (12.2.c), not an already implemented feature. Plan it before placement UI.
- R2 remains planned pending explicit storage/cost approval; no activation or
  spending. Mechanics figures remain excluded and manual CS review is independent.
- No unapproved architectural deviation is recorded in the reviewed handoffs.
  The tutorial redirect is a repaired local bug awaiting manual acceptance, not
  an approved behavior deviation.

## Previous v128 production-target staging record

### Latest staging record — 2026-10-29

This is the current staged package. Earlier version-specific evidence is archived. Runtime `33a9e69` (v128 / shell v136) was staged as
`dpl_7cz4Qw3rAXFhM2dcNjWJ8RqVA7aW` at
https://mora-ey97y0lcf-januparansindu-6726s-projects.vercel.app .
All 33 mapped compatibility suites passed at evidence commit `3420a5b`; 57
deployed file/route/exclusion checks passed for that exact staged package.
Only its exact delivery origin was added; prior origins and unrelated secret
digests were preserved. Anonymous staging requests retain Vercel protection.

Despite skip-domain staging, the secondary project alias was assigned to the
candidate. With explicit owner approval it was restored to the previous
`dpl_Cwc3t8sh1fLmnGhY1EyVsbtX2M2M`. Both named public addresses serve v114;
the candidate's actual assigned-alias list is empty. Deployment metadata's
historical alias field is not proof of current routing. No full-project rollback
or public promotion was performed.

The staged disposable student passed enrollment/reload and published CS menus.
The saved source and real staged shell survived a controlled desktop offline
page reload; single-unit selection and reconnect/progress recovery passed.
Networking was restored. This is not a physical-phone upgrade or browser-restart
test. No real question was opened or completed in this batch. Previously accepted
owner quiz/history and phone results retain their original scope.

Evidence: ignored `.local-reports/stage14-production-33a9e69-2026-10-28/`
contains `staged-http-results.json`, `alias-restoration-verification.json`,
`delivery-verification.json` and `release-domain-preflights.json`;
`.local-reports/staged-offline-network-2026-10-29.json` records offline evidence.

Remaining: the secondary origin
`https://mora-eng-januparansindu-6726s-projects.vercel.app` returned delivery 403;
the canonical public and staged origins passed. Adding the secondary origin or
redirecting that address requires a separate scoped decision. Do not promote
the candidate under this inspection/repair authorization.

Local weakness repair (verified with synthetic browser states and regression
tests): show loading/unavailable membership instead of a false
zero count during initial authentication, enrollment loading or an enrollment
error. Check on a local server with a signed-in account and slow networking:
Home → My Semesters must show Loading, then the real count; a confirmed empty
account may show zero. The staged URL remains unchanged until another approved
package rollout. Januda UI changes remain deferred alongside its repair.

## Superseded v129 staging and local follow-up records

## Current protected staging — 2026-10-29

Owner approved staging only; public v114 is retained. Runtime `8bc71b2`, assets
v129 / shell v137, is deployed as `dpl_5QwK28Keg8iD8qHXaeJbuj5kb6rp` on the
existing mora-eng project. Target is preview (API target null), READY, with no
assigned aliases. A protected preview was chosen to avoid the production alias
assignment encountered during the prior staging operation.

Only this deployment's exact HTTPS origin was added to DELIVERY_ALLOWED_ORIGINS.
Configured origins increased from 7 to 8; all prior origins and unrelated secret
digests were preserved. The secondary public origin was not added. New and prior
allowed origins pass; an unknown origin returns 403. Anonymous preview access
returns 302 and retains Vercel Authentication. Both public addresses still point
to `dpl_Cwc3t8sh1fLmnGhY1EyVsbtX2M2M`; the canonical public HTML serves v114.

The package contains 231 reviewed source files; 12 held Mechanics figures are
excluded. All 57 deployed file/route/exclusion checks passed with exact source
hashes (allowing only the documented Vercel feedback script on HTML).
The 24 affected compatibility suites passed before packaging. Guest
browser acceptance passed Dashboard's sign-in state, semester catalog, Semester
1 module list and CS paper/unit menus (80 questions); no warnings/errors were
captured. No question was opened or attempt completed. Existing signed-in,
quiz/history and phone results retain their earlier version-specific scope.

Evidence lives in `.local-reports/release-v129-2026-10-29/`: source/build manifests,
`verification.json`, `staged-http-results.json`, `staged-delivery-origin-change.json`,
`delivery-verification.json`, `deployment-target.json` and `staging-menu.png`.
No public promotion, database migration, publication or AI change occurred.

## Hosted slow-reload follow-up — 2026-10-29

A disposable student joined Semester 1 on protected v129. With 6-second desktop
network latency, a real Home reload briefly displayed zero enrolled before
settling to one. Therefore the hosted loading check failed; the earlier synthetic
pass was insufficient. Networking was restored. No attempt was opened.

The local display now also treats catalog loading and a signed-in account with
guest membership state as pending. Focused regressions cover both sequences.
This is a display-only follow-up; no auth, membership, progress or data contract
changed. It is not deployed and not yet certified by another hosted delayed reload.
Evidence: `.local-reports/v129-hosted-loading-failure.png`. Public remains v114.

## Follow-up package — 2026-10-30

Local candidate v130 / shell v138 includes the pending-catalog and signed-in
membership initialization display repair from `72b0326`. Only cache references
change during packaging. The protected review link above still serves v129 and
its hosted slow-reload failure remains open. Public remains v114.

After separately approved protected staging, verify exact files, delivery and
unchanged public aliases. Then use a disposable signed-in student with Semester 1
membership, impose 6-second network latency and reload Home. Expect Loading
until both curriculum and membership settle, then one enrolled semester; never
a transient zero. Restore networking after testing. A new hosted failure must
remain open rather than inheriting the synthetic pass. No real quiz is required.
