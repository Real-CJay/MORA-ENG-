# V2 topic metadata compatible with older clients — 2026-10-23

The owner approved option 1 from the review: retain the older delivered question
shape and move additional topic references into verified manifest metadata.
This closes the local implementation of review finding 3 within the current
release-readiness work. It adds no roadmap stage or deployment approval.

## Contract

Authoring JSON continues to use optional `unitKeys`. Studio copies the candidate,
records those lists as `manifest.questionUnits[questionId]`, and removes
`unitKeys` from each serialized question before hashing the pack. Primary `unit`,
question ID, prompt, answer, source order and scoring identity are preserved.
The optional map is covered by the existing manifest SHA-256 and version pin.
It does not change `contentVersion: 1` or `schemaVersion: 2`.

Updated public loaders restore these lists only after both manifest and pack
integrity checks. Private verified preview uses the same binding rules, allowing
other verified packs' rows in a multi-pack draft. Offline download stores the
original bytes; reopening reconstructs the same memberships and owning version.
Older clients ignore the new manifest field and see each question's primary
unit. They do not gain the newer topic-selection behavior.

The shared validator rejects malformed maps, unsafe/reserved/unknown IDs,
invalid unit lists, omission of a primary unit and simultaneous inline/manifest
membership. Upload validation additionally requires every unit in the same
placement and manifest; existing publication SQL still requires each referenced
unit to be published. Across all packs, each map row must resolve to a V2
question. Legacy flat questions cannot acquire this metadata.

An old inline-only authoring upload remains a valid private preview where
otherwise valid, but `INLINE_UNIT_KEYS` makes it ineligible for publication.
The admin sees a repackaging explanation. Publish revalidates stored bytes, so
an earlier validation receipt cannot bypass this rule. Existing immutable
versions, historical answers and bundled-ID conflict protection are preserved.
No SQL migration or delivery-endpoint change is needed.

## Verification and manual check

Frozen production client scripts from `99b65ed` (documented v114) are test-only
fixtures under `tests/fixtures/published-client-v114/`, with SHA-256 provenance.
Tests run its real schema, loader, menu, grading and attempt code against the
same manifest-topic bytes as the current client. Expect primary-only counts in
that client, all memberships in the current client, correct grading and saves
to the original version. These tests do not certify every historical client or
replace physical installed-PWA/account acceptance.

Synthetic checks cover Studio packaging, private preview restoration, upload /
publication / delivery / revision, invalid metadata refusal, integrity tampering,
cold offline cache, shared-topic counts, single saves and old-client execution.
Desktop (1280px) and phone-width (390px) browser acceptance blocks hosted requests.

To repeat: set `MORA_SPLIT_MEMBERSHIPS=1`, `MORA_MANIFEST_UNITS=1` and
`MORA_TEST_PORT=4201`, then run `node tests/serve.cjs --published-menu`. In another
terminal with those same variables, run
`node tests/published-menu.browser.cjs <playwright module directory>`.
Keep `MORA_MULTI_UNITS` unset for this fixture.

Open `http://localhost:4201/published-menu-test` → Unit-wise Papers → Past Paper
Questions → Deselect All → Second unit. Expect three questions in setup, browse
and Practice → No Timer. Finish and return: expect 3/3 answered and zero unseen.
The browser automation also executes the frozen v114 client against those exact
bytes. All fixture answers are synthetic and saved only in memory.

## Rollout boundary

Frontend assets v124 / shell v132 and the upload validator are local only.
After separate deployment authorization, deploy the validator before the updated
Studio can submit manifest-topic packages; an older validator rejects the new
manifest field. Verify a synthetic package through admin preview and publication
on that exact candidate before any reviewed real content. This compatibility
repair does not rewrite historical packs that already contain inline fields.
Do not roll back the upload validator while such packages remain in authoring use.

The 20-source practice limit and real-paper migration gates remain open, including
the missing Mechanics figures, source/presentation review and legacy identity /
history cutover. Stage 14 remains incomplete. No push, deployment, hosted writes
or real-paper publication occurred here.

The upload boundary was reviewed using the current
[Supabase function testing guidance](https://supabase.com/docs/guides/functions/unit-test)
and [changelog](https://supabase.com/changelog); this adds no platform API or SDK.
