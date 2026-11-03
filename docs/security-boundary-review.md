# Security precautions — local follow-up, 2026-11-03

Owner direction: take the recommended precautions while retaining local-only
development. This is one security follow-up, not a roadmap renumbering. Frontend
assets remain v151 / shell v159; this batch changes backend handler source,
release exclusions, tests and documentation. No deployment, hosted migration,
configuration change, authenticator enrollment or key rotation occurred.

## Confirmed repairs

| Boundary | Finding and resulting behavior |
|---|---|
| Slow private operations | A synthetic revoked session still received private preview bytes (HTTP 200; one initial authentication check). The same original bearer is now checked before privileged operations, around storage work and before releasing private read responses. Revocation withholds preview bytes, upload tickets and later publication/completion/deletion actions. Identity changes cannot continue the request under a different actor. |
| Offline grading intake | Nested duplicate JSON keys and excessive depth now fail through the existing strict parser. Non-JSON content types fail explicitly. The original owner is reauthenticated before result commit. Existing receipt IDs and grade rules are unchanged. |
| Grading abuse controls | A malformed limiter reply previously fell through a truthiness check. Missing/nonboolean limiter status or invalid reset time now blocks grading with 503; actual throttling gives 429. |
| Browser origin policy | Wildcard delivery behavior is removed. Configured origins must be exact HTTPS origins or explicit HTTP loopback origins. Dedicated optional localhost configuration retains its existing grammar. No hosted origin setting was modified. |
| Response handling | Delivery/grading responses specify nosniff; delivery errors are no-store. Existing cache policies for public free content remain. |
| Release contents | `.vercelignore` explicitly excludes local reports, environment files, local metadata, scratch helpers, private signing/database/browser-state artifacts and development helpers. Production scripts, worker assets, images and banks remain allowed. |
| Credential regression | A metadata-only tool checks selected tracked runtime sources and optional runtime Git history for recognized privileged JWTs, secret-token/private-key patterns and literal server-secret assignments. It never prints matched values. Fixed synthetic ignore probes check exclusions and legitimate assets. |

Checks around separate Auth, database and storage calls reduce revocation windows;
they are not an atomic transaction across providers. Already committed writes
are not undone. A committed publication returns its idempotent receipt even if
access is revoked afterward; grading-registration failure still reports pending
and preserves the same publication receipt. Already-issued R2 tickets retain
their bounded expiry. Additional Auth checks add latency to private admin work. The fresh checks enforce
the active backend policy; password-level compatibility remains while MFA policy
is off. The integrated regression explicitly enables the real prepared SQL MFA
gate, then removes its session during storage work and expects 403.

Public free content remains downloadable without an Origin header; CORS does
not authenticate a bot. No private-content or paid-access architecture is added.
Ordinary quiz scoring, progress storage, curriculum and UI are unchanged.

## Evidence and its scope

- New isolated attack tests exercise revocation during control-body reads,
  private bytes, metadata reads, ticket creation, object checks and deletion
  batches; changed actors; malformed limiter receipts; strict JSON; stale grading
  authentication; and legitimate controls. Existing publication receipt tests
  still cover committed-result retry and grading-registration failures.
- The Studio test transport now drains delayed requests before closing its
  database and avoids leaving an unconsumed cloned response branch after account
  cancellation. This fixes a regression-runner timeout; production Studio is unchanged.
- The prepared SQL fixture runs real migrations in PGlite. A function-catalogue
  matrix checks client denial for content service RPCs, MFA originals and the
  Edge bridge, and fixed search paths for definer functions. Student metadata
  cannot grant admin access; password-only admins cannot pass enabled MFA gates.
- Native browser acceptance over local HTTP passed seven probes: valid preview
  200, revoked preview 403, malformed limiter 503, duplicate JSON 400, forged
  grading keys 400, valid wrong-answer grading 200 with 0/1, wildcard-origin 403.
  These use actual handlers with synthetic Auth/storage/keys, not hosted writes.
- Selected-source credential scan: 50 current runtime files and 448 distinct
  historical runtime blobs, no recognized matches. Exclusion probes: 21 blocked
  paths, 10 legitimate paths, zero mismatches. This does not scan ignored env
  files, every historical path, arbitrary credential formats or academic banks.
- `npm audit --prefix tests --omit=optional --audit-level=low --json` reported
  zero known vulnerabilities in that installed dependency tree. Vendored assets
  outside the package tree are not certified by that result.

### Hosted inspection was read-only

For project `zjjvtqcuaqyccxdklvbs`, the security advisor returned one WARN:
leaked-password protection disabled, plus 15 INFO notices for RLS-enabled tables
with no policies. Do not add permissive policies to silence those notices.
Metadata-only SELECTs found no public/private table without RLS and no private
table with the checked anon/authenticated table grants. Inspected upload and
publication RPCs, including private implementations, deny client EXECUTE and
have fixed search paths. This is limited catalogue evidence; it does not prove
all row policies, provider configuration or endpoint behavior.

No customer rows, real question text, figures, exports, credentials or account
recovery material were read. No live adversarial writes were performed.

## Remaining activation and assurance work

| Item | Status / required action |
|---|---|
| Public frontend and matched Edge code | Existing public runtime remains older. Release only on explicit owner request; local fixes are not public protection. |
| Admin MFA | Owner must enroll and verify an authenticator and prove backup/recovery. Prepared enforcement stays off until that is done and matched SQL/Edge changes are explicitly activated. See [admin MFA](admin-mfa.md). |
| Offline grading | Matched migration, trusted registry, Edge function and signed-in reconnect acceptance remain unactivated. Device scores stay explicitly unverified until regraded. See [score integrity](offline-score-integrity.md). |
| Guest intake | Prepared direct-write revocation/API must be activated together with the compatible frontend; preserve existing history. |
| Leaked-password protection | Confirm available plan/settings and enable under a separately authorized hosted change. No paid plan was activated. |
| Provider account security | Owner must confirm MFA and recovery on Supabase/Vercel and any storage/code-host accounts. Their current MFA/recovery state was not inspected. Never share backup codes or setup keys in chat. |
| Operational controls | Hosted traffic limits, alerts, backups/recovery and support procedures still need owner/provider verification. The app limits do not guarantee protection from network-level DoS. |
| Browser/dependency limits | CSP retains unsafe-inline for existing controls. The older classic PDF.js uses the documented disabled-eval workaround; it is not described as the latest patched engine. A stricter CSP or engine architecture change needs a separately scoped implementation. |
| Offline honesty | Downloaded public answer material and local browser data can be inspected/changed. Regrading proves backend calculation, not independent student work, trustworthy time or competitive exam admission. |
| Security signoff | Local regressions and read-only hosted metadata are evidence within their scope. Hosted endpoint/account acceptance and independent penetration review remain outstanding. No unhackable claim is made. |

## Reproduce safely

```powershell
node --test --test-concurrency=1 tests/security-boundaries.test.cjs
node tools/audit_release_security.cjs --runtime-history
node tests/security-boundaries-harness.cjs
```

Open `http://127.0.0.1:4257/`, click **Run all security probes**, and expect **7/7
probes passed** with the status codes above and a legitimate server score of
0/1. Stop with Ctrl+C. The fixture cannot contact Supabase/R2 or change a real
account. This backend-only batch adds no production-visible test controls.

Run the full compatibility checker after reviewing the documentation/manifest:

```powershell
python -B tools/check_sync.py --base HEAD --all --reviewed --inventory --output .local-reports/security-precautions-sync.json
```

Primary guidance reviewed:
- [Supabase MFA](https://supabase.com/docs/guides/auth/auth-mfa)
- [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase security](https://supabase.com/docs/guides/security/product-security)
- [Vercel deployment exclusions](https://vercel.com/docs/deployments/vercel-ignore)
