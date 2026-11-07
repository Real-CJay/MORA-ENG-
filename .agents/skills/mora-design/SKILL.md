---
name: mora-design
description: Implement or review Mora UI against DESIGN.md and its archived visual references; also maintain its design tooling. Use for Mora visual fidelity, not unrelated features or backend work.
---

# Mora design fidelity

Read the repository [DESIGN.md](../../../DESIGN.md) first, then the assigned
entries in [references.json](../../../docs/design/references.json) and the
[quality workflow](../../../docs/design/QUALITY.md). Open the relevant images.
For a tools-only request, change only the tools/docs; do not apply the design.

## Keep design sources distinct

Explicit owner corrections win. Approved frames, selected design inputs,
composition references and current implementation are different statuses.
Never treat a generated screen, current CSS or passing tests as owner approval.
The source Gemini spec is interpreted by DESIGN.md, not imported wholesale.
Use archived Paper frames when MCP is unavailable; do not claim live inspection.
The rejected 91842f8 implementation is not a fallback design reference.

## Implement an assigned family, not another theme

Name the target reference IDs, actual viewport/zoom, affected states and existing
behavior owners. Inspect old inline styles, high-specificity CSS, scroll/theme
classes and legacy/V2 paths. Replace the assigned old treatment rather than
appending broad override layers. Follow the contract's one UI font, pure-white
surfaces and semantic color limits across all assigned states, including Admin.
Do not add Gemini's XP, lessons, locks, retries, drawers or routes without scope.
Keep existing renderer, grading, save, navigation, enrollment and auth ownership.

Useful owners: desktop_shell.css/app_desktop_shell.js; desktop_ui.css and
js/app_desktop_ui.js/app_desktop_home.js; js/app_enrollment_catalog.js;
quiz_app.js legacy views; js/question_renderer.js V2; app_admin_tabs.js,
app_content_studio.js and app_sample_explorer.js in js/ for Admin interiors.
Read only relevant owners. A missing full-screen reference means a labeled
candidate using these foundations, not permission to revert to old styling.

## Require rendered evidence

Use synthetic content and approved native browser tools. Check loaded fonts and
current assets, compare the reference and implementation at 1440x900/1024x768,
and inspect the user's actual viewport. Below 1000px the old narrow layout can
return; do not describe a wide-only repair as app-wide. Mobile stays deferred.
Cover the assigned contract cases, keyboard focus, long content, scroll, errors,
paused/result states and legacy/V2 paths as applicable. Do not use real banks
or save synthetic progress to real accounts. Preserve existing accepted checks.

Run check_design.py, the evidence gate when implementing UI, and affected
compatibility checks. The gate checks evidence completeness, not beauty or owner
approval. Fix every unresolved visual finding; do not edit the contract to excuse
a mismatch or fabricate a capture/review. Report blocked evidence precisely.

Deliver one coherent batch with reference IDs, before/after screenshots, actual
checks, remaining differences and exact local navigation. Separate implemented,
technically verified, visually reviewed and owner-accepted. A tools update is
complete without UI changes; future UI approval and release remain separate.
