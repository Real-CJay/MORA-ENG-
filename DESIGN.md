# Mora design contract

Revision 1 · updated 2026-11-18 · design contract.

Use this contract for scoped Mora UI work. The verified local baseline for this
revision is v168 / shell v176 (`a7f9d4d`). The v159 / shell v167 release from
`5308790` was the historical rollback to the `6c2c7d5` implementation.

## Core rules

- Mora uses one live light presentation on all routes and device widths. The
  saved theme preference is retained for a future dark design, but it and OS
  dark mode cannot activate a legacy layout. The theme switch is hidden.
- Use the current route's neutral loading or recovery surface when a shared
  view cannot load. Old Home, glass panels, glow and decorative gradients are
  retired from the running app. Reuse current module and paper entry layouts
  in one column on phones. Preserve authored art, semantic colors and functional
  fades.

- Use bundled Mora Inter and neutral surfaces. Keep the updated Home, Admin,
  Modules lists and study menus white, including with a saved dark preference.
  Use color for actions, real states and designated artwork.
- Give section boxes a quiet, visible border and deliberate inner padding.
  Keep headings, figures and controls away from the edge; use the
  [section-card spacing rules](#section-card-borders-and-spacing) instead of
  compressing their contents to fit an extra section.
- Center labels and icons on a shared line. Keep [borders, focus and active
  underlines](#vertical-alignment-for-controls) from moving the label. Reuse
  the [shared header](#shared-desktop-shell)
  and the approved [card and Install elevation](#card-and-install-elevation).
- Use the five-module Home carousel and its Topic Mastery preview (owner correction, 2026-11-15). Home also has Browse modules. Use the shared semester and module cards
  in both Modules lists. Show the destination's [white loading
  placeholder](#loading-and-recovery) until its first view is ready.
- Use the reviewed [Admin shell and Studio workflow](#admin-navigation-and-spacing).
  Treat the remaining [Admin interior designs](#admin-states-and-interior-targets)
  as candidates where full-screen approval is pending.

- **Global motion rule:** hover, selection, deselection, opening, closing and mascot
  movement transition smoothly in both directions. Interrupted motion continues from
  its current visual position; no snapbacks, default-pose resets or transient selected
  pulses. Controls respond immediately. Respect reduced motion and pause offscreen work.
- **Custom dropdown rule:** raw OS/browser `<select>` popups (such as native Windows
  blue highlight lists) are forbidden across Mora. All single-value dropdown selectors
  must use the Mora custom themed floating popover (`MoraSelect` in React surfaces or
  the global progressive dropdown enhancer in classic HTML/JS surfaces), flipping
  upward automatically when near the bottom of the viewport.
- **Global slim light scrollbars rule:** dark or arrowed native Windows scrollbars are
  forbidden across Mora. Every scrollable surface in Light DOM (`*::-webkit-scrollbar`)
  and every live Shadow DOM React surface must render a `6px` arrowless light-grey pill
  thumb (`rgba(15, 23, 42, 0.16)`, `0.28` on hover) on a transparent track with
  `::-webkit-scrollbar-button { display: none }`. Firefox fallback (`scrollbar-width: thin`)
  is allowed only inside `@supports not selector(::-webkit-scrollbar)`.
- **Owner UI Directives (2026-12):**
  - **Unified Back button:** Every back button across the app must match the circular icon-only back arrow inside modules (`44×44` borderless circle, `#454545` → `#191919`, `22×22` SVG `M20 12H4m7-7-7 7 7 7`, `stroke-width: 2.9`) with zero visible adjacent subtext.
  - **No decorative page subtexts:** Remove descriptive page subtexts on all student-facing pages (subtexts remain permitted only where needed in Admin). Do not add unrequested buttons or widgets.
  - **No legacy UI fallbacks:** `My Modules` and `Browse Modules` always render via the Shadow-DOM `MoraModulesPages` React bundle with in-place updates (no full-page reload on enroll/unenroll). Remote and newly added modules (e.g., Computer Science) always render in the live `StudyPathView` / `modulePath` UI.
  - **Quiz Results & Chess.com-style Review:** Render the `mora_quiz_breakdown_redesign.tsx` centerpiece without a `Quiz Breakdown` tag, `Replay`, `Save HTML`, or `Ask Januda` clutter; style Module and Quiz Type as pills; match `Practice Weak Areas` to the Smart Practice Engine palette (`#6382FF → #C97BFF → #FF82C4 → #E5A910`). Review toggles in-place (no reload, no sound replay) and shows one large-font question at a time with a round top-right red flag button, green `Next`, and yellow `Next wrong` (no filter/jump strip).
  - **Once-per-day streak celebration:** Trigger the post-quiz streak animation only once per calendar day when the daily streak activates.
  - **You → Modules & Papers:** Follow `mora_profile_modules_papers.tsx` (`Attempted` tab default on left, `All` on right, immediate preloaded coverage bars, `N attempts` on the top line beside the module title, Smart Practice dark-pill themed percentage badges, and centered pop-up modal instead of a sidebar drawer).
  - **Home rotating module card:** Show only `Continue Practice →` in the action row (no `Browse modules` button).

## 1. Authority and reference status

Use this contract, the active reference register, and the current app when
reviewing a design. Historical report captures and retired references record
earlier decisions. Retrieve them from the local archive or Git history when
investigating an old change.

Resolve design decisions in this order:

1. The owner's explicit current request and corrections.
2. A screen/state specifically approved by the owner, with its reference ID.
3. This contract and its [machine-readable rules](docs/design/contract.json).
4. The selected [Gemini specification](docs/design/references/gemini-source.txt),
   interpreted through the decisions below.
5. The archived Paper compositions and video extracts in the
   [reference register](docs/design/references.json).
6. Existing code, as behavioral evidence only.

Apply owner-approved rules within their stated scope. Use verified local behavior
as implementation evidence and label candidate layouts and measurements as design
targets. Record whole-screen approval only after the owner accepts the exact
screen and state. Update the specific decision and affected reference status when
the owner changes direction. Keep the rejected `91842f8` UI out of the references.

The owner selected Gemini's visual direction. Use the archived Paper screenshots
for composition and this contract for typography and tokens. Use the contact
sheets for behavior. The [quality workflow](docs/design/QUALITY.md) defines how
to use archived references when the live Paper canvas is unavailable.

## 2. Intent: premium, calm and precise

Mora serves university students working through papers, topic questions, diagrams,
mathematics and code. Premium means a coherent type hierarchy, generous but useful
space, crisp controls, dependable states and careful content alignment. It does
not mean decorative gradients, colored metric tiles, a different font on each
page or an extra card around every piece of text.

The content is the visual focus. Keep a pure white page, neutral supporting
surfaces and a restrained blue action color. Green, yellow and red communicate
evaluated answers or genuine status. The supplied semester lockups, module
illustrations and tinted icon tiles carry their own artwork colors.
Keep the experience mature; do not import children's rewards or artificial locks.
Use Mora's own wordmark/icons, not copied Brilliant artwork or proprietary fonts.

### Resolved differences from Gemini

| Gemini input | Mora decision |
| --- | --- |
| Plus Jakarta Sans / Inter alternatives | One UI family: bundled Mora Inter. No automatic substitution to another design family. |
| White canvas and tactile controls | Adopt. Restrained solid bottom lips on primary actions and answer controls; ordinary cards remain quiet. |
| Purple/teal semester badges, cyan accents, green activity banner | Keep ordinary UI neutral. Limit identity colors to the supplied artwork and icon tiles. |
| Two gold/yellow values | One retry token: `#FFC800`. Semantic warning gold does not become a general accent. |
| White text on bright green Continue | Use dark ink on bright green for readable normal-size text. Do not retain a low-contrast pairing for fidelity. |
| Modules -> lessons, locked zigzag nodes | Keep Semester -> optional department/stream -> Module -> quiz modes -> questions. The authorized study path presents existing topics and papers without progression locks. Lessons and prerequisites remain future work. |
| XP, leagues, fake recent module switcher | Omit unless backed by an existing, authorized feature and actual data. Never fabricate progress. |
| Incorrect -> unlimited Try again | Feedback styling only. Existing practice/exam grading, retries, save rules and navigation remain authoritative. |
| Quit loses progress and XP | Copy must describe the actual leave/save policy. Never invent a loss warning or promise that everything is saved. |
| AI mascot drawer and encouragement feed | Januda Ayya provides tutor help through the existing mascot window. The launcher clears essential controls. |
| Animated launch trail and screen effects | Future enhancement. No gradient trail; no animation work is authorized by this document. |
| Tailwind utility examples and new routes | Design examples only. Keep static classic HTML/CSS/JS and existing route handlers. |

## 3. Tokens: role, value and limits

The JSON contract is the canonical source for the base palette. Apply these
tokens to the assigned surfaces and verify their rendered values during review.
Use the scoped elevation and Admin status treatments below where specified.

| Token | Value | Allowed use |
| --- | --- | --- |
| `canvas` | `#FFFFFF` | Page, fixed/scrolled headers, player, dialogs, figures, code toolbar |
| `surface` | `#F7F7F8` | Module troughs, quiet grouped controls |
| `elevated` | `#EFEFF1` | Neutral hover/disabled treatment |
| `ink` | `#191919` | Headings, body, options, bright semantic buttons |
| `secondary` | `#666666` | Readable descriptions and captions |
| `muted` | `#999999` | Disabled/decorative information only; not essential body text |
| `border` | `#E5E5E5` | Decorative card outlines/dividers |
| `borderStrong` | `#CCCCCC` | Hovered card outlines |
| `inputBorder` | `#8A8A8A` | Essential input outlines where the boundary needs 3:1 contrast |
| `action` | `#3B5BFF` | Primary action, focus, selected form controls and chart bars |
| `actionLip` | `#253ECC` | Solid lower edge on blue tactile buttons |
| `selected` | `#EEF2FF` | Local selected-option tint; not a page wash |
| `check` | `#262626` | Active Check and Keep learning |
| `correct` | `#28CC75` | Evaluated correct state and Continue |
| `correctLip` | `#1FA85E` | Green tactile lower edge |
| `correctSurface` | `#E9FBF0` | Evaluated answer surface |
| `correctInk` | `#14532D` | Readable correct status text on white/tinted surfaces |
| `retry` | `#FFC800` | Retry action / evaluated incorrect state |
| `retryLip` | `#D99B00` | Yellow tactile lower edge |
| `retrySurface` | `#FFF8E5` | Local incorrect-answer feedback |
| `danger` | `#B91C1C` | Readable destructive text and true errors |
| `codeSurface` | `#FBFBFB` | Code content only |
| `codeInk` | `#403F53` | Default uncolored code |
| `codeKeyword` | `#994CC3` | Optional syntax keyword |
| `codeFunction` | `#3866C2` | Optional syntax function name |
| `codeString` | `#A64545` | Optional syntax string |
| `codeNumber` | `#AA0982` | Optional syntax number |
| `codeComment` | `#687184` | Optional syntax comment |

Modal backdrop: `rgba(0,0,0,0.45)`. Focus ring: 2px action blue with 2px offset.
Never remove visible keyboard focus to resemble a screenshot.

**Forbidden ordinary UI treatments:** black/navy page or header, inherited glass,
ambient glows, gradients, warm/olive/green neutral surfaces, colored statistics,
ad hoc semester palettes, monospaced body labels and colored caption footers.
This applies to selected, scrolled, loading, modal and nested Admin states too.
Keep the original colors in supplied artwork, authored diagrams, math and optional
syntax highlighting. Use semantic colors where they communicate actual state.

Text must meet 4.5:1 for normal text or 3:1 for genuinely large text. Essential
control boundaries/focus need 3:1. Decorative separators are not inputs. Use
secondary rather than muted ink for meaningful captions. Charts and answers must
also communicate status through text/shape, not color alone.

## 4. Typography and physical scale

Use bundled `Mora Inter`, then `Arial, sans-serif` as a failure fallback. Verify
the actual font loaded; a CSS font-family declaration alone is insufficient.
Do not install or switch to Plus Jakarta Sans, DM Sans or a new font during an
implementation pass. A future font change needs an explicit reference update.

| Role | Size / line height | Weight | Tracking |
| --- | --- | --- | --- |
| Home/page greeting | 28 / 35px | 700 | -0.02em |
| Module/semester heading | 24 / 31px | 700 | -0.015em |
| Featured module title | 28 / 35px | 700 | -0.02em |
| Question prompt | 18 / 27px | 600 | -0.01em |
| Body/context | 16 / 26px | 400 | normal |
| Answer | 16 / 23px | 600 | normal |
| Primary navigation (desktop) | 16 / 24px | 500 | normal |
| Button | 15 / 20px | 700 | 0.01em |
| Module card label | 14 / 20px | 600 | normal |
| Caption/helper | 14 / 21px | 400 | normal |
| Short code/semester tag | 11 / 14px | 700 | 0.06em |
| Analytics numeral | 32 / 36px | 800 | -0.02em |
| Code/pseudocode | 14 / 24px | 400 | normal |

Use tabular numerals for timers and aligned statistics. Do not enlarge every
label or shrink the entire UI to force a composition to fit. Math keeps the
existing safe KaTeX serif fonts; code uses `ui-monospace, Consolas, monospace`.
JetBrains Mono/Fira Code are not assumed installed or bundled. There must be no
network font dependency in the offline-critical shell.

Spacing scale: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64px. Ordinary corners 12px,
support cards 16px, large feature cards 20px, dialogs 20px, action pills fully
rounded. Avoid choosing new radii/gaps ad hoc for neighboring controls.

### Section-card borders and spacing

Reserve a 1px border in the box model; hover and keyboard focus must not move
content. Keep ordinary section borders neutral (`#E2E8F0` on the current Home
cards), with a subtle static shadow where the surface calls for elevation.
Use 16px corners for support cards and 20px for feature cards unless a reviewed
surface specifies another radius. Do not apply module accent colors to ordinary
section borders; the module artwork tile may retain its themed outline.

Use 24px side insets for supporting content and 40px for a roomy desktop feature
card. Reduce feature insets to 32px at split widths and 24px on phones; keep long
labels wrapping rather than squeezing typography. Use 24–32px between distinct
content groups, 16px between parallel actions, and 32px between desktop section
cards (24px at narrower widths). These are reusable rules for new/scoped section
work, not authorization to restyle every existing page. Preserve the reviewed
Modules, Admin and study-menu measurements where their specific rules differ.

### Vertical alignment for controls

Use these rules for buttons, tabs, chips, segmented controls, and the text inside
fields. Apply them in design frames and in the browser.

- **Size the control and its label separately.** Define a minimum control height,
  the label line height, and equal top and bottom insets. Center the full text
  line box inside the control. For example, a 40px control with a 20px label has
  10px from each outer edge to the line box. Measure the line box because the
  visible letter shapes vary with the text.
- **Align neighboring controls as a group.** Use a shared centerline for
  single-line controls in the same row, including icon-and-text controls. Give
  peer controls the same height and spacing tokens. Keep the gap between controls
  separate from the padding inside them.
- **Keep geometry steady across states.** Place underlines, focus rings, and
  decorative borders outside text layout, or reserve their space in every
  state. Hover, focus, selection, disabled and loading states should preserve the
  control height and label alignment. Any intentional press movement follows
  the tactile control rules.
- **Make room at narrow widths.** Tighten the gaps between controls or wrap the
  row at a defined breakpoint. If a label wraps, let the control grow and center
  the whole text block with equal top and bottom insets. Keep labels and actions
  reachable at the supported widths and zoom levels.

Verify these rules with the loaded font and rendered dimensions in the
[quality checklist](docs/design/QUALITY.md#vertical-alignment-checks).

### Custom dropdown menus

- **Prohibition on native OS `<select>` popups:** every single-value dropdown selector
  (including Admin Studio, Curriculum, Januda Ayya Admin, Januda Ayya chat `Help with`,
  Settings/You selectors, and quiz/filter selectors) uses the Mora custom floating popover
  (`MoraSelect` or the global progressive dropdown enhancer). Do not expose OS-default
  blue selection highlights anywhere in the UI.
- **Trigger geometry:** resting state uses `#F8F8F8` surface, `1px solid rgba(0,0,0,0.08)`
  border, dark `#140404` ink, rounded corners (`14px`–`16px` ordinary, `999px` compact
  inline variant), and a rotating chevron icon. Open state switches to `#FFFFFF` canvas,
  `#15B441` border, and a subtle green ring (`rgba(42,200,82,0.15)`).
- **Floating popover listbox:** `#FFFFFF` canvas, `16px` radius, `1px solid rgba(20,4,4,0.09)`
  border, and `0 14px 36px rgba(20,4,4,0.14)` elevation. Option rows use `11px` corners,
  `#F5F6F8` hover/keyboard highlight, and `#EAFAEE` background with `#009B2B` ink plus
  trailing checkmark for the selected option.
- **Placement and clipping protection:** mount the active floating popover on `document.body`
  (`position: fixed`) above drawers, chat windows, and overflow containers. Measure space
  below vs above the trigger and flip upward (`data-placement="top"`) whenever space below
  is smaller than the menu height (such as bottom-anchored `Help with` in Januda Ayya chat).
- **Keyboard and DOM fidelity:** support `ArrowDown`, `ArrowUp`, `Home`, `End`, `Enter`,
  `Space`, `Escape`, and type-ahead while keeping the underlying `<select>` live in the DOM
  for form serialization, validation, and screen-reader parity.
- **Multi-row listbox exception:** `<select multiple>` and `<select size="n">` (`n > 1`)
  multi-row scrolling listboxes (such as the math symbol catalog list) remain inline scroll
  lists rather than popup dropdowns.

## 5. Layout and screen compositions

### Shared desktop shell

- Main header 64px high, white and opaque in every scroll state. Use a 1px
  `#E5E5E5` divider and a quiet neutral shadow. Inner width 1200px with 24px
  minimum side padding.
- Use the supplied geometric crest and MORA wordmark as one lockup. Its display
  width is 140px on desktop and 110px on narrow screens. Home, Modules, You and authorized Admin use
  16px outline glyphs with an 8px icon-to-label gap on desktop.
- Center desktop navigation labels at 16px/24px in medium Inter. Use 14px/20px
  in the narrow primary row. See the [Modules layout](#modules-and-semesters--owner-modules-desktop-and-owner-modules-mobile)
  for compact navigation and the phone bottom bar.
- Active primary and Admin section tabs use black text and a 2px black underline.
  Keep inactive labels `#666666` and draw the underline outside the text layout.
  Mark only the current destination and its actual parent section.
- Keep the header, tabs, and content at the same horizontal position and width
  when switching between shorter and taller tabs. Reserve a stable gutter at
  the page scroll root, and keep the scrollbar available. Apply this to new
  tabbed surfaces and check both directions with visible desktop scrollbars.
- Where You is visible, use the three-line menu from `owner-header-menu` in
  place of the signed-in account pill. Use a white panel with quiet separators
  and shadow. Use regular Mora Inter at 16px/24px, normal letter spacing, and
  48px minimum rows. Settings opens the existing profile route with the
  settings layout. About and Help open same-page placeholders. Signed-in
  users can log out from the menu.
- Use the two supplied 18px glyphs from `owner-header-icons` beside the labels
  for Sign in and Install. Use the hero's bold Inter for guest Sign in and
  the navigation's medium Inter for Install. Match glyph color to the label.
  Reuse the same white Install pill on Home, both Modules lists and the module,
  topic, unit and paper menus. Preserve the existing visibility and prompt rules.
- Do not add XP/streak pills, install banners or a second floating navigation
  system merely because the reference has one. Existing functions remain reachable.
- Normal page content: max-width 1040px with 24px side padding. At 1024px the
  composition must adapt inside the viewport, not create horizontal page scroll.

Most learner views use the 1000px desktop breakpoint. Home uses its updated
white design at every supported width and pointer setting. It stays in two
columns down to 720px, then stacks activity before the module carousel and
featured topic card. Main navigation wraps below 620px. Never restore the
legacy Home through a narrow-width or touch-only branch. Record actual CSS
viewport and zoom and compare native phone captures for every UI batch.

### Card and Install elevation

| Surface | Approved treatment |
| --- | --- |
| Semester cards in both Modules lists | `0 4px 18px rgba(30, 45, 75, .07)` |
| Module cards inside a semester | `0 2px 8px rgba(30, 45, 75, .055)` |
| Shared white Install pill | `1px solid #D3D7DE` border and `0 1px 4px rgba(30, 45, 75, .08)` shadow |

Keep the shadows static and preserve the card and control dimensions. The
semester card has stronger elevation than its module cards.

### Home — `owner-home-up-next`, `owner-home-metrics`, `owner-home-carousel`

The owner's latest correction supersedes the earlier permanent Explore card and
the v173 generic module card. This is a local implementation candidate, not an
owner-approved finished frame. Keep the crest, white canvas, bundled Inter and real data.

Use a 1280px content cap, one-third activity / two-thirds featured card and 32px
column gap; stack below 720px. Reserve 64px for the greeting with 32px before
the shared card row. The carousel is independent of this reserve and must not
push the module card below the streak card. Both white top borders stay aligned
within 1px on two-column layouts, including after module selections.
Match the latest screenshot's hierarchy (`owner-home-spacious-cards`): 28px bold
greeting with 👋, 30/36px module title at weight 900,
56px streak numeral, 24px statistic numerals and compact uppercase labels.

Limit the revolving roster to five distinct confirmed enrolled modules, latest
practice first, then curriculum order. Use the existing My Modules outline icons
and tinted tiles, not full-color illustrations here. The selected center is largest
(112px), immediate neighbors medium (64px), farthest smallest (40px). Below 720px
use 88/56/40px. Keep hit targets at least 44px and reachable without overlap.
Place the carousel across the module card's top border, with all five visual
centers on the same horizontal line (`owner-home-centered`). Desktop offsets
are 104/184px; at split widths use 88/144px to keep all five logos visible. Phone
offsets remain 72/128px. User selection alone rotates the carousel. Hover/focus
may scale or recolor a tile around its center; do not lift it off the shared line.
Mask the card border directly behind the carousel throughout rotation. Keep the
carousel tiles mounted during updates to progress or activity for the same roster.

Center ⚡ UP NEXT, the **module name**, and its semester/topic metadata below the
selected logo. The 2026-11-18 owner choice explicitly supersedes the topic-title
heading in earlier screenshots. For example, show **Materials Science** with
**Semester 1 · Topic 7** below. Selecting another topic or Mixed practice must
never replace the module name. Mixed practice uses **Semester 1 · Mixed practice**
without a fabricated topic number. Topic names remain in the practice list.

Take semester labels from the existing curriculum and confirmed module locations,
deduplicated by semester ID in curriculum order. Shared modules show every enrolled
semester label without duplicating the module. Missing labels show **Semester
unavailable**, not a guessed number. Use a positive numeric unit key for the topic
number where present; otherwise use its existing full topic-order number, never
the index of a row in the five-item preview. `owner-home-context` supplies the
numbered metadata style; its topic heading is overridden by the owner's choice.

Prefer the recent unfinished topic when identified, then the first incomplete/
available one. Show previous, recent and next two topics
(fill at boundaries without duplicates), then Mixed practice. Keep these five
options in a paired scroll preview (`owner-home-paired-snap`, 2026-11-16).
Use 88px rows in a 176px window on desktop,
and 96px rows in a 192px window below 720px. Long labels may grow all rows and the
two-row window together. Retain mandatory vertical snapping and
`scroll-snap-stop: always`; coalesce wheel input while advancing to the adjacent
pair. Clamp the end to the final two real options, never Mixed practice alone or
a blank row.

Use a top/bottom opacity mask solely for edge fading, not a gradient background.
Grow/remove each fade continuously with the remaining overflow; remove the top
fade at the start and the bottom fade at the end. The selected topic is prominent
and the neighbor quieter. Scrolling and keyboard focus alone never change the
selection or Continue Practice destination. Retain the first visible topic's
identity through same-account rerenders and row-size/viewport changes. Preserve
native touch scrolling, keyboard activation and reduced motion.
Hide the topic preview's scrollbar, including its arrows and reserved gutter;
keep its native overflow, wheel/touch/keyboard input, mandatory snapping and
edge fades. Never hide the page scrollbar or disable scrolling to achieve this.
The selected Home platform is the reference charcoal
oval with a module-colored outline bolt; other Home platforms are quiet gray
ovals. Keep the large module-page platforms separate. Home remains Topic
Mastery only: no paper-origin inference or new tracking storage. Keep all topics
available on the module page. Continue Practice uses the selected topic's existing
practice/timer flow; Mixed practice uses its existing setup; Browse modules opens
Browse directly. Guest/unenrolled states keep Sign in/Choose your modules.

The 2026-11-17 correction supersedes v176's compressed Home and semester row.
Remove **My semesters** from Home, including its loading placeholder. Semester
membership and management remain in My Modules; retain the Home carousel and
Browse modules action. Keep the existing data readiness and Retry outcomes.

Use 40px above the desktop greeting/carousel row, its 64px reserve, 32px before
the cards and 48px below them. Use a 548px minimum module-card height; the activity
card stretches alongside it. Allow 80px above the desktop module content to clear
the enlarged logo, with 40px side/bottom insets (32px at split widths). Keep the
activity card's 32px top / 24px side and bottom insets. On phones use 24px page-top
spacing, 68px module-card top clearance and 24px side/bottom insets, then 40px
page-bottom spacing. Reserve 44px above the stacked module card in addition to
the normal card gap, so its protruding logo clears the activity card.

Remove the large right-hand Home artwork and its column. Center the heading and
the content column, with progress and the topic viewport capped at 448px; keep
topic-row labels left-aligned. Center the existing action group without changing
its destinations or button styles. Keep empty progress-status spacers hidden but
retain actual notices. Give the UP NEXT badge 16px before the title, the topic
preview 24px above and 16px below, and actions a 16px gap.
Keep card tops stable across module selections. Home should still fit the regular
1536×800 and native 1920-wide review viewports; long content, manual statistics
and errors may grow naturally. Never clip or shrink content to force a fit.

Use DAY STREAK / KEEP IT UP!, real consecutive-day streak and weekday activity.
The activity bar represents existing automatic accuracy, displayed simply as
ACCURACY beside the supplied red target. QUESTIONS uses the supplied yellow bulb.
Manual work stays separate. The module card contains no accuracy figure.
Use the reference's bold weekday labels, quiet centered dots and colored bolt
for actual practice days. Use a neutral three-line divider between the calendar
and statistics; keep the Mora wordmark in the main header. Preserve actual
streaks and counts instead of copying the reference's example numbers.

PROGRESS and attempted / available Q’S measure unique attempted identities over
the known complete module inventory; repeats never increase coverage. Preserve
legacy/published source boundaries. Read selected-module sources and history first,
reuse verified caches, then prefetch other roster modules sequentially except under
data saving/offline. Stale responses cannot replace a new selection/account/route.
Keep the entire Home view in its white placeholder until selected-module data
and history settle on the first load for the current account. Later module
selections keep the greeting, activity and carousel in place while the module
panel indicates pending topics and progress. Bound
local artwork/font waiting to 1.5 seconds and retain the 20-second data deadline.
Resolve palettes through artwork aliases (including computer-science and
computer_science), not a guessed default blue. Separate accent, tint, border,
progress-bar and readable button shades. Materials uses #059669 accents,
#10B981 progress and #A7F3D0 borders. Use #008461 for its white-label action
to retain 4.5:1 contrast.

Use stable pending placeholders; settle reads explicitly, and show a quiet unavailable
state with Retry when necessary. Never invent zero from missing data. No schema,
save-format, score or progress-storage changes are authorized.

### Mascot chatbot and platform companion — `owner-mascot`, `owner-chat-window`, `owner-platform-motion`

The supplied character is 144px desktop / 112px phone as the chat launcher and
112/88px at a reserved chat perch above the composer. Animate one continuous actor
to/from that perch with a short spring-like pop of the panel; do not cover messages,
Send, study actions, navigation or safe areas. Retain the white Inter window and all
existing conversation/format/copy/resize/snap/minimize/maximize controls.
The launcher stays transparent at rest and on hover in both themes. Keep the
visible keyboard focus outline.
The composer offers a compact **Help with** menu for tutoring intents. Model
selection lives in Admin. In an active exam the chat stays reachable for general
help and omits automatic question context.
Response text is immediate; Thinking exits at its loop boundary to the bulb ending.

The Januda Ayya Admin candidate uses the shared Admin header and white section
cards. It groups model editing, category routing, student allowances, capacity
and question-category lookup. Use readable wrap and visible keyboard focus.
On phones, hide the closed launcher while this settings panel is selected to
keep the form controls reachable.
Studio displays question categories in the authoring review before publication.

Module paths (Topic Mastery and Exam Archives) have a separate 112/80px companion
on the selected platform. Rest is scale 1/y0; hover, focus and selected states are
scale 1.08/y−6px, retaining selection after pointer exit without stacking hover scales.
The cog retains its larger base geometry. Hover changes no selection, action
or mascot. Mouse/pen pointer entry must also work on hybrid devices whose
primary pointer reports touch; clear it on leave/cancel and preserve reduced motion.
Clicking transfers the character through a visible crouch/sink behind the old platform
rim and spring-out/settle at the new rim in roughly 400–500ms, not opacity teleportation.
Latest selection wins; recalculate geometry during scroll/resize and clean up on navigation.

Independent controllers share pinned source art/player code and lazy asset payloads,
not playback state. Use idle, shuffled taps, three/six-tap balance/fall escalation,
Thinking and its resolution, genuine errors and completion celebrations. Sleep after
60s of visible inactivity and wake on interaction. Do not fabricate completion to
display effects. No production test controls. Reduced motion uses representative
stills, hidden/offscreen work pauses, and failures retain static SVG fallback.
The static local server still has no real AI endpoint; synthetic replies verify UI only.

### Modules and semesters — `owner-modules-desktop` and `owner-modules-mobile`

Semester-first navigation with actual department/stream choices where applicable.
Visible semester selector, membership/enrollment controls and accurate module list.
Use the eight supplied semester lockups beside the readable labels in student
Home, Browse Modules and My modules. Their colors are artwork, independent
of enrollment and availability states.
My Modules and Browse Modules share the same semester and module cards. On
desktop, cap the layout at 1040px with 32px side gutters. Leave 40px from the
header to the page content and 32px after the title area. My Modules has a
plain title beside Browse modules. Use 28px semester corners, 20px module
corners, 52px icon tiles and the shared [card elevation](#card-and-install-elevation).
Use two columns from 768px with 24px column gaps and 16px row gaps. Use one
column below 768px. Below 620px, use a 430px cap, 16px outer gutters, 24px
before and after the title area, 24px semester corners, 18px module corners,
and 12px grid gaps. Use 40px icon tiles, decreasing to 32px at 370px and
below. Wrap long labels. Put semester actions beside the disclosure and module
actions beside the entry. Keep the actions separate and at least 44px high.
Keep the semester disclosure and module entry free of chevrons. Use minimum
tile heights of 112px from 1000px, 96px from 620px through 999px, and 88px
below 620px. Give interactive tiles a modest edge, tint, shadow, and scale
response on fine-pointer hover. Use a focus ring and touch press feedback.

Semester artwork uses S1 `#334AFA`, S2 `#29CC57`, S3 `#FFC107`, S4
`#9C51FA`, S5 `#FF7139`, S6 `#00BCD4`, S7 `#EC4899`, and S8 `#5C32FF`.
Use the mockups' tinted outline icons in both module grids. Use a neutral outline
fallback for other modules. Show the full-color artwork on entry to a module,
including on phones.

**Navigation.** The main Modules link opens My Modules. Its title action
opens Browse Modules, and Add modules opens Browse at the chosen semester.
Browse has a Back to My Modules link. Below 620px, both lists use the white
84px bottom bar plus the phone safe area. Reserve that height below the content.
Show Home, Modules, You and Admin when authorized. Mark Modules active across
the module routes.

**Verified local behavior.** My Modules shows enrolled semesters and modules.
Open the first enrolled semester by default and retain the student's expansion
choices on same-account, same-tab reload. Browse Modules uses the selected
published semester to control expansion, with department, stream and membership
controls inside its card. Preserve deep links, accurate module counts and the
existing Add modules, Leave semester and Unenroll actions where applicable.

Do not introduce sequential locks, connector paths, fabricated module codes,
pinning, prerequisites or reorder real curriculum data to mimic the reference.
Keep join, leave, opt-out and retry controls functional.
React renders the module entries in both libraries and the study-path platform
buttons. Module tiles and platforms use pointer state for smooth hover, while
the existing enrollment, path selection, mascot and quiz handlers retain their
actions. The classic templates remain available if the React bundle fails.
Use realistic synthetic 0/1/many-module cases, not just one convenient sample.

### Module / paper entry — `paper-module-entry`

**Composition target.** Use a 1040px two-column layout with a 48px gap. The left
summary is up to 360px wide and may stick at 96px while it fits the viewport.
Module icon, title, description and semester remain on the left. Existing mode,
paper and unit controls remain on the right. Blue primary action 48px high.
Use the visual rhythm of Gemini's pathway without importing lesson/node behavior.
Content counts, availability, downloads and Coming soon states remain truthful.
The locally verified study menus use the [white canvas and startup
behavior](#loading-and-recovery). The composition dimensions above remain targets.

The module landing uses the reviewed winding path with raised platforms.
Topic Mastery combines existing past-paper practice and target questions by
authored topic. It shows one platform per available topic and starts Practice.
Mixed practice sits last on a larger, module-tinted cog. Its setup offers a
source filter, topics, question count, Practice, and Exam where enabled.
Exam Archives keeps a continuous path ordered by year, newest first, with
undated papers last. Each batch keeps its title and separate platform.

Leave 48px below the main header for the two-column layout and 24px for the
stacked layout. Align the summary with the outlined, raised mode toggle on
desktop. Let platforms scroll behind it with the space above it visible.
Use an icon-only Back control with a 44px hit area and accessible label. It
moves with the summary, then settles into the card with a heavier stroke
and 48px hit area. On narrow screens it sticks above the toggle.

Reveal the mastery action dock on selection and dismiss it on scroll. Keep
pill-shaped dock actions and subtle module-color elevation. Use edge and
accent changes for platform hover and focus, and remove movement for reduced
motion. The mascot is reviewed separately in the local mascot lab.

### Supplied-animation mascot lab — `owner-mascot`

The standalone lab uses the owner's corrected-cap SVG and twelve Lottie exports,
preserved with source hashes. Its artwork and animation are candidates for review.
Center one enlarged character with playback controls below. Keep the exported
colors and shape, bundled Mora Inter, white canvas and reachable touch controls.

Idle loops Short Celebration frames `[0, 120)` at 60 fps. Finish its current cycle
before a reaction, skipping that clip's duplicate idle introduction. Shuffle the
two One Tap variants without consecutive repeats. Three to five rapid activations
queue Almost Fall and six or more queue Fall, with at most 700 ms between taps.
Escalate at a shared motion boundary and finish recovery automatically. The derived
fall playback restores the shared character size and frames the sideways travel.

The default new Thinking variant is the 120-frame export. Its thought cycle is
`[150, 210)`. Answer Ready finishes that cycle, then plays the authored resolution
and light bulb once. Sleep uses the closed-eye `[240, 330)` cycle and wakes through
its ending. Small six-frame corrections close derived runtime loops and match
their exits. Originals remain intact, available in the separate clip inspector.
Pause offscreen/hidden playback, cancel stale reactions and superseded answers,
and provide stills plus explicit Replay under reduced motion. The original SVG
is the fallback when the local animation player or assets cannot load.

### You / analytics — `paper-you`

The approved account layout uses a classic-script React island. The Overview
gives Flagged Questions, Smart Practice, and Learning Activity separate white
cards with 24px corners and neutral borders. Preview up to three saved flags
and put the rest behind Detailed view. When there's no review work, show activity
first. Activity supports Week, Month, Year and All time. Module details show
verified distinct coverage with one module-colored fill. The paper archive
pairs module icons with neutral score badges near Review. Personal milestones
come from saved study activity.

Under the student's name, show the saved batch badge and department when
available. Omit any missing value and leave the university name out of this
subtitle.
Former You links open the current interface. Statistics opens Learning Activity,
Weak Areas opens Smart Practice, and Achievements opens Milestones. Quiz
History uses a panel in You with the same header and three tabs. The old
secondary navigation and legacy sign-in form are retired. If the account bundle
fails to load, offer a reload from a white recovery screen.

White/neutral summary; no green weekly banner. Existing activity/history/weak
areas/achievements/leaderboard/profile destinations remain accessible. Calendar
Week/Month/Year navigation, three comparable KPI cards (attempts, automatic
accuracy, time), blue activity chart, manual work separately and module progress.
32px metric numerals, neutral labels, 24px panel padding. Do not invent XP,
completion percentages or lesson completion. Missing data is not zero activity.
Manual-only work has no artificial accuracy percentage. Real period labels and
empty/error/offline states are part of the composition, not follow-up polish.

### Learner settings — `owner-settings`

Both the header menu and the You profile control open Settings at the existing
profile route. Use the owner's supplied `mora_settings_page_tsx_1.tsx` layout,
including its own header, four sections, avatar picker and illustrations.
Preserve the original spacing, classes and artwork. Connect these controls to
the current account, password, avatar, intake, flag and recovery services.
Use real account values and report unavailable operations without saving demo
values. The Settings reference's illustrations and accents apply to Settings.
Use the Mini Januda avatar on lavender `#EDE9FE` for a default student profile.
Keep a student's selected avatar, background or photo. Label the profile selects
**Intake batch** and **Current semester** without trailing captions.

### Admin and account/secondary pages

Use the reviewed Admin shell and the `studio-hybrid` layout input. The full
Admin interiors remain candidates for screen-by-screen review. Keep the canvas
white at supported widths, including with a saved dark preference.

Cover Statistics sub-tabs, Security, Sample bank, Settings, Curriculum, Studio,
dialogs, tables, validators, previews, upload/crop states and destructive controls
when their surfaces are assigned. Use white metric cards, neutral numerals and
Inter labels. Reserve blue for primary actions and local controls such as the
selected Studio step. Keep authoring controls reachable and preserve existing
authorization, verification and failure states.

#### Admin navigation and spacing

Use `owner-admin-console` for Admin typography, spacing, cards and controls.
The Content Studio workflow and all Admin panels use Mora's existing data and
permissions. Keep the Sample bank in the local synthetic harness.

| Element | Rule |
| --- | --- |
| Primary header | Use the same white header across Home, Modules, study paths, You and Admin. Keep its height, wordmark, icons and controls fixed across routes. From 620px use one 64px row. Below 620px use a 52px brand and controls row with a 44px navigation row. Reserve the page scrollbar gutter across routes and tabs. |
| Admin tabs | Keep the white 52px strip flush beneath the primary header. Show Content Studio, Statistics, Curriculum, Januda Ayya, Security and Settings in that order. Open Content Studio for an unlocked Admin and follow the current MFA policy when access is locked. Use 14/20px Inter. |
| Horizontal tab gaps | Use 28px between primary links at widths of at least 1000px and 18px below. Use 28px between Admin sections above 760px and 24px below. |
| Selection and dividers | Both rows have a full-width 1px `border` divider. The active Admin label and active section label use black text with a 2px black underline drawn over the divider, outside the text layout. Inactive labels use `secondary`. |
| Admin workspace | Align the tab strip, title and workflow rail with the shared header gutters. Keep horizontal tab scrolling local to the tab strip. Use white cards with fine borders and 24px radii. Use quiet pill buttons and a dark fill for primary actions. |
| Content Studio banner | Start 32px below the Admin bar. Use a 26/34px heading and a 14px subtitle with a 4px gap. Leave 20px between the banner and the workspace grid. |
| Active step heading | Keep the 20px bold H2 inside the editor column. Put its 13px context line 2px below, then leave 16px from the heading block to the editor card. |

Use `studio-hybrid` for Content Studio. Keep the six numbered steps in a 192px
left rail with a quiet border and a green selected step. In Validate & Merge,
place the editor beside a 276px details column for validation summary, merge
destination and local draft. Below 1100 CSS px stack details under the editor.
Below 620 CSS px put the steps in two columns above it. In the side-rail layout,
keep the workflow pinned below both header rows when scrolling any step. Give
the rail its own vertical scroll on short viewports. Keep JSON scrolling inside
the editor and preserve the existing validation, recovery and release controls.

In Private Testing, group the two authored hint fields by question ID. Save
both together and show an inline error when either is empty. Older questions
may have no hints; editing hints does not change the scored question.
The verified V2 draft preview uses the learner renderer for math, code, figures
and answer fields. In practice, Check waits for required responses, and authored
hints and explanations follow the learner sequence. Exam preview keeps feedback
hidden until submission. Preview responses stay in memory.

Measure row heights, line boxes and gaps in CSS pixels. The underline and
divider sit outside the label's layout, so selection must not move the label.
Compare fresh browser renders at 650px and 680px, at 619px and 620px around the
wrap point, at the actual reported viewport and zoom, and at the standard
desktop sizes. See the [quality workflow](docs/design/QUALITY.md) for the
evidence to record.

#### Admin states and interior targets

Use labeled, glow-free status badges with dark semantic text on a pale fill.
**Validate JSON** uses the primary action style. A successful check gets a green
status badge.

| State | Examples | Text | Fill |
| --- | --- | --- | --- |
| Ready | Published, Live-compatible, checks passed | `#14532D` | `#E9FBF0` |
| Pending | Verification required, Draft | `#92400E` | `#FEF3C7` |
| Blocked | Archived, Preview-only for live import, unavailable policy | `#B91C1C` | `#FEF2F2` |

In Curriculum, use indentation and spacing to show hierarchy. Keep semester
headings prominent, nest module rows beneath them, and indent **Manage
appearance** and **Edit shared module** another level. Style these as quiet
child actions with lighter visual weight. Use neutral text and a subtle neutral
selected fill, with no branch lines. The Pencil candidate targets 48px between
semester and module rows and 32px between stacked child actions. These are
composition targets for visual review.

Keep the four Statistics views and their existing controls. In candidate
layouts, use neutral metric cards, a labeled activity chart and tables that
scroll within their own panels. Security needs distinct verification and locked
states. Sample bank distinguishes Live-compatible from Preview-only and shows
empty folders explicitly. Settings groups existing controls by purpose, makes
immediate changes clear and presents Smart Practice as read-only information.

## 6. Universal question player

Target compositions: `paper-question` and `paper-states`; videos inform behavior.
The main Home/Modules/You bar is replaced during an active session by a persistent
white session header, not by an empty page. It contains Exit at left, compact
Previous/progress/Next cluster centered, and existing timer/Pause/count at right.
Never move these offscreen or duplicate timer IDs. Do not add an XP counter.

Header 64px. Progress track 180–320px wide, 8px high, neutral track and semantic
green fill only for real answered progress. Total cluster <=440px. Arrows have
accessible names; their enabled state comes from the existing session engine.
Do not enable Previous in a mode that cannot safely navigate backward.

Question column max-width 640px. Readable 18px prompt, 16px supporting text,
20px prompt/figure spacing. Long questions scroll in the designated content area;
Exit, Pause and the bottom action stay reachable at 1440x900 and 1024x768.
No tinted nested renderer panel or old theme surrounding the new shell.

V2 uses the preview’s answer cards and bottom actions. Check is available once
the question loads and all required response fields are filled, including each
matching row and each required numeric entry. Get help opens Januda Ayya’s guide
and reveals the first authored hint. After checking, Explanation shows the
written walkthrough. Structured self-assessment uses Show model answer and
requires a self-mark before continuing. Manual written questions use Submit
response and are recorded for review. The guide opens beside the question on
desktop and below it on narrow screens. In active exams it only shows hints.

The V2 attempt owns responses, hint order, Assisted status, grading and saves.
If the guide bundle cannot load, inline hints and explanations remain usable.
A separate visual region can hold an approved component during an explanation.
It stays hidden unless a component is supplied. Published V2 content does not
configure that region in this stage.

V2 questions use a neutral Flag pill that turns amber when selected. The
Flagged questions picker reopens flagged items within the current attempt,
including in results review. Flags stay until removed. Guests keep flags on the
device and signed-in flag changes sync when connected. Practice Flagged opens
the module’s flagged published questions in V2 practice and uses verified saved
sources offline. Flags are independent of scores. Jumping back to a flagged
practice draft preserves the response and keeps it editable until the student
checks or submits it.

For active study questions, present a single separable figure or code block
beside the prompt and answers on wide screens and stack it on narrow screens. Keep multiple,
shared and interleaved figures with their authored blocks. Give display
equations a neutral, horizontally scrollable box, retain inline KaTeX in the
sentence and group explicitly marked statements in a quiet box. Preserve
plain source and indentation for code. Code-output responses accept multiple
lines. Matching choices show short plain-text labels in the picker and retain
labeled references for rich content. In V2 practice, identify correct and
incorrect choices in text after Check.

### Image questions, tables and formulas

- Preserve authored ordering, equation/figure labels, units and image aspect
  ratio. Never crop to fill or apply decorative tint/filter to a question image.
- A figure has a white wrapper, optional fine neutral border and 12px corners.
  Max display height 440px; wide/tall source stays legible through Enlarge.
- Caption and Enlarge figure share one **white** footer row. Original image/viewer
  semantics remain, with keyboard access and focus restored when closing.
- Missing images have a neutral explanatory fallback and leave question controls
  usable. Enlarged views must support labels, diagrams and scanned paper figures.
- Tables have neutral rules and local horizontal scrolling. Math retains safe
  rendering, source fallback, wrapping and the existing worker bounds.

### Code and pseudocode

White toolbar, `codeSurface` body, `codeInk` plain source. Preserve line breaks,
indentation, literal symbols and copy output exactly. Horizontal overflow belongs
inside the code block. Never treat pseudocode or pasted code as executable HTML.

The design target is **syntax colors off by default**, with an explicit optional
control. Use one shared component when authorized. Do not persist a preference
or change storage/session shape without a separate instruction. Unknown languages/large
snippets stay readable and plain; highlighting must be bounded and not execute
source or bypass sanitization.

The optional code tokens follow the supplied Night Owl Light examples. The
function and string roles use deeper colors for readable normal-size text on
`codeSurface`. Apply these colors exclusively to source tokens when enabled.

### Answer components

Short single/multiple choice: two equal columns, 12px gap. Long text, code, tables
or complex math: one column. White options, 1.5px border and 3px solid bottom lip,
12px corners, min-height 56px, padding 14px 20px. A/B markers remain quiet and
aligned. Whole choice is operable by pointer/keyboard with genuine input semantics.
Selected-before-check: local selected tint, blue border, blue bottom lip, dark ink.
Correct: green semantic treatment and explicit Correct/check indication.
Incorrect: yellow/amber semantic treatment and explicit Incorrect/Try again text.
No color alone, invisible input focus or shared height that clips rich answers.

Existing numeric/text/matching/manual inputs keep their response ownership. Input
minimum height 42px; units outside the editable field; visible label and focus.
Manual work never becomes automatically correct because it received a green CTA.
Drag/token builders and inline formula editors remain proposals until authorized.

### Check, feedback, pause and completion

| Visible state | Presentation | Behavior boundary |
| --- | --- | --- |
| Unanswered | Disabled neutral Check, 220x46px pill | No answer receipt or score mutation |
| Pending answer | Dark Check with solid lower edge | Selection is ungraded; existing Check handler owns submission |
| Correct practice response | Green feedback, dark-ink Continue; optional existing explanation | Preserve actual grading and next permissions |
| Incorrect practice response | Yellow feedback; Try again only where the mode already permits it | Never silently add unlimited retries or alter Smart difficulty |
| Exam response | Neutral selection/navigation, no correctness reveal before submission | Existing exam policy wins |
| Paused | Clear paused state; locked answers/check/navigation | Existing Resume and usable paused-Finish remain |
| Save pending/failed | Accurate queued/error/retry status | Not a false Synced or Saved claim |
| Complete | Existing result/history/receipt behavior | No extra session, fake rewards or score recalculation |

Bottom actions occupy one stable row. Check is 220px; paired secondary help up
to 110px with a primary action of 180–220px. Content cannot sit behind the action row. For published V2 questions with two authored hints, show Hint 1 before Hint 2 in the question column, including during exams. The first reveal labels the attempt Assisted in results and history without changing its academic score. Older questions without hints keep the existing explanation path. If a behavioral owner prevents
the exact reference action, expose the limitation; do not write around the engine.

## 7. Dialogs, motion and loading

Quit dialog: 400px maximum width, 20px radius, 28px/24px padding, neutral backdrop,
20px title, actual-policy copy, dark Keep learning, readable destructive Quit.
Focus enters the dialog, keyboard dismissal follows policy and focus returns.
Quit and direct navigation use the existing save/leave guard.

Motion tokens for a later authorized pass: press 100ms / 2px translation; state
color 150ms; dialog enter 200ms / exit 160ms with <=8px translation; accordion 250ms;
progress 350ms. Prefer opacity/transform; no recurring layout work, box-shadow
animation or global transitions on every element. Reduced motion removes travel,
shake and nonessential waits. Never delay a cached route to show an animation.

Correct chime/retry sound, subtle shake and descending Mora M are reference
behaviors, not part of this tools-only update. When authorized, sound is optional,
user-gesture initiated, audible at a balanced level and independent of scoring.
No mascot/gradient launch trail. Loading must report real pending work and always
resolve to a usable outcome/retry, regardless of animation or sound availability.

### Loading and recovery

Use a white canvas from first paint on the updated Home, My Modules, Browse
Modules, You and module, topic, unit and paper menus. Apply it on direct links,
reloads and in-app navigation, including with a saved dark preference. Use the
Modules loading pattern for pending pages and sections. Show still, soft-gray
rounded blocks shaped for the destination on the white canvas. Make loading
status available to assistive technology without showing a bare loading line.
Reveal the ready view together. The updated Home retains confirmed same-account
content during a background refresh. Keep the quiz and exam player on its own
loading path. Preserve the [page scrollbar gutter](#shared-desktop-shell) through
pending and ready states.

- **Unavailable and empty views** (`owner-unavailable`). Use a neutral
  rounded status strip with an icon and existing recovery action. For a full
  page failure, use a white recovery card with a thin border. Hide unverifiable
  progress figures, tracks and streaks while preserving confirmed zero values
  and the existing ready-state progress meter.
- **Pop-up statuses** (`owner-status-pills`). Use a white pill with a
  semantic icon disc and a quiet border for confirmations, install and update
  prompts, offline notices and warnings. Keep actionable prompts available
  until handled. The Install button in the header uses its existing styling.

- **Data readiness.** Home waits for the account state needed for its first
  view. My Modules waits for confirmed enrollment. Browse Modules starts any
  missing signed-in enrollment reads. Study menus wait for bundled data or
  verified published choices, using the existing offline path where applicable.
- **Asset readiness.** Modules lists and study menus give visible local artwork
  and bundled Inter up to 1.5 seconds to load. Use the available artwork or font
  fallback after failure or timeout. Reveal a cached ready view immediately.
- **Recovery.** If the initial Home or study-route boot is still stalled after
  20 seconds, replace the placeholder with an error and Retry. Once the app is
  running, use the relevant data request's recovery path. Discard late results
  after the student leaves the route or changes accounts.
- **Outcomes.** Pending means a read is in flight. Confirmed empty means the
  read succeeded and returned no matching content. Offline shows usable saved
  content or explains its absence. A failed or unavailable read explains what
  could not be checked and offers the existing retry action. Show zero only
  when the data confirms it.

## 8. Implementation discipline and quality gates

Use a separate Onlook project based on local `main`. Check its worktree's
commit before previewing. Run `npm ci --prefix tests` once in the Onlook worktree
for the synthetic Studio fixture. The design canvas uses port 4275 with
`MORA_TEST_PORT=4275 node tests/serve.cjs --home-chat --januda --content-upload --published-menu`
in Git Bash. The normal Vercel app uses port 4173. Use `/home-chat-test` for
synthetic Home, `/home-chat-test?view=modules` and `/home-chat-test?view=path`
for the module screens, `/published-menu-test` for practice, and
`/januda-preview` or `/content-upload-test` for Admin and authoring states.
Review Onlook changes as a Git diff before applying them to the app.

Read the [Mora design skill](.agents/skills/mora-design/SKILL.md) and
[quality workflow](docs/design/QUALITY.md) for each assigned UI batch.

1. Identify all affected render paths and CSS owners, including inline styles,
   higher-specificity rules, scroll classes, V2/legacy and Admin sub-tabs.
2. Name the visual reference IDs, target sizes/states and behavior owners before
   editing. Reference gaps produce a labeled candidate, not an invented approval.
3. Use shared tokens/components. Replace assigned old treatments; do not append
   another broad override theme or import a screenshot's unrelated features.
4. Inspect real native-browser rendering using synthetic content at both desktop
   sizes, loaded fonts and matching zoom. Include the actual user viewport and
   compare native mobile renders at 390×844 and 360×800 CSS px for every UI batch.
5. Compare composition, typography/wrapping, white/neutral palette, figure/code
   treatment and action states. Review complete page families, not a hero alone.
6. Run regressions and the evidence gate. Unresolved visual findings mean the
   affected surface is incomplete even if every behavioral test passes.
7. Present the whole batch for owner review with screenshots and exact local
   navigation. Owner acceptance, test success and deployment are separate facts.

`python -B tools/check_design.py` validates the design tooling and archived
references. `--tools-only --base <verified-checkpoint>` checks the tracked scope
of a tools-only update against its starting checkpoint.
`--evidence <report.json>` checks future visual evidence completeness, not beauty
or owner approval. No capture, website access, runtime rewrite or deployment is
performed by the tool. A screenshot or review assertion can still be wrong; the
owner must be able to inspect the actual before/reference/after comparison.

### Semester return consistency

The existing curriculumModules return/history state uses the shared My Modules semester and module cards, including enrollment controls and outline icons. It is a Modules-library surface with a white first paint, white saved-dark-theme canvas and the same pending/assets gate. Preserve its selected semester, URL/history and existing enrollment actions. Never fall back to the old Common Modules gradient tiles.
