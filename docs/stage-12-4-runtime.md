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
