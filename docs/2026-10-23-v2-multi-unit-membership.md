# V2 questions in multiple units — 2026-10-23

The owner approved multiple unit references per canonical question after the
paper classification review. This is a scoped content-format repair within the
ongoing release-readiness work, not a new or renumbered roadmap stage.

## Contract and implementation

`unit` remains the required primary unit. Optional `unitKeys` contains all
memberships, including that primary key: 1–100 distinct positive safe integers.
It does not introduce another question object or ID. Existing packs without the
field continue to use `[unit]`. For example, the reviewed Maths questions 015
and 060 retain primary unit 5 and use `[4,5]`; question 105 uses `[5,6]`.

The shared browser/Edge schema rejects malformed membership, including empty
lists, duplicates, strings, booleans, fractions and omission of the primary key.
Studio validates every reference against the same placement and includes all
referenced units in its manifest and paper folder-readiness checks. The upload
validator rejects undeclared or unrelated units. A unit-scoped upload must
still match the selected **primary** unit; a secondary key cannot redirect it.
The existing publication SQL already checks all manifest/diagnostic units for
published status, so no SQL migration is needed for this change.

Verified published metadata retains membership for online and cached menus.
Counts, browse and practice match any membership. Selecting both units keeps
one canonical question, its original owning version and one answer save. Each
unit's count may include the shared question; a combined count is the unique
union, not the sum of unit counts. The optional metadata is excluded from the
existing scored identity, just like the primary unit. New immutable versions
can revise membership without rewriting old versions or historical responses.

Python validation, safe diagnostic code `UNIT_MEMBERSHIP`, authoring prompts
and `tools/question_schema.md` describe the same optional field. The existing
CS preview adapter retains the field without coercing or dropping it; this
does not broaden its preview-only compatibility. Bundled flat
quiz selection, progress keys, auth and the published-ID conflict rules are
unchanged. This does not approve importing legacy progress into V2 or bypassing
`BUNDLED_QUESTION_ID_CONFLICT` for converted banks.

## Local acceptance

Focused synthetic tests cover strict validation and unchanged scoring identity;
Studio manifest assembly and rejection of unregistered references; secondary
and overlapping selections, counts, owning versions and single saves; cold
offline menus; actual isolated upload/publication/delivery SQL; refusal of a
draft secondary unit; and retrieval of the unchanged prior version after a
membership-only revision. Browser acceptance uses the existing synthetic
published-menu harness at desktop and phone widths.

To repeat the browser acceptance, set `MORA_MULTI_UNITS=1` and
`MORA_TEST_PORT=4198`, then run `node tests/serve.cjs --published-menu`. In another
terminal with `MORA_MULTI_UNITS=1`, run
`node tests/published-menu.browser.cjs <playwright module directory>`.

For a manual check, open `http://localhost:4198/published-menu-test` → Unit-wise
Papers → Past Paper Questions. Clear the selection and choose **Second unit**.
Expect two questions, including `synthetic_Q001` whose primary unit is 1. Start
Practice → No Timer → finish the synthetic attempt → return: Second unit shows
2/2 answered and First unit shows 1/2. Reload, choose both units and start again:
expect three unique questions, not four. Nothing contacts the hosted backend.

## Conversion candidates and remaining gates

The local export folder `.local-reports/v2-paper-candidates-2026-10-23/` contains
all **379 unique questions** in 13 authoring packs and **382 memberships**. The
three formerly held Maths questions are included once with `unitKeys`; their
existing primary keys are retained. Generated exports remain outside commits.
The source bank hashes, IDs, answer-index mapping and stored paper order are
checked without changing the source banks. These are authoring candidates,
not finished upload packages or approved public content.

Still required: 13 missing Mechanics 2019 diagram files (18 affected questions),
repair/verification of one bare image path, source-paper/printed-question-number
verification, presentation/academic review, registered hosted unit metadata and
an approved bundled identity/history cutover. Candidate `status: draft` is
intentional; conversion must not silently publish real questions.

Local frontend assets are v122 / shell v130. No Edge deployment, SQL migration,
frontend deployment, real upload/publication or history migration is performed
here. Older strict clients reject `unitKeys`; the matching frontend, offline
shell and upload validator must be rolled out together before publishing such
packs. Existing hosted content remains on its prior contract. Stage 14 is not
complete; its signed-in, device/offline and release acceptance gates remain.

The implementation was checked against the current
[Supabase function testing guidance](https://supabase.com/docs/guides/functions/unit-test)
and [changelog](https://supabase.com/changelog); this adds no SDK or platform API.
