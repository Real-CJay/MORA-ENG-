# Mora master roadmap

Approved direction recorded: 2026-09-09. This is the current roadmap; older
future-stage proposals are historical. Permanent guardrails remain in AGENTS.md.

Planning update approved: 2026-09-14 — gradual feature separation, R2 as the
planned image-upload provider, and bounded Stage 12 implementation units.
This approves the roadmap direction, not service activation or spending.

## Current position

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
  [scope, evidence and remaining boundaries](release-readiness-checklist.md#integrated-browser-acceptance--2026-10-29).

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
  [journey, limits and verification](release-readiness-checklist.md#connected-core-framework-journey--2026-10-28).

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
  [candidate, recovery plan and decision](release-readiness-checklist.md#production-candidate-and-environment-blocker--2026-10-28).

- **2026-10-28 Stage 14 consolidated acceptance:** the owner reaffirmed that the
  requested protected-v128 Pause/Resume, paused Finish, retained-answer and
  exactly-once history/reload checks had already passed. Record these as
  owner-reported acceptance; do not request them again without a relevant change
  or concrete failure. The owner requested larger work batches. Continue the
  existing Stage 14 as complete user-flow/release-readiness batches, preserving
  explicit deployment approval and existing content boundaries. Browser access
  was declined for both the protected preview and a new isolated local native
  worker check; neither is an agent-run browser pass. Phone authoring remains
  deferred and Mechanics 2019 held. See [one consolidated readiness record](release-readiness-checklist.md#consolidated-stage-14-acceptance--2026-10-28).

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
  separate; Stage 14 stays open. See [rollout and manual check](release-readiness-checklist.md#native-pauseresume-preview-rollout--2026-10-25).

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
  phone-authoring deferral remain open. See [rollout and manual check](release-readiness-checklist.md#fixed-preview-rollout--2026-10-25).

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

## Confirmed direction

The first store release remains **free and quiz-only**, but now includes:

- Admin-created semesters, departments, streams and modules.
- Student self-enrollment in **modules**, not teacher/batch classes.
- A dashboard showing only enrolled modules.
- Separate enrollment and paid-access concepts, so future purchases do not require replacing enrollment.

This makes curriculum management dynamic while retaining the existing web application. It reduces future redesign; it does not eliminate the later work of billing and protecting paid content.

## Architecture and cost direction

### Stage 12.3 storage decision — approved 2026-09-16

- New question images **and versioned question JSON packs** will use R2 Standard.
  Existing bundled content stays unchanged. The user accepts possible R2
  overage charges; this is not a guaranteed-zero-cost design.
- Approved execution: Supabase Edge issues authenticated private upload tickets
  and verifies stored bytes; the browser sends files directly to R2. Full content
  validation follows in 12.3.c. Worker CPU is reserved for later delivery, not
  image decoding. Supabase remains the existing backend; no extra hosted project.
- The user owns no custom domain. Keep the app on its existing Vercel address;
  add a small Cloudflare Worker with an R2 binding and a `workers.dev` address
  for development/early testing. This is a supporting delivery service in the
  existing repository, not a second frontend or framework rewrite.
- Use Workers Free initially. Domain purchase, paid Workers upgrades, R2
  subscription activation, production SQL and deployment require separate
  explicit authorization. No service has been activated by this decision.
- Workers Free currently allows 100,000 requests/day across the account;
  exhaustion can interrupt delivery. Its limit does not cap R2 storage or
  operation charges. R2 Standard includes 10 GB-month storage, 1 million Class A
  and 10 million Class B operations monthly; overages are billed. Recheck terms
  before activation, estimate retained versions and requests, and configure
  usage warnings. Alerts are notifications, not spending caps.
- Keep R2 buckets private by default. The Worker must expose only explicitly
  published free assets/packs; no arbitrary object-key proxy, public drafts or
  future premium files. Server-verified admin access is required for uploads
  and draft preview. CORS is not authentication.
- Revisit a custom domain and delivery capacity before business-critical/store
  release. Do not use the testing-only `r2.dev` public endpoint as production
  delivery. Provider-independent asset IDs allow later origin changes.
- Sources checked 2026-09-16: [R2 pricing](https://developers.cloudflare.com/r2/pricing/),
  [Worker limits](https://developers.cloudflare.com/workers/platform/limits/),
  [Worker routing guidance](https://developers.cloudflare.com/workers/configuration/routing/),
  [R2 binding](https://developers.cloudflare.com/r2/get-started/workers-api/),
  [budget alerts](https://developers.cloudflare.com/billing/manage/budget-alerts/).

Approved **12.3.a contract** scope:
versioned JSON-only packs and manifests, immutable module/question/asset
identities, checksums, bounded files, allowed image formats, existing live-answer
compatibility, private staging, validated preview and revision-checked explicit
publication. Specify retry/conflict/recovery behavior and synthetic acceptance
tests. See the approved contract for exact limits and identity rules; no existing
live question schema or progress key is changed.

- Keep static HTML/CSS/JavaScript, classic scripts and the existing backend.
  Database-driven content is compatible with static hosting. No Node/React/Next
  rewrite, build-step migration or second application is planned.
- Introduce focused feature files with explicit interfaces as features are built.
  Keep curriculum administration, content loading, quizzes and later enrollment
  separate. Extract existing code only when the current feature needs it;
  do not turn decomposition into a prerequisite or impose file-length targets.
- Keep question banks and image payloads outside application logic. Preserve
  stable module/question IDs, existing saves and working offline behavior.
- Maintain a compact feature-to-file/test map using the existing compatibility
  manifest and feature documentation. AI should read the relevant interfaces,
  synthetic fixtures and dependencies, not scan entire banks. Focused checks
  supplement stage-wide regressions; reduced context is not reduced coverage.
- Use Supabase for accounts, curriculum, progress and content references. Plan
  R2 for new question-image uploads, retaining existing bundled images initially.
  This does not reduce the existing progress database's size; database capacity
  and object-storage capacity must be assessed separately.
- R2 is a planned provider, not an activated service or a guaranteed zero-cost
  solution. Before activation, verify current pricing, payment requirements,
  storage/request estimates and available cost controls. Alerts are not a hard
  spending cap. If a strict zero-spend requirement cannot be assured, report it
  and retain the current delivery path until the user chooses otherwise.
- Keep asset references independent of provider URLs. Resolve existing local
  paths and new asset IDs through a small delivery boundary; no mass rewrite of
  question banks. Never expose upload credentials in browser code.
- Before Stage 17's LMS work, reassess framework adoption only if measured UI
  duplication or state-management complexity warrants it. Any migration needs
  separate approval and a bounded pilot; the working quiz is not rewritten first.

## Curriculum and enrollment rules

Hierarchy:

**Semester → Department, where applicable → Stream, where applicable → Module**

- Available department names: **ENTC, CSE, Electrical, Material, Bio Medical, Chemical, Mechanical, Civil**.
- Clarification approved 2026-09-15: these are the same departments across
  **Semesters 2–8**, not unrelated departments that merely share a label.
  Give each department a stable cross-semester identity and associate its
  semester-specific curriculum with that identity. Keep Semester 1 common.
  A department filter must show its published modules across Semesters 2–8,
  grouped by semester, with an optional semester/stream filter. Shared module
  appearances keep one module identity and one progress history.
- Mechanical’s streams: **Aeronautical, Mechatronics, Common Stream**.
- Keep common semesters/modules supported; do not automatically attach every department to every semester.
- Admins choose where departments, streams and modules belong.
- Shared modules have one identity and question bank, with multiple curriculum placements—not duplicated content.
- Preserve existing module keys, question IDs and progress through the transition.
- Admins can create, edit, order, publish and archive curriculum entries. Archive used entries rather than deleting associated history.
- Students can browse published modules across departments and enroll/unenroll. Unenrolling removes the dashboard entry, not progress or purchases.
- Enrollment requires an account; existing guest access to free quizzes remains available.
- Enrollment never grants premium access by itself.

## Stages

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

### 7.0C — Close the extraction-tool audit

Reconcile completed repairs, outstanding audit requirements and outdated release documentation. Do not repeat completed migrations or fixes. Manual CS preparation continues separately.

### 8 — Synthetic bank and validation boundary

- **8.1:** Define the question contract and coverage checklist.
  - **8.1.a:** Live-compatible cases.
  - **8.1.b:** Preview-only and invalid cases.
- **8.2:** Create compact synthetic questions and figures.
- **8.3:** Add content-safe validation reports.
- **8.4:** Include common semesters, departments, Mechanical streams and shared-module examples without changing real curriculum.

AI uses synthetic content by default; real content inspection requires permission.
This includes real banks, figures, exports and historical reports containing
question excerpts. Validators may process real content without printing it.
Use `tools/validate_content_safe.py`; do not stream verbose real-bank validator
output into the AI conversation. Academic correctness is reviewed by the user.
Coverage is driven by a checklist, not a fixed number of questions.

### 9 — Admin sample explorer

- **9.1:** Plain expandable curriculum tree.
- **9.2:** Question preview, synthetic fields and coverage notes.
- **9.3:** Isolated answering/reset for live-compatible samples.
- **9.4:** Verify admin access and absence of real progress, analytics or purchase effects.
- **9.5:** Interactive sample-only answering/check/reset for defined preview modes;
  manual model comparison for structured/written responses. Never persist answers
  or enable these types in live quizzes merely because the sample works.
- **9.6:** Identify complete, partial and missing interactions. Matching uses typed
  pairs; structured uses free text without subpart marks. Dedicated pairing and
  subpart-grading designs remain unestablished, not silently treated as complete.
  Code-output answers are compared as text; code is never executed.
- **9.7:** Separate admin Statistics, Sample bank and Settings tabs in a top bar.
  Render navigation before statistics load, reject stale responses, isolate
  errors/retry, and support keyboard/mobile use. Keep this UI unit separate from
  sample answer logic; no new settings or database behavior.

The sample hierarchy includes quiz modes and units/papers beneath modules.
Use one catalog with shared references, not duplicated sample banks. Sample
assets contain no secrets; an admin-only interface does not make static files
private. Use on-demand loading and explorer-local answer state. No content
editor/uploads, new live scoring types or sample entries in student content.
Clear explorer state on account changes and reject stale loads.

### 10 — Scoped code decomposition

- **10.1:** Document feature dependencies.
- **10.2:** Extract chat-window controls as a pilot.
- **10.3:** Continue only where useful, one verified feature at a time.

Do not make complete decomposition a prerequisite for the new curriculum work. No hard line-count target or full rewrite.

### 11 — Dynamic curriculum foundation

- **11.1:** Define persistent curriculum records, placements and stable identifiers.
- **11.2:** Add administrator-only writes and published-catalog reads.
- **11.3:** Adapt the dedicated curriculum registry interface to persistent data while preserving existing quiz consumers.
- **11.4:** Plan and test existing-data compatibility, cached catalog behavior and unavailable-module handling.

Permissions must be enforced in the backend, not just by hidden buttons. [Supabase access-control guidance](https://supabase.com/docs/guides/database/postgres/row-level-security)

### 12 — Admin curriculum and content management

- **12.1:** Semester/department/stream/module management.
  - **12.1.a:** Map the current admin/registry interfaces and tests. Add a focused
    curriculum admin feature behind the existing admin tabs; retain Statistics,
    Sample bank and Settings. No general dashboard redesign or visual polish.
  - **12.1.b:** Add a simple hierarchy browser and create/edit forms using Stage
    11's authenticated catalog operations. Support common semesters and optional
    departments/streams; do not automatically seed the agreed department names.
  - **12.1.c:** Default new entries to draft. Show metadata-only modules as lacking
    content; preserve immutable identities. Reject stale account responses, show
    offline/error states and confirm successful writes before reporting success.
- **12.2:** Shared-module placement, ordering, draft/publish/archive controls.
  - **12.2.a:** Place an existing module in multiple valid curriculum locations
    without copying its bank. Provide ordering and explicit publication controls.
  - **12.2.b:** Explain ancestor/publication requirements, show revision conflicts
    with reload/review instead of silent overwrite, and confirm archive effects.
    Never delete progress or purchases when archiving a curriculum entry.
  - **12.2.c:** Before extending placement management, plan an additive stable
    department-identity mapping across Semesters 2–8. Preserve Stage 11's existing
    department/stream/placement IDs and URLs; never infer identity by editable
    label matching. Admins reuse a department identity in each semester rather
    than creating unrelated duplicates. Confirm mappings for existing records
    before migration; do not seed semesters/departments as part of this roadmap
    edit. Mechanical streams retain their identity within Mechanical.
- **12.3:** Manual content upload, validation, preview and explicit publication.
  - **12.3.a:** Define and approve the versioned content/asset contract before
    implementation: immutable asset IDs, module manifests, bounded file sizes,
    allowed formats and live-compatible answer fields. Decide question-pack
    storage separately; R2 image approval does not silently choose it.
  - **12.3.b:** Implement private R2 upload transport locally; activation remains
    separate. Supabase Edge verifies admins, reserves shared quotas and issues
    immutable direct-upload tickets, then checks actual bytes/hash. Stored files
    remain unvalidated/private until 12.3.c–d. Keep credentials server-side.
    Preserve bundled-image support; do not bulk-migrate existing banks.
  - **12.3.c:** Validate content and resolved assets before preview/publication.
    Keep schema-v2 preview support distinct from live scoring support. Reject
    incompatible formats, missing images and duplicate question IDs. Academic
    review remains the user's responsibility; AI tests use synthetic fixtures.
  - **12.3.d:** Treat upload and publication as separate steps. Failed/interrupted
    uploads must not publish incomplete content; retries must not duplicate it.
    Publish an immutable validated version via a revision-checked metadata change.
    Retain the previous version for recovery; cleanup requires explicit scope.
- **12.4:** Enable newly published modules without editing JavaScript or redeploying the app.
  - **12.4.a:** Add a focused, validated content loader using the approved manifest
    contract. Preserve existing bundled loading, module/progress identities and
    active attempt snapshots. Never execute uploaded JavaScript as content.
  - **12.4.b:** Update import tools, previews, URL resolution and offline downloads
    together. Confirm required assets before marking a download complete; test
    cross-origin caching, unavailable content, explicit retry and version changes.
  - **12.4.c:** Keep drafts inaccessible through public delivery. Design separate
    delivery policies for published free content and future premium content;
    do not make premium assets public or implement payments in this stage.
    Reconcile question IDs reserved by unpublished private V2 drafts before
    enabling public V2 release; protect already published scored identities.

Creating a module does not generate its questions. This stage must address content delivery too; database metadata alone cannot remove today’s hard-coded file dependency.

Execute 12.1, 12.2, 12.3 and 12.4 as separate bounded implementation/checkpoint
prompts, not one large rewrite. Commit each completed, verified approved unit
before starting the next, with exact-file staging and synchronized tooling/docs.
Each handoff includes manual actions and expected results. No automatic push,
production SQL, deployment, R2 activation or spending is authorized by this plan.

Current local unit: **12.4.c combined V2 format publication proof**, following
the **12.4.b mixed published-unit practice** and narrow paper publication proof.
For the staged rollout, the client hides V2 publication and the upload Edge
handler refuses it unconditionally until a separately reviewed code change.
Isolated tests explicitly opt in to prove the narrow publication contract.
Private V2 upload/preview remains available.
The identity migration preserves old private reservations and protects public scored IDs.
A second additive migration leaves even eligible V2 IDs unreserved until
publication. Text-only, single-choice papers pass synthetic validation,
publication, delivery, attempt, revision and rollback; units pass synthetic
publication, delivery and mixed-attempt tests under the same narrow capability.
Code-display, image, shared-stimulus and math/table single-choice papers/units
also have isolated synthetic publication tests. Shared stimuli may contain text,
code, math, tables and declared images. Text-only multi-select and exact numeric
papers/units have isolated publication, grading and save tests. The combined
local proof now also covers text answers, explicit numeric tolerance, matching
selectors, written/manual work, one-line case-sensitive code output, rich
multi-select and standalone `q.images` with the same preview/student renderer.
Unsupported type/answer combinations, orphan assets, draft questions and
multiline automatic code output remain private-only. These capabilities are
local only and do not enable public V2 release. The text-only capability SQL and Edge
validator are hosted, but its public switch is off. Code/image/stimulus/math-table/multi-select capability SQL
and expanded validator changes remain local. V2 is not generally public-ready.
The offline-cache foundation,
versioned V2 response contract, receipt-backed personal progress and attempt
controller exist locally. Antigravity's student wiring at `25e5d2f` is incomplete:
catalog selection, delivery transport, completion saves, exam feedback, review,
mixed-unit attempts and offline actions do not yet pass hosted end-to-end acceptance.
The local mixed-unit path now pins ordered sources, attributes each deduplicated
question to its first selected version, and supports mixed-source history retry.
The local history repair now reconstructs questions from pinned, previously
published versions and offers page-scoped wrong-answer retry, including mixed sources;
older sessions without source metadata remain answer-only. The historical
delivery SQL is hosted; its matching Edge/client code remains local.
The offline checkpoint now requires a complete app-shell acknowledgement before
marking V2 content saved and lets students open a retained older copy after a
failed update. Synthetic tests and a cold browser reload passed locally;
published-content network-off and hosted acceptance remain outstanding.
The restricted delivery and V2 progress SQL are hosted on the existing project.
The delivery/uploader functions and a frontend preview are deployed; production
frontend and hosted end-to-end acceptance remain open. Keep the
broad V2 publication gate closed; only the narrow local capability above has
synthetic proof. The **12.4.a question runtime
foundation** was locally tested with synthetic content. Database
backup, scoped migration and matching Edge revision 9 are
done on the existing hosted project; a small authenticated private-upload path
passed. The additive private V2 draft-identity migration is also hosted; retry
of the previously frozen real draft remains a manual acceptance check.
Production frontend deployment and hosted boundary/stress acceptance remain
separate. The shared pure grading contract and private V2 practice/exam preview
are local; working restricted student delivery, structured saves and public V2 release
remain 12.4.b–c. See `docs/stage-12-4-runtime.md`. V2 authoring/private preview
does not itself authorize block-format publication. A successful
small upload does not establish maximum-candidate CPU/memory acceptance.
Stage 12.2's additive migration must precede its admin-client deployment;
do not create another hosted project. Production SQL and deployment need separate
authorization. Existing department mappings are explicit admin actions, not guessed
by the migration.

For the remaining V2 delivery work, follow the ordered, independently verified
checkpoints in `docs/stage-12-4-v2-completion-plan.md`. This is an execution
handoff for 12.4.b–c, not an extra stage or deployment authorization. In
particular, scoped publication uses `content_entry_publication` by placement,
bucket and entry; the older module-wide publication table is not the student
delivery head. Keep public V2 gated until restricted delivery, student runtime,
progress/offline behavior and private-ID reconciliation all pass. Have a human
review each checkpoint before asking another coding agent to continue.

Stage 12 acceptance: admin/student/guest permissions; unchanged existing admin
tabs; hierarchy and shared IDs; draft confidentiality; revision conflicts;
failed/retried uploads; incompatible imports rejected; existing and newly
published modules; account/navigation races; preserved saves; offline downloads;
desktop/mobile manual checks. No real content inspection is implied.

### 13 — Enrollment and personal dashboard

- **13.1:** Separate enrollment catalog with curriculum filters.
  - **13.1.a:** Department-first browsing spans Semesters 2–8 and groups results
    by semester; the semester filter is optional. Verify rename-safe matching,
    shared modules, Mechanical streams, empty semesters and hidden drafts/archives.
- **13.2:** Enroll/unenroll with duplicate protection.
- **13.3:** Dashboard limited to enrolled modules, with an enrollment prompt when empty.
- **13.4:** Preserve progress across unenrollment, renaming and shared placements.

Enrollment records are account-owned and distinct from future purchase permissions.

### 14 — Quiz release readiness

Verify repaired flows, dynamic curriculum, enrollment and offline behavior. Integrate manually reviewed CS content only when ready and live-compatible; otherwise release existing modules.

After this stage is complete, remind the user to revisit **Smart behavior**
(deferred on 2026-10-13). Decide the intended bundled/V2 selection rules and
whether to add version-safe repeated-miss counters; test legacy unseen filtering
and the zero-weight fallback. Do not change Smart before that discussion or
silently make it a prerequisite for finishing the core quiz. Keep stage numbering
unchanged; this is a post-readiness follow-up before Stage 15.

### 15 — Mobile approach and cost approval

Evaluate mobile packaging, test Android/iOS feasibility, and approve architecture and costs before implementation.

### 16 — Free quiz store release

Build the approved mobile packages; complete privacy, account deletion, accessibility, device/beta testing and authorized store submissions.

### 17 — Notes and lessons

Add searchable notes, tutorials and video resources using the established curriculum and enrollment structure.

### 18 — Paid modules and subscriptions

Define free/premium boundaries; implement protected delivery, verified purchases, restoration, expiry/refunds and applicable store billing. No paid content should depend on secrecy of public files or Drive links.

### 19 — Coding practice

Add exercises and an editor first. Separately approve automated execution, security and operating costs.

## Verification and approval gates

Approved scoped Sample bank UI repair (2026-09-16): clearer folder/answer cards,
selection highlighting and mobile navigation, matching curriculum-admin clarity.
No new sample formats, live scoring or data changes; see
`docs/stage-9-sample-explorer.md`. This maintenance does not advance the roadmap.

- Test admin versus student permissions, cross-account enrollment isolation, duplicate requests and account switching.
- Test shared modules, archived entries, empty modules, offline catalog recovery and preservation of historical progress.
- Keep samples excluded from real enrollment and student content.
- Use additive, reversible migrations tested locally before separately authorized production application.
- Each stage needs its own bounded implementation prompt and acceptance checks; later stages are roadmap commitments, not implementation-ready technical specifications.

Deviations from the earlier draft: Electrical is included; curriculum/enrollment precede launch and later stages are renumbered accordingly. This roadmap records approval, not implementation.

Stage 11's persistent curriculum design was approved and implemented locally. Content delivery remains Stage 12 and needs its own detailed implementation plan.
