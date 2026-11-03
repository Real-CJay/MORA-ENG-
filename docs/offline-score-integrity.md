# Offline score integrity

Owner approval: 2026-11-01. Local implementation only, v145 / shell v153. This
security follow-up does not renumber the roadmap or authorize hosted activation.

## What changes

Signed-in bundled and published V2 completions retain their existing personal
save receipts and queue a separate immutable `regrade_attempt`. That receipt
contains canonical answers, every question including blanks, each exact version,
the owning account, original session receipt, mode and self-reported time/date.
It contains no client-provided score, correctness flag or answer key. Guests
retain existing device history; historical or imported guest summaries are not
silently made server-regraded.

The `offline-grade` Edge function verifies the bearer token through Auth, applies
a per-account rate limit, bounds request bytes/read time, and resolves immutable
backend-owned grading keys. It uses the same pure grading runtime as practice.
Only its service role can call registration, key resolution and result commit
RPCs. Client roles cannot read keys or write regraded records. Owner-only reads
return bounded JSON results, avoiding silent Data API row-cap truncation.

Retries retain their operation and session IDs. Exact replay acknowledges the
same result; changed receipts or a different operation for an already regraded
session cannot count twice, including attempts to change its kind. A result must
reference the same owner's original session receipt, kind, mode and module.
The queue sends ordinary session receipts before regrading. Failed regrading stays in IndexedDB and does not
block unrelated personal save operations. Missing backend support/keys never
fall back to trusting the supplied device score.

Quiz History and personal aggregate scores overlay the server's automatic and
manual-completion counts onto the original session, without adding a second
completed quiz. History labels distinguish device-reported results from
`Server-regraded practice · time self-reported`. Manual completion means a
nonempty response, not an academically assessed correct answer. Immediate quiz
results remain explicitly device scores; reload History after synchronization
to see confirmed regrading.

Existing quiz_sessions rows receive a nullable progress_operation_id; the updated
legacy save RPC sets this for new saves. Old rows remain unverified. Direct
owner-scoped legacy writes can still create device-reported practice history,
but cannot create server-regraded records. Legacy scores and regraded personal
practice no longer enter the six competitive leaderboard aggregates after the
new migration is applied. Until a separate server-controlled competitive flow
exists those rankings have no eligible new source. Existing public deployment
and hosted leaderboards are unchanged by this local work.

## Limits

Server-regraded means the backend calculated a score from the submitted answers
against registered versions. It does not prove that the answers were entered
honestly, that the student worked without AI, that a claimed start/completion time
is genuine, or that the submitted question selection was assigned by a server.
Previously downloaded/public grading material cannot be made secret.

This personal-practice path uses stable account-bound receipts, not pre-issued
exam tickets. Pre-issued assignments, trustworthy timing and competitive
admission remain a distinct online exam design. They are not claimed by the
server-regraded label. No Android device attestation is assumed.

Unknown/unregistered versions remain queued. The local frontend can run with the
older hosted backend, but cannot produce server-regraded results there. Pending
receipts use disk space until synchronization succeeds; retain the original
browser storage. Backend activation and any backlog/key recovery must be
explicitly authorized. This work does not enable leaked-password protection,
administrator MFA or declare the broader security audit complete.
Grading submissions are bounded to 5,000 questions and 4 MiB; unusually large
response collections can retain normal personal history but fail regrading queue
validation. Full large-payload chunking is not implemented. Historical status
reads cover up to 10,000 combined sessions in bounded parallel batches.

Local security follow-up (2026-11-03) adds strict duplicate/depth JSON rejection, JSON content-type enforcement, a same-owner reauthentication before commit and fail-closed limiter-receipt validation. Receipt/scoring/storage identities are unchanged; activation remains pending. See [security precautions](security-boundary-review.md).

## Trusted grading registry

Registration is a service-only operation. Never accept a browser's question key
as registration input. Keys project only grading fields, removing question prose,
images and explanations. Bundled versions use the exact same canonical SHA-256
fingerprints as Smart, including canonical option identity after shuffling.
Non-bundled versions must match a version previously published for that module
before resolution returns them. Keys are immutable: changing a key requires a
new version, not overwriting the existing answer.

`tools/build_grading_registry.py` prepares SQL without executing it or reading
credentials. It only writes a new `.sql` file beneath ignored `.local-reports`,
refuses samples and existing output files, and never prints question/answer
values. Real content processing remains subject to AGENTS.md's content boundary.

Examples for a separately authorized administrator activation:

```powershell
python -B tools/build_grading_registry.py --bundled --output .local-reports/bundled-grading-keys.sql
python -B tools/build_grading_registry.py --published-pack <trusted-original-pack.json> --version-id <published-draft-uuid> --output .local-reports/published-grading-keys.sql
```

Use trusted original content, not files supplied by an ordinary quiz client.
Do not commit or include generated SQL in the frontend deployment. Retain old
keys for delayed offline submissions. Publication can opt into key setup using
`OFFLINE_GRADING_ENABLED=true` on content-upload only after the migration and
grader are ready. Keys are derived from its freshly revalidated server-read bytes
after publication commits. A failed setup explicitly returns `gradingStatus:
pending`; publication remains committed, the author UI shows the pending state,
and retry reuses the same publication receipt. Student responses stay queued.
Older published packs need explicit trusted registration.

## Activation prerequisites — not performed

1. Review/apply `20261101061308_offline_server_regrading.sql` after the existing
   progress/publication/leaderboard migrations. Preserve backups and old history.
2. Register trusted bundled and previously published versions. Validate their
   fingerprints against the exact deployed content, without printing content.
3. Deploy offline-grade with existing server-only credentials, exact allowed
   origins, its Auth check and rate limiter. Enable upload key setup separately.
4. Release the matching frontend only with owner approval. Verify genuine
   signed-in offline/reconnect/reload and failure/retry on the authorized backend.
5. Verify old scores remain device-reported and competitive boards have no
   client-reported source. Never describe this as a cheat-proof exam system.

## Local checks and manual acceptance

```powershell
$env:NODE_PATH=(Resolve-Path tests/node_modules).Path
node --test tests/regrading.test.cjs
```

This uses synthetic fixtures, real migrations, the shared grader and real
IndexedDB queue behavior. It demonstrates fabricated 10000/10000 legacy data
remaining unverified while the wrong submitted answer grades 0/1; tests owner
isolation, service-only writes/keys, immutable keys, altered receipts, replay,
unregistered versions, blank/manual answers, shuffled fingerprints and recovery.
It also checks ambiguous numeric matching remains bounded.

In the isolated browser fixture, queue a synthetic wrong answer offline with a
fabricated device score; reload and confirm the receipt remains. Reconnect/sync,
open History and expect 0/1, the server-regraded practice label and one session.
Reload twice and confirm no duplicate. Change the local device score and reload;
the server's result must still win. Do not perform adversarial writes against the
hosted app without a separately agreed test scope. No real question excerpts
or hosted user data are needed for these checks.

Browser evidence: `.local-reports/v145-offline-regrading.png`. The isolated Node
fixture at `.local-reports/regrading-browser.cjs` uses the real completion/save
controller, real queue/history renderer, shared grader and isolated SQL schema.
Its disconnected state simulates offline transport; it is not a physical-device
airplane-mode or deployed Edge acceptance result. To run it locally:

```powershell
$env:NODE_PATH=(Resolve-Path tests/node_modules).Path
node .local-reports/regrading-browser.cjs
```

Open `http://127.0.0.1:4246/`. Click Complete synthetic quiz offline, reload,
then Reconnect and sync. Expect 0/1, the server-regraded label and one completed
quiz after two more reloads. Stop the fixture with Ctrl+C. Its database is
ephemeral and never connects to hosted Supabase or R2.

Broader security findings remain tracked in the local security review. This
implementation addresses score provenance, not every security risk in the app.
