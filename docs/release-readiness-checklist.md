# Unified quiz release-readiness checklist — 2026-10-15

This is a checklist for the existing Stage 12 acceptance work, Stage 13 and
Stage 14. It adds no stage, app behavior, curriculum data or deployment approval.
Use synthetic content for agent-run checks. Academic review of real questions,
answers and figures belongs to the owner; do not copy that content into reports.

## Evidence baseline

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
  [enrollment refinement](2026-10-24-semester-enrollment.md). The earlier phone
  offline timeout remains unresolved; it is not superseded by enrollment tests.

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

Status values: **documented local**, **documented hosted**, **open**. A previous
check proves only the revision and environment named in its evidence record.

| Gate | Current evidence | Required acceptance |
| --- | --- | --- |
| Candidate identity and regression | Local candidate includes published source-limit repair at assets v125 / shell v133; earlier 26-suite baseline belonged to `1918e19`. | Record the exact candidate commit, asset/shell versions, syntax/diff results and fresh compatibility report. Resolve every failed, REVIEW NEEDED or UNMAPPED result. |
| Dynamic curriculum and routes | Published CS guest menu was checked on production v114; local v121 includes later parity and Stage 13 catalog/enrollment/dashboard. | Verify published/empty/archived entries, shared placements, semester/department navigation, direct links, Back/Forward, stale catalog responses and account switching on the same candidate. Do not create duplicate question banks. |
| Stage 13 enrollment | Stages 13.1–13.4 are locally implemented/verified; database migration `20261021144623` is hosted with role/duplicate checks verified. Authenticated browser acceptance and frontend rollout are open. | Accept duplicate-safe account-owned enrollment, catalog, enrolled-only dashboard and preserved progress in the signed-in browser on the exact candidate. Check cross-account isolation and draft/archived exclusion before Stage 14 signoff. |
| Existing and V2 quiz flows | Local synthetic practice/exam, menu and save tests; guest hosted menu only. | On the exact candidate, verify bundled quiz/history remains intact; V2 full paper stays in source order; selected-unit Standard/Weak/Smart and count controls use the correct immutable versions; exam feedback stays locked until submit; timer, retry, timeout and double-submit behavior remain correct. Smart redesign is deferred. |
| Account saves and permissions | Synthetic two-account/receipt tests and limited hosted read-only checks. | With authorized test accounts, verify admin/student/guest boundaries, account switch, interrupted/lost receipt retry, history/review, guest import and unchanged legacy totals. Confirm drafts are not publicly readable and no failed save is presented as synced. |
| Offline and update resilience | Local cache tests and documented hosted guest menus. | Download complete published sources, cold reload with network off, open paper and derived-unit practice, retain pending saves, reconnect/sync once, and confirm a failed source or shell update keeps the previous working copy. Test missing images and retry. |
| Studio authoring and publication | Local recovery/crop tests; hosted uploader/delivery exist and one paper was documented public. | If the candidate ships Studio, verify crop drag, Save tap, zoom, autosave/restore/remove and PDF reselection on a physical touch device. If integrating additional reviewed content, separately approve and verify admin preview, explicit publish, guest/student delivery, revision conflict refusal and rollback to the prior immutable version. Do not publish or alter real content merely to complete this checklist. |
| Real content | CS publication is documented; academic correctness is outside agent testing. | Owner reviews the exact live paper, answer keys, figures, unit labels and intended availability. Integrate further CS content only when manually reviewed and live-compatible; otherwise release existing modules as the roadmap permits. |
| Hosted rollout and recovery | Production v114 rollout documented; local v122 is newer. Previous deployment is recorded as a rollback target, not a tested rollback. | After separate authorization, stage the exact reviewed candidate, verify assets/routes/CORS and role flows, promote that same build, then check the production alias and actual rollback path. Record deployment IDs, backend revisions and observed results. No push, migration or deployment is implied here. |

## One consolidated manual acceptance round

Prepare an admin account, two distinct student accounts, a guest session, a
physical touch device and a reviewed paper. Record the exact URL/revision in
the result. Use local or staged frontend for pre-rollout checks; repeat the
applicable flows on production only after an authorized rollout.

1. Open `/admin` → Content Studio on the candidate. With synthetic image-bearing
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
