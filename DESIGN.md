---
version: alpha
name: Mora Desktop Light
description: A restrained university practice interface, extending the owner's demo 02 direction.
colors:
  primary: "#4e60f7"
  on-primary: "#ffffff"
  background: "#ffffff"
  surface: "#ffffff"
  surface-subtle: "#f7f7f8"
  text: "#252627"
  text-secondary: "#666666"
  border: "#eeeeee"
  control-border: "#dddddd"
  selected: "#f0f2ff"
  action-neutral: "#414141"
  success-text: "#208346"
  success-surface: "#e5f7eb"
  success-action: "#28bd60"
  retry-text: "#866a0b"
  retry-surface: "#fff7d9"
  retry-action: "#f4ce47"
typography:
  page-title: {fontFamily: Mora Inter, fontSize: 28px, fontWeight: 700, lineHeight: 36px}
  home-greeting: {fontFamily: Mora Inter, fontSize: 22px, fontWeight: 700, lineHeight: 30px}
  module-title: {fontFamily: Mora Inter, fontSize: 28px, fontWeight: 700, lineHeight: 36px}
  section-title: {fontFamily: Mora Inter, fontSize: 22px, fontWeight: 600, lineHeight: 30px}
  body: {fontFamily: Mora Inter, fontSize: 16px, fontWeight: 400, lineHeight: 1.6}
  question: {fontFamily: Mora Inter, fontSize: 16px, fontWeight: 400, lineHeight: 28px}
  navigation: {fontFamily: Mora Inter, fontSize: 16px, fontWeight: 400, lineHeight: 24px}
  secondary: {fontFamily: Mora Inter, fontSize: 14px, fontWeight: 400, lineHeight: 22px}
  caption: {fontFamily: Mora Inter, fontSize: 12px, fontWeight: 400, lineHeight: 18px}
  metric: {fontFamily: Mora Inter, fontSize: 32px, fontWeight: 700, lineHeight: 40px}
rounded:
  control: 6px
  panel: 8px
  study-frame: 12px
  pill: 24px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  section: 32px
  major: 48px
components:
  main-navigation: {backgroundColor: "{colors.background}", textColor: "{colors.text}", typography: "{typography.navigation}", height: 62px}
  primary-action: {backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.control}"}
  question-choice: {backgroundColor: "{colors.surface}", textColor: "{colors.text}", typography: "{typography.question}", rounded: "{rounded.control}"}
  question-choice-selected: {backgroundColor: "{colors.selected}", textColor: "{colors.text}"}
  check-action: {backgroundColor: "{colors.action-neutral}", textColor: "{colors.on-primary}", width: 220px, rounded: "{rounded.pill}"}
  admin-metric: {backgroundColor: "{colors.surface}", textColor: "{colors.text}", typography: "{typography.metric}", rounded: "{rounded.panel}"}
---

# Mora design reference

## Overview

University students practising papers and topics: clear, mature, calm and precise.
The owner's demo 02 direction and subsequent corrections are the starting point.
This file records that direction; it does not certify the current app as visually
accepted. Existing CSS is evidence of implementation, not evidence of approval.

Authority for an assigned screen: latest explicit owner correction, then the
owner-approved frame/state for that screen, then these shared rules. Report a
material conflict instead of blending old and new designs. A newer implementation
commit is not automatically a newer design decision.

Use this with [the design workflow](docs/design-workflow.md) and
[the Mora design skill](.agents/skills/mora-design/SKILL.md). AGENTS.md continues to
govern scope and behavior. This document authorizes no additional feature work.

Current scope: desktop light mode at widths of at least 1000px. Narrow-screen
redesign, dark-mode redesign, lessons and motion/sound polish remain deferred.
Brilliant's educational app is the interaction inspiration; brilliant.design is
a candidate canvas tool. Neither supplies Mora's fonts or proprietary artwork.

## Colors

Use clean white surfaces, neutral text and borders, and blue for primary actions
and selection. No cream, beige, olive, sage, tinted decorative backgrounds,
rainbow metric values, glass effects or decorative gradients.

Green and yellow are deliberate exceptions for correct/retry feedback, not brand
decoration. The current session completion meter is green. Do not spread either
color into Home, module shelves or neutral figure captions. Authored figures,
syntax highlighting and mathematical content keep their meaningful colors.

The tokens above name recurring roles, not every existing CSS declaration.
Secondary text is a readable neutral; do not copy faint placeholder text into
important labels. Check contrast in context, including disabled/selected states.
Existing muted CSS is not automatically an accessibility target. A future
approved palette change must update this reference and its implementation together.

## Typography

Use the local Inter 4.1 file, CSS family `Mora Inter`, with Arial/sans-serif as
fallback. Source: `vendor/inter/InterVariable.woff2`; license in the same folder.
Check that the actual font loaded before comparing text measurements.

The owner's latest correction increased primary navigation to 16px, Home greeting
to 22px/700, featured module title to 28px/700 and Admin metrics to 32px/700.
Do not restore the earlier 12px navigation or Segoe UI canvas typography.
Compare line height, weight, width and wrapping as well as font size.
Do not apply the UI font to code, KaTeX or authored scientific notation.

## Layout

Use the matching screen reference, not one generic dashboard grid everywhere.
Current implementation measurements below anchor review; unapproved screenshots
remain candidates. Preserve intentional exceptions rather than rounding them all
to an invented universal grid.

| Surface | Current reference measurements / composition |
| --- | --- |
| Main shell | White 62px main row; Home, Modules, You, then Admin when permitted. Row stays white and visible on scroll. |
| General desktop content | Outer maximum width 1000px, horizontal content padding 50px. |
| Home | Content width 860px; activity column 300px, remaining feature column up to 536px, gap 24px. |
| Module/paper entry | Summary column 280px, content column 450px, gap 70px; content maximum 800px. |
| You | Content maximum 830px; activity, calendar periods and module progress. |
| Study | Separate compact session header, 64px; centered progress/arrow group 390px maximum, capped at 50vw. |
| Question | Focused content maximum 560px; frame inset 68px top, 16px sides/bottom; content scrolls internally. |
| Answer choices | Two columns when content fits; gap 12px. Existing long/code/manual content must remain readable. |
| Bottom study actions | Fixed within the frame, neutral Check width 220px; visible during content scrolling. |

Do not squeeze typography to preserve an obsolete container width. Check the
assigned reference viewport and at least one other desktop width. Passing at one
width does not establish responsive acceptance. Below 1000px keep existing behavior
until the owner authorizes mobile design.

## Elevation & Depth

Use whitespace, thin neutral borders and clear grouping for hierarchy. Normal
cards have no floating shadow or glow. Dialogs may use a restrained shadow to
separate them from the underlying page. Avoid stacked translucent layers.

## Shapes

Small radii for controls and panels; rounded study frame. Pills are reserved for
the established compact filters/actions, not every container. Keep the selected
canvas component's proportions rather than restyling each instance independently.

## Components

| Family | Carry forward | Do not carry forward |
| --- | --- | --- |
| Navigation | Role-aware ordering, active underline, scroll state, existing routes/guards | Dark compact bar, disappearing first row, duplicate session timers |
| Home / Modules | Real enrollment and progress; semester-first browsing, expand/open/enroll actions | Invented lessons, fake resumable attempts, decorative dashboard counters |
| Practice / Exam | Existing grading and permissions; pending selection, Check, next, pause, Finish and guarded exit | Prototype scoring/retry policy or made-up Previous capability |
| Question content | Math, code, tables, context, original figures and viewer | UI font overriding math/code; tinted captions; stretched/cropped scientific figures |
| Feedback / Dialogs | Green correct, yellow retry, restrained arrival; reduced-motion support; real quit warning | Importing demo sound/shake/reset logic without its separately approved scope |
| You / Results | Actual history, time and automatic accuracy; manual work separately | Treating manual-only work as zero accuracy; replacing real data with demo statistics |
| Admin / Studio | Neutral panels and metric values, underline tabs, readable white fields, existing privileged actions | Legacy dark inline cards, colored monospace statistics, obsolete button themes |

For each assigned family inspect all variants it actually renders: loading,
confirmed empty, error/retry, ready, selected, disabled, paused and feedback where
applicable. Updating a normal state alone does not complete the family.

Map the design component to an existing implementation selector/function before
editing. Reuse the shared presentation where possible. If an old component owns
required behavior, adapt its presentation or preserve its handler; retaining that
behavior does not justify retaining its old visual treatment.

## Do's and Don'ts

- Read the assigned approved frame and the relevant rules before editing. If its
  canvas is unavailable, use an identified export; disclose the unavailable source.
- Extend an approved neighboring pattern for a genuinely unspecified detail.
  Record the inference. A whole missing composition needs a proposed reference,
  not a claim that the model inferred the approved design.
- Keep reference status explicit: owner-approved, candidate, historical or partial.
  Tests passing and matching the current app do not confer owner approval.
- Compare the running page at the same viewport/zoom, with fonts loaded and
  equivalent synthetic data. Check geometry, type, color, content and interaction
  states. Automated regression checks complement this visual comparison.
- Fix the implementation when it differs. Do not revise the baseline to make a
  mismatch pass. Update the design only for an actual owner design decision.
- A DESIGN.md file or skill guides a model; neither enforces the production CSS
  by itself. Do not claim zero drift or screenshot acceptance without evidence.
- Keep this reference compact and current. Update the relevant rule/component for
  an approved correction, then remove its superseded instruction.
