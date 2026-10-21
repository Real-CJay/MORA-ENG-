# Enrollment backend migration — 2026-10-21

The user authorized applying the Stage 13.2 database migration to the existing
MORA QUIZ Supabase project `zjjvtqcuaqyccxdklvbs`. The enrollment table was absent,
its migration had no hosted history entry, and every referenced curriculum column
was present. The project was ACTIVE_HEALTHY. No other migration was applied.

| Local source | Hosted tracking version | Result |
| --- | --- | --- |
| `20261020191633_user_module_enrollments.sql` | `20261021144623` | Applied as `user_module_enrollments`; stored SQL matches the approved source after line-ending/whitespace normalization. |

The hosted table has `user_id`, `module_id`, `enrolled_at`, the composite primary
key, both foreign keys and RLS enabled. Authenticated accounts have SELECT,
INSERT and DELETE; anonymous/PUBLIC clients have no table privileges, and
authenticated UPDATE is not granted. The three policies restrict ownership and
require a published module/placement ancestry on insertion.

## Verification

- The isolated synthetic enrollment database test passed immediately before
  application.
- Hosted transaction checks used account identities internally without returning
  account details. Own insert/read/delete passed, duplicate insert was rejected,
  another account could not read/insert/delete the first account's selection,
  UPDATE was denied, and anonymous SELECT was denied. The entire verification
  transaction rolled back; it left no test enrollments or changes to progress.
- The public REST endpoint now resolves the table. An anonymous request with
  `limit=0` returned HTTP 401 / PostgreSQL `42501`, the expected permission denial,
  with the matching `http://localhost:4173` CORS header, rather than a missing-table
  error. No further Data API exposure change was needed.
- Security advisors before/after were unchanged: no enrollment findings. The
  baseline retains 15 no-policy notices on existing internal/private tables and
  the existing [leaked-password protection warning](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).
- No real question text, figures, bank exports, user records or quiz results
  entered the verification output. No curriculum, question, account or progress
  records were changed by the migration.

Authenticated browser persistence remains a manual check; SQL role verification
and the anonymous REST probe do not certify a signed-in browser session.

## Check now

Run `node tests/serve.cjs`, open `http://localhost:4173/catalog` and sign in.
Reload if an earlier migration-unavailable message is still displayed. Choose
**Enroll** on a published common module. Expect **Unenroll** after confirmation;
reload and expect it to remain. Use Account menu → Dashboard and expect that
module. Return through **Browse modules**, choose **Unenroll**, then return to
Dashboard: expect the card removed, or the empty enrollment prompt when none
remain. Existing quiz history must remain. Repeat with a second test account to
check isolation. Do not modify real curriculum merely to populate Semesters 2–8.

The database migration is hosted. Frontend assets v121 / shell v129 remain local;
the last documented production frontend is v114 / shell v122. This operation
did not deploy frontend or Edge Functions, push Git, publish content, change
auth settings, or complete Stage 13.4 / Stage 14 acceptance.
