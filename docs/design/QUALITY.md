# Design quality workflow

This workflow prevents design drift; it does not grant permission to edit UI.
For a documentation/tooling request, stop at documentation/tooling verification.

## Start with the right source

Read [DESIGN.md](../../DESIGN.md), [contract.json](contract.json) and the assigned
entries in [references.json](references.json). Open the relevant archived images.
The Gemini original is retained unmodified for provenance; its embedded CSS,
Tailwind names, feature suggestions and proposed routes are not execution rules.
The resolved contract explicitly records what Mora adopts and what stays deferred.

Reference status means:

- owner-selected-design-input: chosen direction, not an approved finished screen;
- composition-reference: useful arrangement; superseded font/token values cannot win;
- behavior-reference: interaction evidence; does not authorize scoring/feature changes;
- owner-preference: a specific visual preference such as optional code colors;
- owner-approved-frame: use only after the owner actually accepts that exact frame.

Do not upgrade a reference status based on your own implementation or tests.
Record a future owner approval with date, screen/state and exact file hash in
the register. Keep source and implementation screenshots in separate locations.
If Paper is unavailable or rate-limited, use the archived references; say which
ones you used. Never claim to have inspected or edited the live canvas otherwise.

## A UI batch, when authorized

Record a short plan in the working report: assigned surfaces, relevant reference
IDs, actual DOM/CSS owners, state coverage and preserved behavior. Work in complete
families rather than asking the owner to approve one small control at a time.
Inspect inline styles, body/theme classes, old card selectors, renderer defaults,
sticky/compact header rules and alternate legacy/V2 paths before choosing edits.

Most learner screens use the 1000px desktop breakpoint. Capture 1440x900 and
1024x768 at 100% zoom and record the real current viewport separately. For a
split-window or zoomed desktop report, resize the same loaded browser tab to
the reported CSS viewport. Check Home with both fine and coarse pointer
settings, including 499px and 500px. Use 938px and 548px as additional checks
for narrow Home or the Studio workflow. For every UI batch, capture and compare the affected
flow in a native browser at 390×844 and 360×800 CSS pixels with mobile/touch
emulation. Record the theme and any intentional differences from desktop.
Keep mobile captures as supplemental evidence while the desktop gate checks
desktop-specific tokens. This workflow does not authorize mobile redesigns.

Use genuine browser screenshots, not HTML mockups presented as application proof.
Use synthetic question data and memory-only receipts; do not read academic banks
or create test progress in real accounts. Keep hosted security/feature limitations
distinct from visuals; a missing RPC is not repaired by hiding its error message.

For each assigned surface cover the cases listed in contract.json. A case is a
scenario, not necessarily one screenshot: attach enough images to show its result.
Capture the regular case at both required viewports. Other cases need at least
one supported desktop viewport. Reuse actual evidence for unchanged components
only when the source fingerprint, reference, role, viewport and state still apply.
Do not relabel a different role or stale capture to fill a checklist.

Minimum comparison checklist:

| Area | What to inspect |
| --- | --- |
| Type | Actual loaded family; size/weight/line height; title and option wrapping |
| Composition | Content width, column ratio, alignment, header, action position |
| Palette | White page/header in regular and scrolled states; semantic-only tints |
| Content | Figure ratio/caption/enlarge; code indentation/plain default; math/table overflow |
| Controls | Visible focus, selected/disabled/paused states, genuine input semantics, [vertical alignment](#vertical-alignment-checks) |
| Data states | Loading vs confirmed empty vs error; real retry; manual vs automatic scores |
| Ownership | Existing route/grader/save/leave/auth controls remain the only behavior owners |

Reject a capture if its pixels are clipped by a tool viewport mismatch, fonts
have not loaded, a loading/skeleton state is substituted for ready UI, or the
browser is displaying cached old assets. Resolve the version/viewport first;
do not edit the reference or runtime merely to excuse an invalid capture.

### Vertical alignment checks

For each affected control family, use a fresh load with the current stylesheet
and measure one group of neighboring controls. Record their rendered heights,
label line heights, top and bottom insets, and the gap between controls. Allow up
to 1 CSS pixel for rounding. Compare the normal state with applicable focus,
selected, disabled and loading states and confirm that the labels stay aligned.

Include a long label and an icon where the control supports them. Check the
reported viewport and zoom and both sides of any breakpoint that changes the
row. Confirm that wrapped labels fit, focus is visible, and actions are reachable
without horizontal page scrolling.

For the Admin header, use the [Admin navigation and spacing
rules](../../DESIGN.md#admin-navigation-and-spacing) as a worked example.
Capture both rows at 650px and 680px and check the transitions at 619px/620px
and 760px/761px. Check the flush join, shared left edge and centered tab labels.

## Executable gates

```powershell
python -B tools/check_design.py
python -B -m unittest discover -s tools/tests -p test_design_contract.py
python -B tools/check_design.py --tools-only --base 93ab711
```

The last command is for this tools-only task. It rejects tracked app/source,
bank, state, route or runtime-asset edits. It permits only this task's explicit
documentation, skill, verifier, verifier tests, compatibility registration and
documentation-only deployment exclusions. Inspect all untracked files separately;
the tool does not claim they are staged, reviewed or part of a release.

For a future authorized UI batch, save a JSON evidence report under
`.local-reports/` and run:

```powershell
python -B tools/check_design.py --fingerprint
python -B tools/check_design.py --evidence .local-reports/design-review.json
python -B tools/check_sync.py --base HEAD --reviewed --inventory --output .local-reports/design-sync.json
```

The source fingerprint covers tracked HTML/CSS/JS, fonts and rendering vendor
assets. The design fingerprint covers the document, contract and reference
register. Generate both after the final edit. Stage exact intended runtime files
first so new assets are included. Keep evidence in `.local-reports/` and use only
synthetic content. The verifier reads local files and returns diagnostics.

Evidence report structure (populate from actual observations, not this example):

```json
{
  "contractRevision": 1,
  "targetStatus": "candidate",
  "sourceFingerprint": "64-character value from --fingerprint",
  "designFingerprint": "64-character value from --fingerprint",
  "surfaces": ["home"],
  "cases": [{
    "surface": "home",
    "case": "ready",
    "viewport": [1440, 900],
    "zoom": 1,
    "deviceScaleFactor": 1,
    "role": "student",
    "references": ["paper-home", "gemini-source"],
    "captures": [{"path": ".local-reports/home-ready.png", "sha256": "actual file digest"}],
    "observations": {
      "canvas": "#FFFFFF",
      "uiFont": "Mora Inter",
      "fontLoaded": true,
      "noPageOverflow": true
    },
    "reviewed": ["composition", "typography", "palette", "content", "controls", "behavior"]
  }],
  "findings": []
}
```

Include all required cases for the selected surfaces and both ready viewports.
Use more captures for long pages/dialogs. Add scrolled header observations
`"headerCanvas":"#FFFFFF"`; question code cases need `"codeColorsOff":true`.
Guest cases use the guest role; Admin interiors use the admin role. Role-loss/
role-change cases record `"adminTabVisible":false` after access is removed.
Unknown case/reference IDs, missing/wrong-size images, mismatched hashes, stale
fingerprints, missing checks and any unresolved finding fail the evidence gate.
Do not treat written observations as machine-measured visual truth: the tool
checks evidence structure and consistency, not whether someone recorded it honestly.

Findings have `surface`, `description`, `resolved` and optional evidence paths.
Do not omit a known problem to pass. UI gate output is EVIDENCE_COMPLETE_PENDING_REVIEW,
not owner-approved. Current implementation is not required to conform to the new
target during this tools-only stage; no fake passing UI evidence is created.

## Completion, correction and references

Report what changed, what did not, actual checks and remaining differences.
Provide the reference and resulting screenshots with viewport/role/state; link
exact local actions. Present one coherent review batch. Do not call a family
complete if only its initial state was inspected or if secondary/Admin panels
retain the old theme. Owner feedback should update the narrow canonical rule
or approved frame, not trigger another independent palette or theme experiment.

Behavior regressions, visual review and hosted acceptance are different gates.
No stage, deployment, source promotion, reference approval or roadmap milestone
is completed merely because this workflow or the tests exist.
