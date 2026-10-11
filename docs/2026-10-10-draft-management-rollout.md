# Draft-management hosted rollout — 2026-10-10

## Completed

- Existing project: `zjjvtqcuaqyccxdklvbs`; no new project or paid service activation.
- Applied the committed `20261008093950_content_draft_management.sql` migration through the hosted migration API. Hosted history records it as `20261010170355 content_draft_management`.
- Deployed the committed `content-upload` bundle from `1c1cb39` as revision 18, replacing revision 17. The previous revision's bundle is retained locally for rollback.
- Preserved existing custom authentication: the function verifies the supplied bearer token through Auth, and protected SQL checks the admin flag. Service credentials remain server-side.
- No frontend deployment, push, actual paper publication, draft hiding or deletion occurred in this rollout.

## Backup and limitations

The local custom-format archive is `.local-reports/supabase-backup-20261010-pre-draft-management-postgres.custom` (452,988 bytes), SHA-256 `AD3CB52E540EC546D0E00BF314377CABD3C85A41872DD02DBD15824D2CBE3523`.

It contains schema and data for `public`, `mora_private`, and `supabase_migrations`. Its archive table of contents was verified, including private drafts and user profiles. A full restore was not exercised. Managed Auth/Storage schemas, cluster roles and R2 files are not included; this is an application backup, not a complete service disaster-recovery backup. Initial broader attempts failed on permissions and are not valid backups.

Official PostgreSQL 17.11 binaries ran after the owner disabled Windows Smart App Control. The owner should re-enable that protection now; no security-setting modification was performed by the agent.

## Verification

- 16 synthetic tests passed across draft management, upload operations and publication.
- The full compatibility checker passed all 26 affected suites, including 52 content-validation tests and 33 Studio tests. Diff checks passed. Reviewed scratch/unused highlight paths remain excluded under the existing compatibility manifest.
- Syntax checks passed for the upload entry point, core and R2 adapter.
- Hosted lifecycle RPC execution: denied to `anon` and `authenticated`, allowed to `service_role`; direct removal-table reads denied to all three.
- Removal-table RLS is enabled. Intentional no-policy private tables remain accessible only through restricted functions.
- Hosted unauthenticated draft-management request returns 401 `SIGN_IN_REQUIRED`.
- `http://localhost:4173` preflight returns 204 with the matching allow-origin header.
- Admin draft listing still returns nine owned validated drafts.
- Post-rollout metadata: 16 draft records, zero published versions and zero removal operations.
- Existing leaked-password-protection warning remains unchanged and outside this rollout. See Supabase's password-security guidance: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection

## Manual acceptance — hosted backend, existing local frontend

1. Reload the existing local `/admin` page while online; open Content Studio → Public Release → Find my private drafts.
2. Hide one unwanted draft. It should leave the normal list; use the hidden-draft view and Restore to bring it back. Hiding must not delete its files.
3. Only for a draft you truly want removed, select permanent deletion and confirm. The first request starts a 75-second safety delay while old signed upload tickets expire. Retry deletion after the displayed time. A completed operation removes its private files; failures must retain a retryable operation. Published versions must refuse deletion.
4. Select and recheck the intended eligible draft. Refresh publication status. No new upload should be created merely by recovery/recheck.
5. Publication is not certified fixed by this rollout. If `UPLOAD_INTEGRITY` remains, preserve the draft and report the action/error before retrying repeatedly. Do not disable integrity checks or rebuild question content blindly.

## Remaining work

- Identify the exact R2 metadata/hash mismatch causing the reported `UPLOAD_INTEGRITY`, using metadata-only diagnostics. Do not inspect real question text or figures.
- Placement, entry and required unit publication must use the confirmed scope action; their existence alone does not mean they are published. Do not create duplicates.
- Touch-cropping changes remain pending in the worktree and are not part of the deployed backend bundle.
- The previous content-validation timeout did not recur: the fresh complete checker passed. Automated checks still do not substitute for hosted authenticated acceptance.
- Real-content authenticated hide/delete/publication acceptance is still a user check; no real draft was mutated to prove it automatically.

## Deviations and escalations

The backup was narrowed to application schemas because the first native dump omitted the CLI's role switch and hit permission errors. The final attempt uses the CLI's supported `postgres` role switch. Hosted rollout was limited to the previously approved committed backend; pending frontend changes and unrelated scratch files were left alone.

Publication integrity and pending frontend acceptance remain open. This document does not mark Stage 12.4 complete.

## Metadata-only integrity diagnostics — 2026-10-11

With separate user approval, deployed `content-upload` revision 19. Only the upload entry point and R2 adapter differ from revision 18; the earlier bundle is retained locally for rollback. No database, frontend, content or access-policy changes were made.

When an R2 HEAD size/type comparison or GET type comparison fails, the server logs the fixed event `UPLOAD_INTEGRITY_METADATA`. Its closed payload includes only operation, whitelisted file category, expected/reported byte counts, length-header presence and size/type comparison booleans. It contains no filenames, object keys, URLs, tokens, hashes, question text, provider header text or image bytes. Logging failure cannot change the rejection. Existing integrity checks and the client-visible 409 `UPLOAD_INTEGRITY` remain unchanged; this is diagnosis, not a publication repair.

The 17 focused upload/publication/draft-management tests passed, including mismatch, absent-header, privacy, logging-failure and successful-check cases. Hosted localhost preflight returns 204 and an unauthenticated publication request returns 401. Existing custom bearer authentication and service-only SQL calls remain unchanged.

The deployed revision 19 source matches the tested bundle. At that diagnostic checkpoint, the full compatibility run passed 25 suites but the content-validation group exceeded the checker's 60-second deadline; that run was not a full PASS, and commit was withheld. Do not mix in the pending cropping work or waive the timeout silently.

Running the content-validation group separately completed all 52 tests successfully in 63.15 seconds. This identifies a checker deadline issue for this run, but does not replace a successful required checker or authorize changing its timeout within this diagnostic-only scope.

To capture the cause, retain the selected draft and loaded verified preview, then click Publish publicly once. Do not re-upload it or recreate folders. The administrator may still see `UPLOAD_INTEGRITY`; inspect the new server metadata log to identify the failing comparison before implementing a repair. No real publication was attempted by the agent.

## Missing HEAD size fallback — 2026-10-11

The owner's retry produced `UPLOAD_INTEGRITY_METADATA` records in `function_logs` (not `function_edge_logs`). Both manifest and pack HEAD responses omitted `Content-Length` while content types matched. The previous check converted the absent header to zero. The logs establish the missing-header failure, not why the R2/runtime path omits that header and not corruption of stored content.

With separate owner approval, deployed upload revision 20. Only `r2.mjs` differs from revision 19; its rollback bundle is retained locally. When HEAD's type matches but its size header is absent, the adapter performs the existing bounded GET, verifies the exact byte count and SHA-256 against the reservation, and only then succeeds. Reported wrong/malformed sizes and wrong types still fail without falling back. The ordinary publication content/schema and permission checks remain unchanged. This requires no new draft, JSON edit, database migration, frontend deployment or secret change.

All 18 focused tests passed, covering absent-header success, hash mismatch, short and oversized bodies, wrong type, explicit wrong/invalid HEAD size, missing GET objects and existing management/publication protections. Syntax and diff checks passed. Hosted localhost preflight remains 204 and unauthenticated publication remains 401.

The fresh complete compatibility run passed all 26 affected suites, including all 52 content-validation tests within the existing deadline. No checker timeout or test coverage was weakened. Deployed revision 20 source matches the tested bundle.

Hosted acceptance: keep the same draft selected, load its verified preview in Private Testing if necessary, return to Public Release and click Publish publicly once. Confirm publication explicitly. Expect Published revision 1 if no other blocker exists; a different error must be investigated rather than bypassed. Refresh status and open the paper through its semester/module route to verify student delivery. The agent has not published any real paper to test this fix.
