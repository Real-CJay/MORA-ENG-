# Stage 12.4.a — question runtime foundation (local)

The classic-script `MoraQuestionRuntime` now gives bundled MCQs and V2
questions one side-effect-free grading interface. Bundled option IDs retain
their canonical identity after shuffle. It never saves an answer.

The existing block renderer powers private V2 practice/exam preview. Practice
can check immediately; exam defers feedback until submit. Numeric answers are
exact by default, multiple selection requires an exact set, and matching
requires the complete set of stable ID pairs. Written answers use a text area
and self-assessment. Manual answers are excluded from automatic percentages.
The synthetic harness contains these modes. No response-history or save shape
has changed.

`MoraPublishedContent` assembles version-pinned, hash-verified published packs
and referenced assets from an injected transport. It accepts placement and
unit/paper scope, never arbitrary object keys. It is not connected to students
yet: the restricted delivery endpoint, structured response persistence,
offline verification and publication capability gate remain Stage 12.4.b–c.
The previous private-only V2 publication block stays in force.

## Manual check

Run `node tests/serve.cjs --content-upload` (set `MORA_TEST_PORT` first if
the default port is occupied), then open `/content-upload-test` at that port.
Choose **Load synthetic V2 → Upload Private Draft → Load verified preview**.
The two matching selectors must prevent right-side reuse; Item 1 then Item 2
scores Correct. The written question accepts text and offers self-assessment
only after revealing its model answer. Switch to **Exam preview**: no check
button or explanation appears before **Submit preview exam**; the manual
response is excluded from the automatic score. Nothing is saved. Test the
real app separately before any future public rollout; this harness is local.

The V2 upload remains preview-only and cannot be published. Hosted migration,
deployment and live content acceptance are not part of this local unit.

## Stage 12.4.b offline-cache slice (local)

`MoraPublishedCache` now downloads a published free version through an injected
restricted transport, verifies every referenced asset with the published loader,
and marks that version ready in one IndexedDB transaction. An interrupted or
invalid download leaves the previous ready version available. Older revisions
cannot replace a newer ready revision. Offline opening revalidates the stored
manifest and packs; referenced images are checked again when opened. Drafts are
not accepted. This is not yet connected to a student download button or public
delivery endpoint, so it must not be interpreted as a live offline feature.

Run `node --test tests/published-content.test.cjs tests/published-cache.test.cjs`
to check successful offline opening, an image failure, an update, an old-version
retry, and draft denial using synthetic content. No hosted data or real papers
are touched. Browser cross-origin delivery and storage-quota acceptance remain
for the endpoint/UI integration; structured responses and public V2 are still
gated.

## Stage 12.4.b response-contract slice (local)

`MoraV2Responses` captures option identities, selected sets, numeric/text
values, matching IDs, and written responses with an explicit format and pinned
content version. Capture stores no correctness. Marking uses the shared runtime;
automatic totals and manual completion/self-assessment are reported separately.
An all-manual attempt has no automatic percentage. No V2 responses are yet
persisted or displayed in student history, and local marking is not a trusted
server-side leaderboard result.

Run `node --test tests/v2-responses.test.cjs tests/question-runtime.test.cjs`.
Expected: all synthetic tests pass, including version mismatch, shuffled-set
identity, exact numeric marking, matching and manual-score exclusion. There is
no new student-facing control or hosted change in this slice.
