# Mora Design System Baseline

Revision 1 · system-level baseline (cleaned 2026-12-30).

Applies to **Production Mode** edits in full. Isolated design explorations and interactive prototypes run in **Exploration / Prototype Mode** (see `.agents/skills/mora-workflow/SKILL.md`), which **inherits Mora's fixed anchors** (calm academic clarity, light canvas + `#3B5BFF` blue family, truthful semantic roles, and contrast/legibility minimums) while freely testing alternative materials, typography, layout rhythm, and motion physics without touching production. Whenever the owner promotes a new visual direction, update this file and `docs/design/contract.json` in place — never append contradictory rules.

## 1. Design Pillars & Authority

Resolve production visual decisions in this order:
1. Owner's explicit current prompt and corrections.
2. Owner-approved screen/state in `docs/design/references.json`.
3. This design baseline and its machine-checked rules in `docs/design/contract.json`.
4. Current production code (behavioral evidence only — never proof of visual approval).

Core product pillars:
- **Calm academic clarity:** Content (questions, math, diagrams, code) is the visual focus. Keep surfaces clean, legible, and free of decorative clutter or fabricated XP/progression locks.
- **Truthful semantic feedback:** Green, amber, and red communicate evaluated answers or real status only — never communicate status by color alone. Missing data is never shown as `0`.
- **Unified React UI on static hosting:** Live student surfaces render through the shared Vite + React + TypeScript layer (`tests/question-react-preview/` → `vendor/react-question/`) while preserving existing Supabase, auth, grading, and offline owners.
- **Current light baseline:** Pure `#FFFFFF` canvas with neutral supporting surfaces and bundled `Mora Inter`. Saved dark preference is retained for a future dark theme and never activates legacy dark/glass UI.

## 2. Color Tokens (Machine-Checked Against `docs/design/contract.json`)

| Token | Value | Role |
| --- | --- | --- |
| `canvas` | `#FFFFFF` | Primary page, header, dialog, figure, and code-toolbar surface |
| `surface` | `#F7F7F8` | Quiet troughs and grouped secondary controls |
| `elevated` | `#EFEFF1` | Neutral hover/disabled surface |
| `ink` | `#191919` | Primary headings, body text, options, dark-ink semantic labels |
| `secondary` | `#666666` | Supporting descriptions and captions |
| `muted` | `#999999` | Disabled/decorative metadata only (never essential body text) |
| `border` | `#E5E5E5` | Ordinary card outlines and dividers |
| `borderStrong` | `#CCCCCC` | Emphasized/hovered card outlines |
| `inputBorder` | `#8A8A8A` | Essential input boundaries requiring 3:1 contrast |
| `action` | `#3B5BFF` | Primary interactive accent, focus ring, and chart bars |
| `actionLip` | `#253ECC` | Solid lower edge on blue tactile buttons |
| `selected` | `#EEF2FF` | Local selected-option tint |
| `check` | `#262626` | Primary dark CTA (`Check`, `Keep learning`) |
| `correct` | `#28CC75` | Evaluated correct state and `Continue` (pair with dark ink) |
| `correctLip` | `#1FA85E` | Green tactile lower edge |
| `correctSurface` | `#E9FBF0` | Evaluated correct feedback surface |
| `correctInk` | `#14532D` | Readable correct text on white/tinted surfaces |
| `retry` | `#FFC800` | Retry action / evaluated incorrect state |
| `retryLip` | `#D99B00` | Yellow tactile lower edge |
| `retrySurface` | `#FFF8E5` | Local incorrect feedback surface |
| `danger` | `#B91C1C` | Destructive text and genuine errors |
| `codeSurface` | `#FBFBFB` | Code block surface |
| `codeInk` | `#403F53` | Default plain code text |
| `codeKeyword` | `#994CC3` | Optional syntax keyword |
| `codeFunction` | `#3866C2` | Optional syntax function |
| `codeString` | `#A64545` | Optional syntax string |
| `codeNumber` | `#AA0982` | Optional syntax number |
| `codeComment` | `#687184` | Optional syntax comment |

- **Accessibility minimums:** 4.5:1 normal text, 3:1 large text and essential borders/focus (`2px` `#3B5BFF` focus ring, `2px` offset). Modal backdrop: `rgba(0,0,0,0.45)`.

## 3. Typography, Spacing & Cross-App Principles

- **Typography (current baseline):** Bundled offline `Mora Inter` (`Arial, sans-serif` fallback), safe offline KaTeX serif fonts for math, and `ui-monospace, Consolas, monospace` for code (plain/uncolored by default). Use `tabular-nums` for timers and aligned stats.
- **Scale & rhythm:** Spacing scale `4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64px`; radii `12px` ordinary cards, `16px` support cards, `20–24px` feature/dialog cards, `28px` semester cards, `999px` pills.
- **Zero layout shift:** Reserve borders, focus rings, underlines, and `scrollbar-gutter: stable` outside text layout so hover, focus, selection, font loading, and async updates never shift neighboring elements.
- **Progressive loading:** Paint the destination's stable white layout shell immediately and place `#f0f0f1` card skeletons (`12px`/`8px` corners, `sr-only` status) only inside regions still fetching. Hydrate independent regions as each arrives — never hold an entire page behind one global skeleton, and never restart page entrance animations while a skeleton is visible. Reserve percentage progress bars strictly for measurable real progress — never show timer-simulated fake loading bars. Retain confirmed same-account data across refreshes (stale-while-revalidate) and show a white recovery card + Retry on failure/timeout (`20s`).
- **Authentic interactive guides:** Interactive tours and walkthroughs always render the real production UI components fed isolated synthetic data — never toned-down mock recreations.
- **Core UI standards:** Preserve all invariants enforced by `tests/ui-rules.test.cjs` (slim arrowless scrollbars, custom `MoraSelect` popovers, keyed Januda Ayya chat stream, unified option cards, readable math/figure/code blocks, circular icon-only back buttons, and no decorative student subtexts).

## 4. Motion Baseline (Provisional — Finalized Post-Revamp)

Detailed hover scales, spring parameters, and surface treatments will be locked here **after** prototype direction selection and the UI/motion revamp. Until then, production code follows:
- **Tokens:** `--mora-ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, `--mora-ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, UI interactions `<250ms` (`100–160ms` press feedback).
- **Mechanics:** Animate compositor `transform`, `opacity`, and `clip-path` reveals only; never use `transition: all` or animate layout geometry (`width`, `height`, `top`, `left`) except measured accordion `height`. Keep reading copy crisp at native `1:1` scale (never scale text containers, use fractional subpixel coordinates, or keep permanent `will-change` on static reading cards), and settle layout/scroll before gliding a spotlight or revealing reading copy. Keep motion interruptible from the live on-screen value, gate hover animations with `@media (hover: hover) and (pointer: fine)`, replace travel/springs with short opacity fades under `prefers-reduced-motion`, sync audio + visual cues on the same frame, and never delay cached routes for animation.

## 5. Verification Gates

- `python -B tools/check_design.py` (validates tokens, contrast, `Mora Inter`, and archived reference hashes; `--evidence <report.json>` for formal visual batches).
- `node --test tests/ui-rules.test.cjs` + native desktop (`1440×900`, `1024×768`) and mobile (`390×844`, `360×800`) inspection + `mobile-native` checklist using synthetic data only.
- Local synthetic preview: `MORA_TEST_PORT=4275 node tests/serve.cjs --home-chat --januda --content-upload --published-menu` (app port `4173`).
