# Local security hardening

Latest local follow-up, 2026-11-03: [security precautions and activation status](security-boundary-review.md). It repairs in-flight private authorization, grading intake/limiter handling and release exclusions, and records read-only hosted inspection. Frontend assets remain v151 / shell v159; no hosted activation occurred.

Owner-approved batch: 2026-11-01. Local runtime v146 / shell v154. No deployment,
hosted SQL, hosted configuration, account enrollment or public release is included.
The preceding v145 offline regrading work is checkpointed at de92e6a.

## Changes in this batch

- Weak Areas puts a label in an escaped data attribute; a delegated listener
  passes its text to the existing tutor prefill action. Labels never become
  JavaScript source. Januda's AI behavior is unchanged.
- Avatar upload captures the original user and auth generation. A completion
  after any account transition cannot update the later account, including a
  switch back to the original user. Backend own-folder storage policies remain.
- Guest telemetry uses same-origin POST /api/guest-analytics with stable local
  session UUIDs, strict fields, a 4 KiB body limit and bounded values/dates. The
  frontend only acknowledges the same receipt; failed records remain local.
  Throttled/unavailable service responses cause backoff; invalid historical
  records do not block later valid telemetry or get silently discarded.
- The API uses the existing durable database limiter, with separate guest IP and
  global buckets. Defaults are 20 valid submissions/IP/minute and 10,000/hour
  globally. GUEST_ANALYTICS_IP_LIMIT (maximum 600) and
  GUEST_ANALYTICS_GLOBAL_HOURLY_LIMIT (maximum 100,000) are optional overrides.
  Quotas can delay analytics behind shared/NAT networks; quiz saving continues.
  No in-memory counter is relied on. Local servers trust socket addresses;
  Vercel uses its overwritten X-Forwarded-For header and fails closed if absent.
  No raw IP is stored in the rate table; hashes are not a claim of anonymization.
- The prepared guest_analytics_intake migration removes direct anon/authenticated
  INSERT/UPDATE, preserves old records and linked-owner reads, and permits only
  the service role to call the validated idempotent save RPC. Altered receipts
  fail. Guest data remains client-reported telemetry, never a trusted grade.
- vercel.json prepares global anti-framing, no-sniff, no-referrer and permissions
  headers, plus a compatible enforced CSP. The policy restricts script locations,
  connections, frames, objects, base URLs and forms. Existing inline controls and
  styles remain allowed: this is a baseline CSP, not complete XSS protection.
- The pinned Supabase SDK has SHA-384 SRI in the document and verified Request
  metadata during service-worker installation/network fallback. PDF.js's pinned
  classic script also has SRI. Its worker bytes pass a native integrity-checked
  fetch before becoming a blob worker, including before service-worker control.
  No content is executed as a worker before verification. A failure remains an
  explicit PDF engine load failure and can be retried.
  The SDK uses the exact dist/umd/supabase.js artifact rather than the CDN's
  package-root transformation. All three pinned script/worker hashes were
  compared with files from their integrity-verified npm registry archives.
- The existing PDF.js isEvalSupported:false mitigation remains mandatory.
  PDF.js 3.11.174 is not claimed to be the patched/latest release; updating to
  the newer module-based distribution is outside this bounded classic-script
  patch. Mozilla documents the existing disabled-eval workaround for
  GHSA-wgrm-67xf-hhpq. Do not remove it while changing loaders.

## Activation boundaries

The normal local frontend still points to the existing hosted backend. New
guest telemetry stays local when the API/migration is unavailable. There is no
fallback to insecure raw inserts. v145 grading activation also remains deferred.

Activate only as a separately authorized matched release: retain existing
history/backups, apply 20261101071806_guest_analytics_intake.sql after the guest
table and durable rate limiter exist, supply the API's existing SUPABASE_URL and
SUPABASE_SERVICE_ROLE_KEY on the server, then release matching frontend/function
and verify guest offline/retry behavior. Never put the service key in HTML or
client JavaScript. Do not rerun the legacy guest bootstrap after hardening: it
contains historical raw grants/policies. The new migration is the authority for
the current boundary. Old public clients' guest analytics inserts would fail
after revocation; do not apply just the revocation to the old hosted app.

CORS/Origin checks are secondary protections. Bots can omit Origin; durable
quotas, bounds and revoked direct writes protect the telemetry path. Provider
network-level DoS defenses remain separate; these limits do not make the app
unattackable. Existing invalid old analytics are preserved, not retroactively
validated or presented as verified quiz results.

## Admin MFA and password protections — still open

No MFA protection is claimed by this batch. The current backend still accepts
an administrator's aal1 session. Enabling a login-screen prompt alone is not an
enforcement fix. The next MFA unit must cover all privileged boundaries:

1. Enroll the owner in a second factor through a user-controlled flow and agree
   on recovery/backup administrator access. Never invent, print or store an OTP
   seed in repository code, screenshots or reports.
2. Test aal2 sign-in/refresh and explicit admin revocation on isolated fixtures.
   Confirm recovery before requiring a second factor for existing admins.
3. Require verified aal2 in user-token admin RPC/permission gates. Edge functions
   that authenticate a user and then use service-role RPCs must enforce the
   assurance of that verified caller before invoking service-only operations;
   service calls do not automatically inherit the browser JWT assurance.
4. Add enrollment, step-up, expiry and recovery UI with account/generation guards.
   Keep ordinary student/guest access independent. Do not deploy or activate any
   restriction without the owner's explicit request.

Recommended sequence: complete enrollment/recovery, then enforce backend aal2.
Alternative: retain the current password-level boundary temporarily while
recovery is arranged; this is deferral, not a security fix. Hosted leaked-password
protection is also unchanged. Confirm supported plan/settings before activation.

## Local verification and manual checks

Local v149 / shell v157 preserves rich question formatting through DOMPurify and
a shared allowlist backed by a real HTML parser in local upload validation.
Encoded executable links, event attributes, scripts, unsafe namespaces and CSS
are blocked. The updated KaTeX renderer keeps trusted extensions disabled;
Content Studio adds an offline searchable formula toolbar and preview. Source
question bytes, score/progress keys and hosted configuration are unchanged.
See [safe formatting](safe-formatting.md) for supported formatting, verification,
dependency provenance and the remaining activation boundary.

Local v148 / shell v156 repairs additional legacy metadata-to-HTML/handler
boundaries. The original synthetic browser reproduction executes injected image
events; repaired practice, review, exam, browse, paper and directory views keep
the sentinel at zero while preserving literal labels, action values and rich
question formatting. See [metadata security](metadata-security.md) for scope and
the reusable isolated check. No hosted activation is included.

The preceding local batch, v147 / shell v155, prepares Admin → Security enrollment,
step-up/expiry/recovery guidance and matching backend/Edge assurance gates.
Enforcement defaults off; no hosted account or policy was changed. See
[admin MFA](admin-mfa.md) for the exact scope, isolated acceptance harness,
activation prerequisites and trusted maintenance recovery procedure. The earlier
MFA plan above remains an activation checklist, not a claim of hosted protection.

Focused checks:

```powershell
$env:NODE_PATH=(Resolve-Path tests/node_modules).Path
node --test tests/security-hardening.test.cjs tests/content-studio-ui.test.cjs tests/security.test.cjs tests/offline.test.cjs
```

Tests use synthetic accounts/payloads and isolated SQL only. They cover direct
write denial, raw linked-history preservation, bad numbers/keys/dates, same-ID
replay and conflict, IP/global quota enforcement, local header spoofing, missing
service/limiter failures, owner changes, inert labels, frontend retry/acknowledgment,
SRI consistency and the existing disabled-eval setting. They do not prove hosted
edge/platform headers or physical-phone authoring acceptance.

The isolated browser fixture is generated at
.local-reports/security-hardening-browser.cjs. Start it from the repository:

```powershell
$env:NODE_PATH=(Resolve-Path tests/node_modules).Path
node .local-reports/security-hardening-browser.cjs
```

Open http://127.0.0.1:4247/. Click Ask Januda and confirm the malicious-looking
synthetic label is literal prefill text and the sentinel remains false. Send
valid guest telemetry twice and confirm two acknowledgments but one database
row; send invalid telemetry and expect rejection. Load the synthetic PDF and
expect one page using a verified blob worker. The tampered script must be blocked
by native SRI while the genuine pinned SDK loads. The companion frame test at
http://127.0.0.1:4248/ must be refused by the target's frame-ancestors policy.
Stop the fixture with Ctrl+C; it never sends telemetry to hosted Supabase/R2.

For a later authorized real-account check, use Weak Areas with a label containing
an apostrophe, then Account/Profile: start an avatar upload, change accounts before
completion and confirm the later profile is unchanged. For guests, complete a
short quiz offline, reconnect and verify one anonymous telemetry receipt while
personal history remains intact. Hosted tests are intentionally not performed.

References:
- https://supabase.com/docs/guides/auth/auth-mfa
- https://vercel.com/docs/headers/request-headers
- https://developer.mozilla.org/en-US/docs/Web/API/Request/integrity
- https://github.com/mozilla/pdf.js/security/advisories/GHSA-wgrm-67xf-hhpq
