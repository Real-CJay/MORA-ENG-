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
  code-surface: "#fbfbfb"
  code-text: "#403f53"
  code-keyword: "#994cc3"
  code-function: "#4876d6"
  code-string: "#c96765"
  code-number: "#aa0982"
  code-comment: "#687184"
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
  code-plain: {backgroundColor: "{colors.code-surface}", textColor: "{colors.code-text}", rounded: "{rounded.control}"}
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

### Reference provenance

The [Paper canvas](https://app.paper.design/file/01M6JG68P2DBXS08HS62BF8XDS/p-1-0)
contributes the foundations, Home, Modules, paper entry, focused question, You and
state compositions through its saved 2026-11-04 handoff. It is part of this design
reference, not a separate discarded direction. Its earlier Segoe UI/smaller type
and narrower Home were superseded by the owner's typography corrections. Its
Admin/account board was partial. Paper Desktop was not running during the
2026-11-06 reference check, so the live canvas was not reread or updated.

Owner-supplied recordings were visually reviewed through sampled frames on
2026-11-06. They establish composition and state differences, not measured
animation durations, sound levels or permission to add lessons/interactive tasks.
Originals are under `C:/Users/LENOVO/Pictures/`:

| File / useful interval | Design evidence to retain |
| --- | --- |
| `Qs.mp4`, approximately 00:35-01:45 | Focused question/figure grouping, short top progress track, choice grids and fixed Check/Continue area. |
| `Quit.mp4`, approximately 00:00-00:03 | Centered white dialog, grey backdrop, prominent Keep learning and secondary Quit. |
| `Right Wrong.mp4`, approximately 00:09-00:24 | Yellow retry versus green success, accompanying text and action states. |
| `YOU page.mp4`, approximately 00:05-00:20 | Activity hierarchy, period navigation, metrics/chart and scrolling. |
| `Behaviour 1.mp4`, approximately 00:07-00:22 | Expandable catalogue shelves and module/detail composition. |
| `Behaviour 2.mp4`, approximately 00:09-00:30 | Feedback, question navigation and quit overlay within the study frame. |

The two owner-supplied Night Owl Light screenshots dated 2026-11-06 establish
the preferred optional code-color direction. They do not make editor sidebars,
file tabs, minimaps, diagnostics or editor chrome part of Mora. These attachments
and local video paths are references, not a portable committed asset archive.

## Colors

Use clean white surfaces, neutral text and borders, and blue for primary actions
and selection. No cream, beige, olive, sage, tinted decorative backgrounds,
rainbow metric values, glass effects or decorative gradients.

Green and yellow are deliberate exceptions for correct/retry feedback, not brand
decoration. The current session completion meter is green. Do not spread either
color into Home, module shelves or neutral figure captions. Authored figures and
mathematical content keep meaningful colors. Code/pseudocode syntax colors are
off by default; the optional mode below is a separate, code-only exception.

Optional code coloring follows the supplied Night Owl Light direction: near-white
ground, dark neutral base text, purple keywords, blue functions, muted red strings
and magenta numbers. The named `code-*` tokens anchor that direction using the
[upstream light theme](https://github.com/sdras/night-owl-vscode-theme/blob/main/themes/Night%20Owl-Light-color-theme.json).
Its full language-specific token rules are richer than this small shared palette;
do not claim every token matches the screenshots exactly. Check optional colors
for readability, especially pale comments, before accepting an implementation.
Do not import the editor's teal buttons or other chrome colors into Mora's UI.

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

Code and pseudocode use a readable monospace family, preserved indentation and
line breaks. The supplied images do not establish an exact font family; retain
the existing legitimate code font until a dedicated code sample is approved.
Ligatures, italics and decorative token treatments must not obscure punctuation,
operators or identifiers. Line numbers belong only where they aid the question.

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
| Question content | Math, code, pseudocode, tables, context, original figures and viewer; syntax colors off by default with an optional colored view | UI font overriding math/code; forced highlighting; tinted captions; stretched/cropped scientific figures |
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

### Image-based questions

Keep the stem, associated figure/reference material and answers clearly grouped.
Use white, untextured figure surfaces, preserve intrinsic aspect ratio, and retain
figure labels/captions where needed to understand the question. Never crop a
diagram or shrink important labels merely to fit the default question column.
Dense/wide figures need an approved wider presentation or the existing Enlarge
figure viewer. Fit the image initially; preserve original detail for inspection.
Loading/unavailable images need a truthful message and existing recovery action;
a blank frame is not a valid completed question. Multiple figures keep their
authored order. Do not recolor answer-bearing diagrams to match the UI palette.

### Code and pseudocode questions

The owner direction is **syntax colors off by default**, while retaining an option
to turn them on. Plain mode uses one dark text color without token-color spans
changing its appearance; it does not strip code formatting or edit source text.
Colored mode follows the optional Night Owl Light direction. Both modes retain
identical text, whitespace, indentation, reading order and answer controls.

The local v161 implementation places a small Code colors on/off control in each
supported code-block header. It starts off on each new render and is not a saved
account preference. Basic lexical coloring supports declared JavaScript/TypeScript,
Python, C/C++/C#/Java and explicitly labeled pseudocode; it is not a full language
parser. Unsupported snippets remain plain. Coloring is bounded to 32,768 characters
and 2,000 tokens; oversized source remains complete and readable. Comments use a
darker neutral than the pale reference to improve readability. No code executes.
Preference persistence or extending the control beyond question displays needs
its own implementation scope; no storage key was added.

Label an actual language when supplied; label pseudocode as Pseudocode. Do not
guess a programming language or invent syntax categories for ambiguous pseudocode.
If a trustworthy highlighter is unavailable, render the complete plain source.
Read-only snippets remain read-only, are never executed, and continue through the
existing safe formatting boundary. Keep syntax coloring separate from answer
correctness and from the UI's green/yellow feedback.

Wide code uses horizontal scrolling within its own block rather than breaking
significant lines or overflowing the page. A selected design may offer wrapping
where whitespace semantics are preserved. Long code must not cover the fixed
answer actions; the question frame still scrolls independently. Answer choices
containing code need enough width for legibility rather than a forced two-column
layout at all costs.

### Remaining reference samples

Before declaring the question family visually complete, review synthetic examples
covering a tall diagram, a wide/dense figure, multiple figures, long code, nested
pseudocode, code inside answer choices, and mixed image/math/table content. Include
plain/colored code states, selected/checked answers, paused state, and image-load
failure. Existing normal text questions alone cannot establish these layouts.

Still useful: one approved dense Admin/Studio form and explicit empty/loading/
error states. Exact motion/sound treatment remains deferred; sampled video frames
do not establish audio or frame-by-frame timing. These are reference gaps, not
permission to add new content or make application changes in this document batch.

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
