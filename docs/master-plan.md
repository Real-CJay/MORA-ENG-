# Mora master roadmap

Approved direction recorded: 2026-09-09. This is the current roadmap; older
future-stage proposals are historical. Permanent guardrails remain in AGENTS.md.

Planning update approved: 2026-09-14 — gradual feature separation, R2 as the
planned image-upload provider, and bounded Stage 12 implementation units.
This approves the roadmap direction, not service activation or spending.

## Current position

### Post-quiz expansion order — approved 2026-12-12

- Owner approved re-ordering the post-release expansion stages: **Stage 17 Python coding practice & shared playground**, followed by **Stage 18 Interactive notes, LMS & curated academic library**, followed by **Stage 19 Course hosting platform, paid units/bundles & marketplace**.
- Opening non-`@uom.lk` public accounts (e.g., for pre-engineering course buyers) remains deferred until Stage 19; current `@uom.lk` verification rules stay unchanged.
- This updates roadmap sequencing only; it does not authorize implementation, hosted service activation, payment setup, or spending.

### Unified React UI direction — approved 2026-12-05

- Owner approved Option 1: consolidate Mora's UI into a **single shared Vite + React + TypeScript UI layer** compiled into `vendor/react-question/` on static hosting, while preserving all existing classic Supabase, curriculum, progress/storage key, grading runtime, and security services untouched.
- Bounded staged rollout:
  - **Stage A.1:** Shared `react-runtime.min.js` deduplication across live React bundles, `?v=204` offline cache-version sync, and `check_sync.py` dynamic React asset drift checks.
  - **Stage A.2:** New 3-step React Welcome Guide replacing `APP_TUTORIAL_STEPS` and `PROFILE_TUTORIAL_STEPS`, plus retiring quiz exit/archive legacy trapdoors and unstyled fallback controls.
  - **Stage A.3:** Unified React Home, Study Path, and Question Player/Results across bundled and V2 quizzes, retiring dormant legacy screen renderers.
  - **Stage B:** Motion and compositor scroll smoothness (Home carousel layering/title crossfade, Study Path platform ground-shadow separation, and removing the per-frame JS `scroll` layout-read/style-write loops without freezing visible mascots during scroll).
  - **Stage C:** Dead-code and root SQL/dev file cleanup plus `<1000px`/mobile Onlook review pass.
  - **Stage D:** Additive Schema V2 pluggable Playground component registry for `.tsx` interactive animations.

### Sign-in and You integration — 2026-12-04

- The approved preview is checkpointed at `e7842fd`. Local app v197 uses the
  redesigned sign-in and You screens on the existing auth and analytics routes.
- You uses saved flags, Smart Practice priorities, activity, verified module
  coverage, identifiable full-paper history and milestone progress. Intake
  selection and Admin correction use the new `student_intakes` migration.
  The migration has local database evidence and has not been applied to the
  linked Supabase project.
- Competitive batch and semester calculation remains the next verified stage.
  Offline competitive eligibility follows online rankings.

The v198 follow-up removes routes into the old You screens. Existing links
open the corresponding view within the current You design. The legacy
sign-in form no longer serves as a fallback.

### Deferred until UI design sign-off

- Extract questions from full past papers and assign them to Topic Mastery.
  Bring this item up at the UI design completion review after the owner confirms
  the UI designs are finished. The current study path uses existing topic assignments.

### Status at a glance — 2026-11-06

This is the current status. Superseded checkpoints are retained only in
[the historical record](release-history-through-2026-10-29.md).

- **Current work:** Owner requested restoration of the last checkpoint before
  DESIGN.md and then public publication. Revert commit `5308790` restores the
  tracked tree of `6c2c7d5`; the restored frontend is now public. Desktop remains
  the current design scope; mobile and animation polish remain deferred. Stage
  14's remaining hosted gates are open; no backend security activation is claimed.
- **Public app:** https://mora-eng.vercel.app — v159 / shell v167, runtime
  `6c2c7d5`, released from `5308790` on 2026-11-06.
- **Released deployment:** https://mora-46z8dwjrv-januparansindu-6726s-projects.vercel.app
  — production build promoted after staging verification. Its inspection URL
  and the secondary automatic alias retain Vercel protection; use the public
  address above. Earlier preview URLs are historical test deployments.
- **Built and verified:** curriculum administration, published paper/unit menus,
  Studio recovery, semester/module enrollment, account isolation, quiz controls,
  progress/history and offline recovery within their recorded test scopes.
- **Local version:** v159 / shell v167. The owner's typography correction bundles
  Inter 4.1 offline, increases desktop text sizes, fixes the dark/collapsing scroll
  header and replaces missed inline Admin styles. Legacy desktop practice now
  selects an ungraded option before Check invokes the existing grading/save
  handler, with pause locks and a fixed question frame. Mobile remains deferred.
  Demo 02 Home, semester
  catalogue, module/paper entry, session frame, results, You activity and account/admin
  components share the white/neutral/blue desktop system. You uses real calendar
  filters, with automatic scores and manual work separate; detailed analytics remain
  available. Session controls delegate to the existing engine, including pause,
  Finish and guarded exit. Mobile and motion polish remain deferred. The preceding v154
  Home/Modules integration was replaced after owner review. The preceding v152
  shared shell adds role-aware navigation using existing routes and leave guards.
  The preceding v151 / shell v159 math CPU protection
  compiles legacy/V2 formulas, previews and toolbar expressions in a bounded
  same-origin classic worker pool. Slow/oversized/unavailable jobs keep safe
  source with a warning; stale account/route/target results are discarded.
  The worker and protocol are required versioned offline shell assets.
  Input/output limits affect display only; stored questions, scoring, keys,
  progress and hosted services remain unchanged. See [safe formatting](safe-formatting.md)
  for deadlines, evidence and remaining browser/memory limits.
  A further local backend/security batch rechecks admin authorization around slow
  private work, hardens grading intake/limiter handling and deployment exclusions,
  and adds runtime/history credential checks. Hosted inspection was read-only;
  MFA/regrading/public activation remain pending. Frontend version is unchanged.
  See [security precautions](security-boundary-review.md) for evidence and holds.
  The preceding v150 contains unexpected KaTeX failures within their question.
  The preceding v149 rich-formatting repair passes
  through a shared safe HTML policy; the local upload validator rejects encoded
  script links and other executable markup. Content Studio has an offline,
  searchable KaTeX toolbar (901 examples / 17 categories), common formula buttons
  and live preview. KaTeX is locally updated to 0.19.1 with trusted extensions
  disabled and per-question macro isolation. Raw question/scoring/storage identities
  are preserved. See [safe formatting](safe-formatting.md) for limits and checks.
  The preceding v148 repair keeps legacy metadata inert across
  labels, cards, dialogs, image descriptions and action arguments; existing rich
  formatting/scoring/storage identities remain. See [metadata security](metadata-security.md).
  The preceding local security batch adds inert labels,
  account-pinned avatar completion, bounded/idempotent guest intake and compatible
  browser policies/vendor integrity. Its guest migration/API are not activated
  on the hosted app. Admin authenticator UI and matched SQL/Edge gates are prepared
  locally and tested synthetically; actual enrollment/recovery and hosted MFA
  activation remain open. Enforcement defaults off. See [admin MFA](admin-mfa.md)
  and [security hardening](security-hardening.md). Offline regrading is prepared locally;
  its migration, Edge function and trusted grading registry are not activated on
  the hosted backend. Existing results remain device-reported until regraded.
  See [offline score integrity](offline-score-integrity.md) for scope, activation
  prerequisites, remaining limits and local verification. Home, Profile, Analytics and Statistics
  use the approved automatic-score/manual-work policy. Statistics now includes
  published attempts and reports read errors through Retry. History captures
  queued receipts before cloud reads and has a ten-second read deadline.
  Enrollment read errors preserve confirmed selections, including invalid replies.
  Published delivery now times out after 30 seconds per request, including body
  reads; practice progress has a ten-second deadline and replay-safe receipt reads.
  Completed-attempt review reads also have a ten-second deadline; earlier-page
  wrong-answer retry controls remain usable after loading later response pages.
  Smart now uses retained mistake history: wrong adds 2 (cap 10), correct
  multiplies difficulty by 0.7, priority is 1 + difficulty, unseen priority 5.
  New Smart completions also invalidate older priority reads, preventing stale
  results from replacing newly saved work. See [Smart practice](smart-practice.md)
  for local verification and the unapplied
  backend migration. Earlier cache/date/enrollment repairs remain.
  See the [current bug audit](2026-10-31-framework-bug-audit.md) for the fixes,
  regression coverage, local checks and verification limits. Local synthetic
  browser acceptance passed on 2026-10-31 after tool access recovered; no hosted
  update is authorized.
- **Automatic enrollment:** the toggle and backend support exist; live module
  defaults have not been enabled. This is not a claim that every first-semester
  module is already automatically assigned.
- **Content:** 379 classified questions have local V2 candidates; preparation
  is not publication. Electrical has no bank. Mechanics 2019 remains held;
  recovered figures remain excluded. Academic approval belongs to the owner.
- **Januda Ayya:** The owner authorized a local tutor build with category-based
  model routing and administrative controls. Provider activation and phone
  Studio authoring remain deferred.
- **Authored hints:** New V2 questions use two progressive hints in Content
  Studio. Existing questions remain untouched; the owner will re-add them after
  this authoring change. Published V2 attempts reveal the hints in order;
  revealing one marks the attempt Assisted in results and personal history,
  leaving its academic score unchanged. V2 attempts remain outside the current
  public leaderboard. The Admin option for offline ranking is a later stage.
- **Working direction:** local development and verification only, per owner on
  2026-10-30. Do not ask routine deployment/push questions. Hosted rollout,
  secondary-origin changes, public promotion and recovery checks are deferred
  until explicitly requested. Stage 14 is not declared released or complete.
- **Local follow-up:** enrollment loading now avoids reporting zero enrollment
  while authentication/membership is pending. This edit is deployed on the current protected v130 preview; signed-in delayed reload passed on 2026-10-30.
- **Next:** verify the Android TWA toolchain and settle Stage 15 identity/cost
  decisions; local Smart work is implemented. Then Stage 16 free store release,
  Stage 17 Python coding practice, Stage 18 interactive LMS/notes & academic
  library, and Stage 19 course hosting/marketplace & paid access (re-ordered
  2026-12-12; public non-`@uom.lk` accounts remain deferred until Stage 19).
  These remain plans, not implementation approvals.

See the release checklist's latest staging record for evidence and limits.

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

- Keep static hosting with classic service/engine scripts, the existing Supabase
  backend, and the owner-approved Vite + React + TypeScript UI layer compiled
  into `vendor/react-question/`. Database-driven content is compatible with
  static hosting. No Next.js/SSR migration, backend rewrite, or second
  application is planned.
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

Current implementation: curriculum administration, Studio upload/validation,
explicit free-content publication and published student delivery are implemented.
One CS paper is published. Older private-only/local-only checkpoints have been
removed from this active plan. Remaining release acceptance is tracked in
[the current checklist](release-readiness-checklist.md).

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

### Smart follow-up decision - approved 2026-10-31

Owner selected Option B: consistent Smart selection plus version-safe mistake
history and gradual priority reduction. Owner correction: a correct answer lowers
priority; it never resets or erases prior mistakes. Correct-answer decay is
D = 0.7 * D, per the owner. The approved policy is implemented locally in v143 with
isolated database, storage and selection regressions. See [Smart practice](smart-practice.md). Stage 14 hosted gates remain deferred;
Stage 15 Android-first feasibility planning is now approved; Stage 16 has not
started. See the approved contract in the current framework audit.

### 15 — Mobile approach and cost approval

Owner choice (2026-10-31): Android first, using a Trusted Web Activity around the
existing PWA. Architecture evaluation is approved; fees and publishing are not.
See [Android TWA feasibility](android-twa-feasibility.md) for local tool/manifest
evidence, signing/site requirements, current costs and outstanding checks.
iOS packaging is deferred. Complete toolchain/identity/cost decisions before
Stage 16 implementation; no native package has yet been built.

### 16 — Free quiz store release

Build the approved mobile packages; complete privacy, account deletion, accessibility, device/beta testing and authorized store submissions.

### 17 — Python coding practice and shared playground

Add HackerRank-style past-exam Python coding exercises, an editor, and a reusable Python playground component that can later embed directly into LMS notes and quiz explanations. Separately approve the execution boundary (client-side WebAssembly vs. server-side judge), CSP updates, security limits, and any operating costs before implementation.

### 18 — Interactive notes, LMS and curated academic library

Add searchable `notes.sahithyan.dev`-style notes and tutorials embedding KaTeX, existing interactive engineering playgrounds, and Stage 17's Python playground within the established curriculum and enrollment structure. Split large free academic archives by media type (e.g., unlisted video embeds for permitted original *kuppi*, bounded R2 storage for compressed core PDFs, and curated institutional/cloud deep links for bulk archives) rather than attempting single-host free bulk video streaming.

### 19 — Course hosting platform, paid units/bundles and marketplace

Open non-`@uom.lk` public accounts as a separate tier (keeping `@uom.lk` verification for UoM-scoped access), define free/premium and creator-owned content boundaries, and implement protected video/live-class delivery, unit-wise and bundle entitlements, verified purchases (local gateway + bank-transfer verification), creator payout ledgers, refunds, and Play Store consumption-only/billing compliance. No paid content should depend on secrecy of public files or Drive links.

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
