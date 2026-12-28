# v316 audit decisions

Owner direction, 27 December 2026. Use these assumptions for future bug triage.

- T1-04 and T2-01 are out of scope for the current banks. A question is not reused across two papers or independently published entries. Revisit identity retention and mastery attribution before introducing shared question IDs across publications. Shared curriculum placements remain supported.
- For T1-01, concurrent curriculum editing by another administrator and students mid-attempt during permanent deletion are accepted operational cases. Do not reopen solely for those scenarios. Keep the existing saved-history, force confirmation, authorization and revision safeguards.
- Interrupted storage operations, expired authorization and partial cleanup are separate failure modes. They are not covered by the concurrency exception.
- Permanent Delete records pending storage cleanup in the same transaction as the database deletion. An authorized Content Studio draft refresh retries unfinished cleanup. Retain the storage budget charge until cleanup succeeds.
- Offline papers count toward the same competitive leaderboards as online papers once the server grades their answers. Keep the existing eligibility and visibility rules. No administrator toggle is needed. Device-only scores stay in personal history.
