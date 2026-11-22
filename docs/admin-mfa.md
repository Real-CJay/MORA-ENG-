# Admin authenticator verification

Prepared locally in v147 / shell v155. No account was enrolled and no hosted
policy, function or deployment was changed. Enforcement defaults **off** in the
prepared migration. This is a tested framework, not active hosted MFA protection.

## What changes

Admin → Security lets the account owner add an authenticator, privately view its
QR/setup key, enter a six-digit code, retry failed verification and remove an
unfinished setup. Verified factors have no removal button. Setup keys stay in the
temporary view, never app storage, logs or reports; leaving the panel clears them.
Returning to an unfinished setup requires deleting it and starting again.

Enrollment is a real account change if the local frontend uses the real backend.
Only the user should do this. Successful enrollment signs out other sessions.
Normal student/guest navigation and progress do not require admin MFA. This does
not add general student MFA enrollment or change score/progress storage.

The client uses an isolated, nonpersisting SDK client for MFA work. It adopts a
verified session only while the same owner/generation/panel remains current.
App sign-in, sign-up and sign-out serialize with that adoption; supported browsers
use Web Locks across tabs, with an in-tab queue fallback. This prevents late MFA
responses from restoring a previous account through these application flows.

When policy is installed and enabled, admin RPCs, unpublished curriculum reads,
settings writes, admin report access and short-note writes require verified aal2.
The database also checks the current admin flag, live Auth session, its current
assurance and its still-verified factor. Removing a session/factor or revoking
admin status denies subsequent privileged calls even before the old JWT expires.
Public wrappers retain signatures/defaults and remain SECURITY INVOKER; guarded
private implementations retain fixed search paths. Old implementation names have
their client/service EXECUTE grants revoked. Unexpected admin RPC names stop the
migration for review.

Content upload/publication authenticates the exact original bearer with Auth
before reading its claims. A service-only database bridge checks that caller's
assurance, role, session and factor before any privileged action. A valid service
credential alone cannot convey the original user's assurance. Policy lookup
failure blocks uploads rather than falling back to the old behavior.

Local security follow-up (2026-11-03): upload handlers revalidate the same original bearer around slow storage and before privileged operations/private read responses. This closes the demonstrated mid-read revocation gap. Committed publication receipts remain retryable; already-issued tickets expire normally. These checks are separate provider calls, not an atomic cross-provider transaction. See [security precautions](security-boundary-review.md).

The UI locks privileged tabs for missing verification, token expiry and policy
read failures. While a same-account session recheck is pending, the current tab
and its edits stay mounted with controls paused. A successful check resumes that
tab. A denied or failed check opens Security. A specifically missing status RPC
on an older backend preserves
the previous password-level behavior and clearly reports enforcement as
unconfirmed. Once enabled policy has been observed, losing that endpoint fails
closed. Client controls are convenience; backend checks enforce authorization.

## Activation and recovery — future owner-controlled work

Do not apply/enable this merely because local checks passed. First verify the
owner's authenticator and a genuinely usable recovery route: a securely backed-up
authenticator and a secured Supabase project owner, or an independent trusted
backup administrator with its own verified authenticator. Password reset does
not remove MFA. No custom recovery codes or browser bypass are introduced.

After explicit hosted authorization, the matched activation order is:

1. Review hosted privileged functions/policies for drift. The migration wraps the
   reviewed admin statistics/reset and curriculum-write signatures; the existing
   curriculum helper and restrictive write policies protect direct table paths.
   It handles optional short-note/report tables without granting new privileges.
2. Apply `20261101074637_admin_mfa_boundary.sql`, initially disabled. Never rerun
   older privileged-function/bootstrap SQL over these guards. Later admin
   migrations must preserve the guards and be reviewed before activation.
3. Deploy the matching content-upload adapter and frontend. The new Edge adapter
   fails closed without the new service-only bridge; deploy SQL first. Existing
   protected R2 PUT tickets can remain usable until their existing expiry, but
   later validation/publication still passes the new caller check.
4. The owner performs real enrollment, verifies aal2 after sign-in/refresh and
   proves recovery. No agent should record the QR, setup key, password or code.
5. A trusted SQL operator explicitly enables enforcement only after recovery is
   confirmed. The maintenance call below refuses activation without a verified
   admin TOTP factor and an operator recovery attestation. That attestation is
   procedural; SQL cannot prove the operator actually tested their backup.

```sql
-- Future authorized maintenance only. No activation is performed by this change.
select mora_private.set_admin_mfa_enforcement(true, true);
```

Recheck password-only denial, verified reads/writes, token refresh/expiry,
revoked-session/factor/admin denial and ordinary student behavior against the
hosted system. Do not enable enforcement if any gate is unverified.

For lost-authenticator recovery, a trusted Supabase project owner uses the secured
maintenance connection, never an app endpoint:

```sql
select mora_private.set_admin_mfa_enforcement(false, false);
```

This restores the previous password-level admin boundary temporarily. The owner
can then arrange Auth administration to reset the lost factor, reenroll, prove
backup access and reenable enforcement. Secure the project-owner account itself
with MFA; app MFA cannot protect a stolen database/service credential. The
maintenance function has no public RPC and no anon/authenticated EXECUTE grant.

Hosted leaked-password protection remains a separate, unchanged setting. TOTP
reduces password-only compromise; it is not phishing resistant and does not stop
session theft, device compromise or malicious actions by an authorized admin.

## Local verification and manual check

```powershell
node --test tests/admin-security.test.cjs
node tests/admin-security-harness.cjs
```

Open http://127.0.0.1:4250. This harness uses synthetic Auth and isolated real SQL;
it has no live credentials and makes no hosted requests.

1. Initially only Security is available. Add authenticator; the synthetic setup
   appears. Enter `000000`: verification fails and privileged tabs stay disabled.
   Enter the fixture's `123456`: the key disappears and Statistics opens normally.
2. Expire session: the panel locks and explains sign-in is needed. Toggle policy
   outage: tools remain locked and Refresh is available. Toggle it back to recover.
3. Start a deferred verification, switch to Student B, release its response and
   Inspect fixture proof. Session-adoption count must not increase; access stays
   denied and the key must not be in local storage.
4. Return to Admin A. Step up with the fixture code. Returning to Security has no
   setup key. An unfinished setup can be deleted; verified factors cannot be
   removed here. Stop the harness with Ctrl+C.

On the local app itself, open Admin → Security to review the new panel. Do not
press Add authenticator against a real account unless you intend to enroll it.
Real Auth enrollment/recovery, cross-tab behavior on each supported browser and
hosted enforcement acceptance remain deferred; synthetic acceptance cannot prove
those hosted operations.

References: [Supabase MFA](https://supabase.com/docs/guides/auth/auth-mfa),
[enrollment](https://supabase.com/docs/reference/javascript/auth-mfa-enroll),
[verification](https://supabase.com/docs/reference/javascript/auth-mfa-challengeandverify),
[factor removal](https://supabase.com/docs/reference/javascript/auth-mfa-unenroll).
