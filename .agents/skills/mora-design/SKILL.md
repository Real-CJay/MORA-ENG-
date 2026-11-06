---
name: mora-design
description: Implement or review Mora Quiz desktop UI against its approved demo, canvas frames and DESIGN.md. Use for Mora screen styling, component migration and visual consistency; not for inventing a new visual direction or unrelated feature/backend work.
---

# Mora design fidelity

Read the repository root [DESIGN.md](../../../DESIGN.md), then only the relevant
screen/state and [reference status](../../../docs/design-workflow.md). Keep the
current user task and AGENTS.md scope; this skill grants no additional permission.
Paths in these links are relative to this skill folder.

## Establish the target

Identify the screen family, its reference frame/state, reference status, viewport,
and the behavior the task actually changes. Open the visual reference, not just
its title. Do not describe an unavailable canvas/export as inspected.

An owner-approved screen is the visual target. Current code and a recently
captured screenshot are implementation evidence, not automatic approval. Explicit
owner corrections override older frames; surface a material conflict. Use a
neighboring approved component for a small missing detail and report that
inference. For a missing whole composition, prepare a candidate rather than
inventing an approved target. Do not turn a bounded implementation task into a
new design exploration.

## Extend the system instead of the old theme

Before editing, map the assigned design components to their actual implementation
owners. Useful entry points:

- Main/session navigation: `desktop_shell.css`, `js/app_desktop_shell.js`.
- Home: `desktop_ui.css`, `js/app_desktop_home.js`, `js/app_desktop_ui.js`.
- Modules, You and shared presentation: `desktop_ui.css`, `js/app_desktop_ui.js`.
- Legacy question/Admin markup: relevant functions in `quiz_app.js`.
- V2 questions: `js/question_renderer.js` and desktop presentation hooks.
- Admin interiors: `js/app_admin_tabs.js`, `js/app_content_studio.js`,
  `js/app_sample_explorer.js` and their scoped desktop styles.

Read only the relevant functions/styles. List the old visual rules that can win
in this family: inline styles, compact/scroll classes, alternate render paths and
CSS specificity. Replace/adapt those visuals within scope rather than covering
the default state alone or appending another broad theme layer. Preserve handler,
data, accessibility and renderer ownership unless the current task changes it.

Use the documented typography/color/component roles. Do not let a generic design
skill introduce different fonts, decorative tints, gradients, animations or a new
framework. Code/math fonts and authored figure colors are intentional exceptions.

## Verify the rendered result

Use synthetic content and existing isolated harnesses. For the assigned family,
cover relevant loading/empty/error, scroll, selection, disabled, paused and result
states. Include legacy/V2 or Admin inner tabs when the task touches them. Do not
inspect real questions or write test content into real account progress.

Inspect the native browser result with the approved computer-use tools. Match
viewport/zoom and font loading, then compare positions, widths, text size/weight/
wrapping, colors and control states to the reference. Use side-by-side screenshots
or an overlay when useful; do not assume export code or passing DOM tests prove
visual fidelity. Check another desktop width for clipping. Run the affected
compatibility checks described in AGENTS.md.

Fix observed mismatches and repeat only the affected checks. Do not change the
reference to excuse a mismatch or call an uninspected state verified. If browser
or canvas access is blocked, finish independent work and report the specific gap.

## Handoff and corrections

Report the target/reference status, what changed, actual checks, remaining visual
differences and exact local review actions. Keep evidence under `.local-reports/`.
Passing checks is technical verification; owner visual approval remains distinct.
Update the narrow rule/component when the owner changes it; remove the superseded
instruction. Keep approved design, implemented version and evidence distinguishable.
