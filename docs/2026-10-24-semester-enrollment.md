# Semester enrollment and personal navigation — 2026-10-24

The owner approved option A (join semesters, then choose modules), the proposed
home/navigation changes, and removable automatic module defaults. This is a
scoped refinement of enrollment before resuming Stage 14 acceptance; no roadmap
stage is added or renumbered. The Mechanics 2019 paper stays held for owner review.

## Student behavior

- Home has Start Practicing and Leaderboards. The two former Past Papers / Target
  Quiz shortcuts become Browse Modules and My Modules; Januda Ayya stays in place.
- My Semesters shows only confirmed semester memberships. Personal semester views
  show only selected modules in that semester. Browse Modules remains the place
  to discover all published curriculum, including free guest access.
- Browse Modules is semester-first, then department/stream where applicable.
  Join the chosen semester/context before selecting modules. Multiple semesters
  can be joined. My Modules groups selected modules under those semesters.
- A semester appearance can enable Auto-enroll. Joining applies its applicable
  common/department/stream defaults in one transaction. Students can remove those
  modules. Refresh, reload and a repeated join do not re-add a removed default.
- Leaving a semester hides it from personal views and retains module selections
  and all progress. A subsequent explicit rejoin is a new join and applies the
  current defaults. Changing department/stream uses leave and rejoin.
- Module enrollment remains canonical across shared appearances: removing a
  shared module removes its selection from other joined semesters too. The UI
  explains this where the module appears in multiple joined semesters. Question
  data, progress keys and owning content versions are never duplicated.
- Existing module selections are retained without guessing semester membership
  from shared placements. Students explicitly join the semesters they want.

## Admin and data contract

Admin → Curriculum → the module's **Manage appearance** editor contains
**Auto-enroll students**, saved through **Save appearance**. It is per appearance,
not a global change to the shared module. The existing admin-only revision-aware
write path checks a strict boolean and rejects stale revisions.

The local CLI-created migration is
`supabase/migrations/20261024062800_semester_enrollment_defaults.sql`:

- Adds `curriculum_placements.auto_enroll`, default false. No real module's flag
  is enabled, no new curriculum is seeded, and no existing selection is changed.
  The owner chooses which Semester 1 modules should be automatic in admin.
- Adds account-owned `user_semester_enrollments`, keyed by user/semester, with
  optional department/stream context, ancestry foreign keys and supporting
  indexes. RLS permits own SELECT/INSERT/DELETE with published ancestry on insert;
  UPDATE and anonymous access are not granted. Archive does not delete history.
- Adds the authenticated, SECURITY INVOKER `enroll_semester` RPC. It pins the
  expected account to `auth.uid()` so an account switch cannot enroll the new
  account using an earlier click. Semester/default-module insertion is atomic;
  duplicate joins do not reapply defaults. Published ancestry is checked even
  for an admin acting as a student. Other departments/streams are excluded.
- Keeps the existing canonical `user_module_enrollments` table and all progress,
  receipt, session, auth and scored-question storage shapes unchanged.

Changing an Auto-enroll setting applies to **future joins**, not current members.
Turning it off never removes existing selections or progress. It does not grant
paid access, expose drafts or publish a paper.

The dedicated classic-script semester client clears account state immediately,
rejects stale responses, bounds requests and confirms mutations by reading back.
An unconfirmed or failed change is not displayed as saved. It does not queue
offline enrollment writes. Missing migration errors are explicit. Older snapshots
without the new optional boolean remain readable; malformed booleans are refused.
Earlier pure catalog helpers remain available to existing tooling, while the
live app calls the new semester-first view. No module-system/build rewrite.

Frontend assets are **v126 / shell v134**, now on the authorized protected preview
recorded below. The new client is precached, and
the existing `/catalog` navigation now uses the offline app-shell fallback.
Hosted production frontend remains on its separately verified v114 release. The
database migration is now hosted as recorded below; frontend deployment is
separate.

## Verification and repeatable checks

- `node --test tests/semester-enrollments-*.test.cjs` covers actual migration SQL,
  strict defaults, account-pinned RPC ownership, guest/admin/student permissions,
  failed joins, duplicate/removable defaults, scope, shared identities and client
  request/account races. The views test covers the personal semester intersection.
- The existing enrollment-progress database regression now applies this migration
  and verifies real legacy/V2 history, counters, receipts, source versions and
  attempt review remain identical through semester joins/leave/rejoin/defaults.
- `node tests/semester-enrollments.browser.cjs <playwright module directory>`
  uses actual classic-script views/services and click handlers with synthetic
  accounts/catalog at 1280 and 390px. It checks navigation, defaults/removal,
  personal filtering, shared modules, department/stream and account isolation,
  plus real responsive viewport width and unclipped controls. No hosted requests.
- The existing synthetic curriculum-admin browser script now saves Auto-enroll
  and verifies only the selected appearance changed. Existing dashboard/pending-
  progress browser acceptance is retained. Generated screenshots/reports belong
  under ignored `.local-reports`, not the live app or content banks.
- Run syntax/diff checks and `python -B tools/check_sync.py --all --base HEAD
  --reviewed --inventory --output .local-reports/2026-10-24-semester-enrollment-sync.json`.
  A local regression pass does not certify hosted or physical-device acceptance.

## Manual acceptance and rollout

The frontend is available **locally and on a protected preview**, with the
migration applied to the existing hosted backend. Reload
`http://localhost:4173/catalog` if an earlier migration-unavailable
message remains. Use `localhost`, not `127.0.0.1`, for the allowed local origin.
No first-semester modules have been chosen as automatic: all flags start off.
Existing manually selected modules are retained; join Semester 1 to display them
in the personal semester views. Students can select additional modules there.

Check the local app against the migrated backend:

1. Admin → Curriculum → Semester 1 → a chosen module → Manage appearance. Enable
   Auto-enroll students → Save appearance → reload. Expect the flag retained for
   this appearance only. Turn it off and save to check the opposite direction.
   Do not enable real modules merely to complete an automated test.
2. As test student A, open `http://localhost:4173/catalog` → Semester 1 → Join.
   Open My Modules: expect automatic modules plus any retained manual choices.
   Remove an automatic module, reload and expect it to remain removed.
3. Home → My Semesters should contain only joined semesters. Open one: expect
   only selected modules. Add modules returns to that semester's catalog.
   Browse Modules still exposes published choices; past/target modes remain
   inside the module. Verify keyboard activation and phone-width layout.
4. Leave a semester: expect it hidden from My Semesters, with quiz history kept.
   Rejoin: expect current defaults applied. Test account B must not see A's
   selections. Check failures/retry and unchanged history after switching back.
5. Use synthetic fixtures for additional semesters, shared modules and departments
   until real published curriculum exists. Do not fabricate live curriculum for
   acceptance. Check actual signed-in reload and a physical device separately.

Frontend deployment, enabling live defaults and real-content publication remain
distinct rollout actions. Stage 14 remains open, including the
earlier inconclusive phone offline check; this work does not mark it complete.

## Authorized hosted migration — 2026-10-24

The owner authorized applying the prepared migration to the existing **MORA
QUIZ** project `zjjvtqcuaqyccxdklvbs`. The project was ACTIVE_HEALTHY and the
required parent tables/constraints and prior curriculum writer were present.
The new table, column, RPC and migration entry were absent before application.
The verified feature was committed as `fe1c4b9` before applying SQL.

| Local source | Hosted tracking version | Result |
| --- | --- | --- |
| `20261024062800_semester_enrollment_defaults.sql` | `20261024074551` | Applied as `semester_enrollment_defaults`; stored SQL exactly matches source after CRLF/LF normalization. |

Source SHA-256: `3c6644e6ddf3b5a7f190eb93cb9398261d276b184b8817d7744dec6d33c77c6c`.
The MCP tracking timestamp differs from the CLI-created local source timestamp;
do not apply a second copy to reconcile that naming difference.

Verification:

- The precommit compatibility report matched the exact source snapshot: 33 suites
  passed, 401 counted tests plus inventory checks; 38 referenced classic scripts
  and worker passed syntax checks, and the diff check passed. Synthetic browser
  checks passed at desktop and phone widths. These results belong to the feature
  source committed as `fe1c4b9`; the report's original fingerprint used its parent
  HEAD and is not a fresh postcommit report.
- Hosted metadata confirms RLS, one composite primary key, four foreign keys,
  four indexes and three owner policies. Authenticated SELECT/INSERT/DELETE and
  RPC execute are granted; UPDATE and anonymous table/RPC access are denied.
  The RPC is SECURITY INVOKER with an empty search path. Both private writer
  functions deny direct application-role execution. `auto_enroll` is a NOT NULL
  boolean with default false. No flags or semester memberships were backfilled.
- A successful hosted rollback-only transaction checked account-pinned RPC
  refusal, own join, duplicate join, unchanged module selections with defaults
  off, cross-account read isolation, and anonymous table/RPC denial. It used
  existing student identities internally without returning account records.
  All membership writes were rolled back; no defaults were enabled or retained.
- A broader proposed rollback probe including removal and temporary flag changes
  returned connector `Invalid or expired requestState`; it is **not** claimed as
  passed. A subsequent read confirmed no running probe, no semester memberships
  and all defaults off. Removable defaults, leave/rejoin, scoped defaults,
  unauthorized writes and progress preservation remain covered by the actual
  migration's synthetic database tests and browser tests, pending signed-in
  hosted UI acceptance. The successful reduced hosted probe used no delete or
  curriculum-setting operations.
- Anonymous REST access to the new table resolves and returns HTTP 401 / `42501`
  with the allowed `http://localhost:4173` CORS header. Published placement
  metadata returns HTTP 200 with boolean flags, all false. The read-only network
  probe required execution outside the network-restricted sandbox.
- Security advisors are unchanged: 15 existing no-policy notices and the existing
  [leaked-password protection warning](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).
  Performance advisors introduce only three informational
  [unused-index notices](https://supabase.com/docs/guides/database/database-linter?lint=0005_unused_index)
  for the new FK support indexes before real use; there are no new missing-FK-index
  or policy-performance warnings. Existing performance findings remain outside
  this scoped migration.

No frontend or Edge deployment, Git push, auth setting change, question/progress
rewrite or paper publication occurred. The Mechanics 2019 review hold remains.
Signed-in reload/account switching and physical-device acceptance remain open;
SQL role checks do not certify those browser flows.

### Subsequent authorized protected preview — 2026-10-24

The owner explicitly approved deploying the prepared runtime subset and allowing
only its resulting HTTPS origin for delivery. This is a subsequent frontend
operation; the preceding paragraph describes the database-only operation.

- Source: `a5f1406b4416355da8cdd6fe76566b4f899a61da`, assets v126 / shell v134.
- Existing Vercel project `mora-eng` / `prj_OZGTl2s4mt9K3CODLPS16GoBGbfU`, team
  `januparansindu-6726s-projects`; deployment `dpl_62nrRF3yEuD6S7CaQBCW2ouPg3Sq`, READY,
  preview target (API represents this as null), source CLI. No alias was assigned.
- [Protected preview](https://mora-ibs4a5c2x-januparansindu-6726s-projects.vercel.app).
  Existing Vercel SSO protection is retained. Anonymous HTTP redirects to Vercel
  login; the in-app browser also showed that login. This is not an app failure,
  and no agent-run authenticated hosted browser pass is claimed. The subsequent
  owner-confirmed physical-phone result is recorded below.
- Package: 231 runtime files, 133,310,617 bytes. Included files are byte-exact from
  the source commit. The 12 recovered Mechanics 2019 figures were excluded under
  the owner's hold; new V2 paper candidates, test/dev harnesses, docs, exports,
  reports, SQL, Edge sources and scratch work were excluded. The CLI dry run
  exactly matched the approved manifest and ignored local project-link metadata.
- Fresh exact-source compatibility: all 33 mapped suites passed; the report was
  CURRENT before rollout. All 38 packaged index-script/worker syntax checks passed.
  These are source/static checks and do not close hosted/device acceptance.
- Authenticated Vercel HTTP checks verify runtime asset hashes, direct routes,
  worker/manifest, missing assets, private-path exclusions and a held-figure 404.
  Root HTML has byte-exact app source followed only by Vercel's feedback script.
  `cleanUrls` redirects excluded dev HTML to an ordinary app-shell route; its
  actual CSS asset remains 404. Neither behavior exposes the excluded harness.
  The initial strict HTML/404 checks were corrected only after identifying these
  platform behaviors; they are not recorded as an initial clean pass.
- Added only the new exact origin to `DELIVERY_ALLOWED_ORIGINS`. The previous
  non-secret public-origin list was matched exactly against its stored SHA-256
  digest before appending. Existing origins were preserved, and all other setting
  digests were identical before/after, including uploader/local/preview settings.
  No credential value was inspected, and no Edge source was deployed.
- Preview, production, localhost and all three prior delivery-preview origins pass
  preflight; an unrelated origin remains 403 without allow-origin. Guest metadata
  returns one published CS past paper and zero past-unit/target entries, all 200
  with the exact preview origin. No question body, attempt or progress was read
  or written by those probes.
- Production remains deployment `dpl_Cwc3t8sh1fLmnGhY1EyVsbtX2M2M` / source
  `99b65ed4a84e7a96fa2c2f64298d0469ccbc26f7`. Both the provider listing and
  `https://mora-eng.vercel.app` still confirm v114. No production promotion,
  Git push, real-default activation or paper publication occurred.

Local signed-in browser checks before rollout passed for a new synthetic student:
join/select/reload, removal persisting after reload, leave/rejoin retaining the
canonical selection, and `/admin` denial. A normal same-tab A → sign-out → B →
sign-out → A round showed only Mechanics for A and only Mathematics for B, with
personal views clearing after sign-out. Those two disposable test accounts remain;
no admin selections or progress were changed. These local-frontend results do not
certify the new preview's authenticated browser session.

Generated file hashes, CLI dry run, deployed HTTP results and delivery probes are
under ignored `.local-reports/stage14-preview-a5f1406/`; no credentials or browser
sessions are part of the package.

#### Check on a physical phone

1. Open the protected preview link above. Sign into Vercel with existing project
   access, then sign into the app normally. Do not disable deployment protection.
2. Browse Modules → Semester 1 → Join (if needed) → enroll a chosen module →
   My Modules → reload. Expect only this account's joined semester and selections.
3. Browse Modules → Computer Science → published past papers → source downloads.
   Download an already reviewed source while online; wait for offline-ready
   confirmation. Do not use the held Mechanics paper or publish new content.
4. Close the app, enable airplane mode and reopen the same preview. Expect the
   saved source and unit menu to open. Reconnect and check saved state. Actual
   quiz/history/sync acceptance remains an owner-controlled part of Stage 14.
5. Report phone/browser, exact URL and the first failed step, or confirm the steps
   passed. Physical touch cropping, source review and the remaining Stage 14 gates
   remain open; preview READY and static checks do not complete them.

#### Owner-confirmed physical-phone result — 2026-10-24

The owner replied **"works"** to the specific acceptance request for this exact
protected preview: download the published Computer Science source while online,
wait for offline-ready confirmation, close the app, enable airplane mode and
reopen it, then confirm the saved paper and unit menus load. Record this scoped
physical-phone offline paper/menu check as **PASS, owner reported**. Phone model
and browser were not supplied. No agent-run phone automation pass is implied.

This supplies physical-device evidence for the named flow on deployment
`dpl_62nrRF3yEuD6S7CaQBCW2ouPg3Sq` (source `a5f1406`, v126 / shell v134).
The older local mobile automation timeout remains a historical inconclusive run;
it is not the result of this manual preview check. Offline quiz completion,
pending-save/reconnect exactly-once sync, failed-update retention and physical
touch cropping are **not** confirmed by this reply. Stage 14 and the Mechanics
2019 owner-review hold remain open. No further deployment or production promotion
is authorized by the acceptance reply.

#### Owner-confirmed offline completion and sync — 2026-10-24

For the same protected preview/deployment, the owner subsequently replied
**"yes they are saved"** and selected **"Passed: queued offline and appears once
after reconnect/reloads"** in response to the specific signed-in phone workflow:
complete a short saved Computer Science practice attempt in airplane mode, wait
for **Progress queued for sync**, reconnect in the same account without finishing
again, then open Quiz History and reload twice. Record offline completion,
queued progress, reconnect persistence and one history entry after both reloads
as **PASS, owner reported**. Phone/browser and server receipt IDs were not supplied;
this is not an independent server-row audit or an agent-run phone test.

This closes that bounded manual offline-save/reconnect/history check on v126 /
shell v134. Failed-update retention, physical touch cropping, the remaining
applicable Stage 14 gates and the Mechanics 2019 review hold remain open. No
application/schema change, new deployment or production promotion followed this
confirmation. Only this evidence record was updated; application tests were not
rerun for this documentation-only change. The documentation diff check passed.

#### Failed-update checks and next phone acceptance — 2026-10-24

On source `1f6cd67` (application still v126 / shell v134), the focused command
`node --test --test-name-pattern "failed update and stale version" tests/published-cache.test.cjs`
passed its one selected regression. It verifies that corrupt image bytes and a
missing required shell leave the previous downloaded source ready, a healthy
retry replaces it, and stale/conflicting versions cannot displace it.

An ignored verification script evaluated the actual worker from `cf221a0`
(shell v133) and the current worker (shell v134) against shared modeled Cache
Storage. Both a required script's network interruption and HTTP 404 rejected
installation without deleting the previous shell or claiming clients. The old
worker continued serving its old offline index. A healthy retry tolerated
optional font/icon failures, retained the old shell until activation, then
served the new offline index. The persistent synthetic subject survived all
cases. Result: **PASS, controlled VM lifecycle simulation**. Cache API atomicity
and the browser's install/activate dispatch are modeled; this is not a native
browser/phone update rollout or rollback acceptance result. No worker fix was
needed. Evidence: ignored `.local-reports/failed-update-check.cjs` and
`.local-reports/failed-update-result.json`; script SHA-256:
`1ae83ded738f37c0c8de6dd1b5f53eb89d367362da6c854571b7b7a4c29c0533`.

Prepared a one-page synthetic PDF and matching one-question V2 JSON under ignored
`.local-reports/phone-crop-check-2026-10-24/`. The JSON passed the current schema,
the current Studio destination check for Maths / pastUnit / registered unit 1,
and the one-required-asset assertion. Poppler rendered the PDF; visual review
found all labels, target shapes and instructions legible without clipping.
Poppler emitted a Symbol display-font warning, but the page uses Helvetica and
the inspected output rendered correctly. No real paper was inspected or changed.

The next owner check is on the existing protected preview, not a new deployment:
open `/admin` → Content Studio from a fresh blank workspace, choose Semester 1 /
Mathematics / existing unit 1 (Real Analysis) / pastUnit, paste the synthetic JSON
in Setup and choose **Validate full JSON & open cropping**. In **4. Guided
Cropping**, select the synthetic PDF, finger-drag the blue target and tap **Save
Crop**. Expect a thumbnail and saved status. Zoom to 180%, wait for autosave,
reload and **Local workspace recovery → Restore** the synthetic workspace. Expect
the crop and zoom to return, and reselect the PDF to render it again. Remove only
the synthetic crop, wait for autosave, reload and Restore again: expect Pending
without a thumbnail. Do not use Save now to satisfy the autosave check. Preserve
existing real workspaces; use the synthetic workspace's timestamp when restoring.
The artifact README contains the complete steps and expected messages.

Physical finger Save tap, zoom/recovery/removal and PDF reselection remain
**pending** until the owner reports results. Fixtures remain local and must not
be uploaded/published or put in real quizzes/progress. No production code,
backend setting, deployment, live default, or Mechanics review status changed.
Only this tracked evidence document changed; the full application suite was not
rerun. Stage 14 remains open.

#### Owner defers phone authoring acceptance — 2026-10-25

The owner requested that phone uploads be left for later, if wanted. Defer the
physical-phone Studio cropping/authoring acceptance described above and do not
request it again unless the owner resumes phone authoring. Its status is
**DEFERRED, NOT TESTED**, not PASS. The prepared synthetic fixtures may be reused
then. The earlier phone student-flow checks (offline menus and exactly-once
reconnect/history) retain their recorded owner-reported PASS results.

This records the owner's verification priority; it does not remove or disable
Studio, certify phone authoring, or declare Stage 14 complete. No runtime,
deployment, backend, curriculum or content change is requested. Only this local
evidence record changed; no application tests were needed or rerun. The document
diff check passed.

The security choices follow the current [Supabase database function guidance](https://supabase.com/docs/guides/database/functions)
and [RLS guidance](https://supabase.com/docs/guides/database/postgres/row-level-security).
The [changelog](https://supabase.com/changelog) was checked; no SDK or platform API
upgrade is part of this feature.
