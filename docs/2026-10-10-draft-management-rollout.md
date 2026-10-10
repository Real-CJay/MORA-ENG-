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
