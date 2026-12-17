# Mora Quiz Question Pack Schema v2

Stage 1 defines a new block-based data foundation for future question packs. It does not migrate or rewrite existing `subject_data/*.js` chunks.

## Pack Shape

```json
{
  "schemaVersion": 2,
  "subject": "cs",
  "bucket": "pastPaper",
  "stimuli": {},
  "questions": [],
  "images": {}
}
```

`bucket` must be one of:

- `pastUnit`
- `pastPaper`
- `targetHard`
- `targetNormal`

## Image Registry

```json
{
  "assetId": {
    "src": "IMAGES/path/to/file.png",
    "alt": "Plain-language description",
    "sourcePage": 1
  }
}
```

`src` is required. `alt` and `sourcePage` are recommended.

## Stimuli

Stimuli are shared passages, figures, tables, or setup text that multiple questions can reference.

```json
{
  "CS1033_2024_FLOWCHART": {
    "title": "CS flowchart",
    "body": [
      { "type": "text", "value": "Use the flowchart to answer the questions." }
    ],
    "images": ["cs_flowchart_fig"]
  }
}
```

A question links a stimulus with `stimulusId`.

## Question Shape

```json
{
  "id": "CS1033_2024_Q001",
  "subject": "cs",
  "unit": 1,
  "topic": "Flowcharts",
  "year": "2024",
  "type": "mcq",
  "stimulusId": "CS1033_2024_FLOWCHART",
  "body": [
    { "type": "text", "value": "What is the output?" }
  ],
  "options": [
    { "label": "a", "body": [{ "type": "text", "value": "10" }] },
    { "label": "b", "body": [{ "type": "text", "value": "12" }] }
  ],
  "answer": { "mode": "single", "value": "b" },
  "explanation": [
    { "type": "text", "value": "Trace the flowchart step by step." }
  ],
  "hints": [
    "Start by following the first branch of the flowchart.",
    "Record how the variable changes at each decision before choosing an output."
  ],
  "source": { "pdf": "CS1033_2024.pdf", "page": 2, "qno": "1", "order": 1 },
  "images": [],
  "status": "published"
}
```

`subject` may inherit the pack-level subject, but authors should include it on new questions when practical.
New Content Studio questions include exactly two authored hints: the first is a
small nudge, the second a more useful next step. Neither should reveal the final
answer. Each is a nonempty plain-text string of at most 500 characters; inline
math syntax may be used. Studio lets an admin review, edit, or remove both hints
before upload. Older questions without `hints` remain valid; there is no backfill.
On delivery, Studio removes inline hints and puts them in the hash-verified
manifest as `"questionHints": {"CS1033_2024_Q001": ["Hint 1", "Hint 2"]}`.
Older quiz clients ignore this optional metadata. The V2 quiz reveals the hints
in order. Revealing either marks that attempt Assisted
in its saved session; the score and answers remain unchanged. Older questions
without hints still work.
For Studio uploads, `unit` is the registered numeric key for the selected
placement. `source.order` is the unique positive integer position in the whole
paper; `source.qno` preserves the printed label. Chunk arrival order is ignored.
Older packs can derive order only from an unambiguous numeric `qno` or `_QNNN`
ID suffix. If those disagree or neither exists, the author must supply an
explicit `source.order`; do not change the ID or printed label to force a match.

### Multiple unit memberships

`unit` remains the required primary unit. Optional `unitKeys` lists all of a
question's topic memberships: 1–100 distinct positive safe integers registered
for the same placement, including `unit`. Ordinary single-unit packs omit it
and retain their existing behavior. For example, one question can have
`"unit": 5, "unitKeys": [4, 5]` for Vectors and Matrices without changing its ID
or duplicating its question object. Array order has no grading meaning.

Studio and the upload validator include/check every referenced unit in the
manifest. Every referenced unit must be published before publication succeeds.
A unit-scoped upload still uses its primary `unit` as its destination; secondary
membership cannot change the destination or refer to another placement.

Published menus, counts, browse and practice match any membership. Selecting
overlapping topics keeps one question, one owning version and one response.
Membership metadata is excluded from the scored identity; original immutable
versions and historical responses remain unchanged.

`unitKeys` is an **authoring/runtime** field. Studio strips it from delivered
question objects and stores the same list in optional, hash-verified manifest
metadata, keyed by the canonical question ID:

```json
"questionUnits": { "synthetic_Q001": [4, 5] }
```

The delivered question retains its primary `unit`. Updated clients validate
and restore the metadata after manifest/pack integrity checks; older clients
ignore this optional manifest field and retain primary-unit behavior. Each
metadata ID must resolve to a V2 question; its list must include that question's
primary unit and every referenced unit must belong to the same placement and
be declared in `manifest.units`. Inline and manifest membership for the same
question is invalid. Inline-only authoring packages can still validate for
private preview, but publication reports `INLINE_UNIT_KEYS` until repackaged in
Studio. No stored version is rewritten automatically.

Deploy the updated upload validator before producing/publishing these new
Studio packages. Existing packages with no extra metadata keep their prior
contract. This does not authorize a bundled-to-V2 identity/history migration
or bypass its existing conflict check. The Python legacy upload packager still
supports flat legacy MCQs only; this change does not turn it into a V2 packager.

## Question Types

- `mcq`
- `multi_select`
- `numeric`
- `short_answer`
- `structured`
- `written`
- `code_output`
- `matching`
- `image_based`

## Block Types

Blocks are used in question body, explanation, option body, and stimulus body.

```json
{ "type": "text", "value": "Inline math may use \\( ... \\) or $...$." }
{ "type": "math", "latex": "\\\\nu = \\\\mu / \\\\rho", "display": true }
{ "type": "image", "assetId": "fluid_diagram_1" }
{ "type": "code", "language": "python", "value": "print(2 + 3)" }
{ "type": "table", "header": true, "rows": [["Symbol", "Meaning"], ["v", "velocity"]] }
```

There is no `html` block type. Do not add one. Legacy raw HTML in old `exp` fields is handled separately by a future adapter and must not become a first-class schema escape hatch.

## Live Studio Layout & Authoring Rules

The live Mora Quiz V2 renderer (`js/question_renderer.js`) reads standard schema v2 blocks and applies structured studio layouts automatically. Follow these authoring rules so packs render cleanly without custom UI code:

### 1. Side-by-side split layout (figures, code, tables, stimuli)

- For a standalone question (no `stimulusId`) with one primary `image`, `code`, or `table` reference, place that block **first** or **last** in `body`. The live player automatically places it in the left column and displays the question stem and options on the right simultaneously (in both Practice Mode and standalone Exam Mode cards).
- For figures, code snippets, tables, or passages shared across multiple questions, put the shared content in pack-level `stimuli` and link each question with `stimulusId`. In Practice Mode the stimulus opens in the left split pane; in Exam Mode, 2+ consecutive questions sharing the same `stimulusId` automatically group inside one sticky left-reference panel.
- Keep interleaved or multi-figure layouts in their exact authored block order; do not split a single diagram into redundant blocks.

### 2. Visual diagram MCQ options (zero descriptive subtext)

When MCQ choices are diagrams, curves, waveforms, or circuits, each option's `body` must contain **only** its `image` block:

```json
{
  "options": [
    { "label": "a", "body": [{ "type": "image", "assetId": "q13_opt_a" }] },
    { "label": "b", "body": [{ "type": "image", "assetId": "q13_opt_b" }] }
  ]
}
```

- **Do not add descriptive subtext** summarizing curve shapes, features, or hints inside `option.body` unless that text is literally printed beside the option in the source paper.
- Keep each option asset's `images[assetId].alt` neutral (e.g., `"Option A diagram for Q13"`) so alt text does not spoil the answer.
- The live renderer automatically lays visual-only options in a responsive 2-column (or 3-column wide Exam) card grid with a dedicated corner zoom button that inspects the diagram without interfering with answer selection.

### 3. Numbered theorem & definition sheets vs statement lists

- **Reference / definition sheets (`1. Title :: body`)**: Inside a `stimulus` (or reference sheet) containing 2+ numbered definitions, theorems, or formulas, put one entry per line in a `text` block using `N. Short Title :: Statement text` (inline `$...$` and display `$$...$$` math supported):

```json
{
  "type": "text",
  "value": "Use the definitions below:\n1. Inner Product :: For vectors $u, v \\in \\mathbb{R}^n$, $$\\langle u, v \\rangle = \\sum_{i=1}^n u_i v_i$$\n2. Euclidean Norm :: Defined as $$\\|u\\| = \\sqrt{\\langle u, u \\rangle}$$"
}
```

  The live renderer automatically renders these as airy white definition cards with numbered badges, concept titles, and bordered KaTeX display-math boxes.
- **Question statement boxes (`I.`, `II.`, `III.` or `1.`, `2.`, `3.`)**: Inside `question.body`, write ordinary statements on separate lines **without** `::` (e.g., `I. ...`, `II. ...`, `III. ...`). The live renderer groups them into a clean `.mora-statement-box`.

### 4. Side-by-side code comparison grids

When a question compares 2 or 3 code/pseudocode snippets, place short label `text` blocks (`"I"`, `"II"`, `"III"` or `"Algorithm I"`, `"Algorithm II"`) immediately before each `code` block in `question.body`. The live renderer displays them in a responsive 2-column or 3-column comparison grid.

### 5. Concise badge metadata & KaTeX hygiene

- Keep `topic` concise (2–5 words, e.g. `"Materials Selection"`, `"Bending Moment Diagrams"`) — it renders directly as the calm module-tinted pill next to `Q#`.
- Use standalone `{"type":"math","latex":"...","display":true}` blocks for display equations (do not wrap `$$` inside `math.latex`), and `$...$` / `\( ... \)` for inline math inside `text` and `table` cells. Always escape JSON backslashes (`\\frac{a}{b}`).
- Interactive `playground` blocks remain schema-valid but are **gated off for v1 launch** — omit `playground` blocks for standard v1 packs and supply `image` assets (cropped PNG or standalone SVG) instead unless explicitly requested.

## Answer Modes

### Single

For `mcq`. `value` is one option label.

```json
{ "mode": "single", "value": "b" }
```

### Multiple

For `multi_select`. `value` is an array of option labels.

```json
{ "mode": "multiple", "value": ["a", "c"] }
```

### Numeric

For numeric-entry answers. `value` may be a number or an array of numbers.

Exact answers use the existing numeric mode with `tolerance: 0` (also the
comparator default when omitted). There is no `numeric_exact` schema type/mode;
that name identifies a sample, not a new contract. For example:

```json
{ "mode": "numeric", "value": [2, -2], "matchMode": "all", "tolerance": 0 }
```

Use nonzero tolerance only for explicitly approximate answers or a justified
numerical margin. The examples below demonstrate approximate comparison, not
a requirement to accept approximations for every numeric question.

```json
{ "mode": "numeric", "value": 0.000001, "tolerance": 0.02, "toleranceType": "relative" }
```

`toleranceType` defaults to `relative` if omitted. Use `absolute` near zero or when a fixed margin is intended.

If `value` is an array with two or more entries, `matchMode` is required.

```json
{
  "mode": "numeric",
  "value": [2, -2],
  "matchMode": "all",
  "tolerance": 0.01,
  "toleranceType": "absolute"
}
```

### Text

For short-answer questions. `value` may be one string or an array of strings.

`matchMode: "any"` means one blank with multiple accepted alternatives.

```json
{ "mode": "text", "value": ["EU", "European Union"], "matchMode": "any" }
```

`matchMode: "all"` means the student must supply all required entries.

```json
{ "mode": "text", "value": ["metre", "kilogram"], "matchMode": "all" }
```

`orderedMatch` and `extraAllowed` are only valid with `matchMode: "all"`.

### Matching pair selectors

New matching questions use stable IDs for both sides and block-array labels.
Each left item has one correct right item. Right-side reuse is disallowed by
default; set `allowReuse: true` only when the source explicitly allows it.

```json
{
  "type": "matching",
  "matching": {
    "left": [{ "id": "left_a", "body": [{ "type": "text", "value": "A" }] }],
    "right": [{ "id": "right_1", "body": [{ "type": "text", "value": "One" }] }]
  },
  "answer": { "mode": "matching", "value": [{ "leftId": "left_a", "rightId": "right_1" }] }
}
```

This is a question fragment, not a complete pack. Older typed-pair matching
remains recovery-preview content and needs explicit conversion before release.

### Self Mark / Manual

For structured, written, proof, or long working questions. The student answers on paper or in their own notes, reveals the model answer, then self-reports correctness in the app.

```json
{ "mode": "self_mark", "value": null }
```

There is no AI grading step.

## Legacy Support

The validator accepts old flat questions:

```json
{
  "id": "legacy_001",
  "unit": 1,
  "year": "2024",
  "text": "Question text",
  "opts": ["A", "B", "C"],
  "ans": "b",
  "exp": "Explanation",
  "type": "mcq",
  "img": "IMAGES/example.png",
  "imgAlt": "Example figure"
}
```

Legacy questions are not rewritten in Stage 1. The validator emits a migration warning.

## Validator Rules

Run:

```bash
python tools/validate_questions.py examples/sample_questions.json
```

Optional image file existence check:

```bash
python tools/validate_questions.py --images-root . examples/sample_questions.json
```

The validator exits with code `0` when there are no errors and non-zero when any error is found. Warnings do not fail validation.
