# Safe rich formatting and equation authoring

Owner-approved local security follow-up, 2026-11-01: preserve rich formatting,
provide a formula/symbol toolbar, and prevent executable question markup.
Local package: v149 / shell v157. Nothing in this work deploys, pushes, changes
hosted settings or migrates saved questions, scores or progress.

## What authors can use

Content Studio → Setup → complete JSON, and Validate & Merge → chunk JSON, now
include **Math & symbol toolbar**. Six common buttons insert fractions, powers,
roots, integrals, matrices and cases into the equation composer. A searchable
catalogue offers 901 validated examples in 17 categories, available offline.
Authors can also type supported KaTeX commands directly; the catalogue is a
starting point rather than a limit on expressions.

Place the JSON cursor inside a question's text or math string, choose/type an
expression, inspect the live preview, then **Insert equation into JSON**.
Insertion escapes JSON once and uses the existing input/autosave handler.
Validate the JSON normally afterward. IDs, answers, destination settings and
metadata strings are protected from toolbar insertion. Invalid expressions
disable insertion; pending previews cannot insert an older expression.

For V2 math blocks, insert raw LaTeX into `latex`/`value`; the block's existing
display setting controls its appearance. For text strings the toolbar inserts
inline `$...$` or display `$$...$$` delimiters. Existing `\(...\)` and `\[...\]`
delimiters also remain supported. V2 text blocks retain their existing text
semantics; use typed math/table/image/code blocks for those features.
V2 table cells now render delimited equations while keeping other cell text
literal; HTML in a typed table cell is never interpreted as markup.

Legacy rich fields preserve paragraphs/headings, bold/italic/underline, lists,
tables and cell spans, superscripts/subscripts, safe links/images and approved
colors, typography, alignment, spacing, borders, dimensions and numeric image
filters. Basic formatting remains HTML; KaTeX handles mathematical notation.
Full LaTeX documents/packages and executable HTML extensions are not supported.

## Security boundary

`js/safe_formatting.js` owns the shared allowlist. Browser rendering uses genuine
DOMPurify; local backend upload validation inspects the parsed HTML tree with
parse5 and applies the same tag/attribute/style/URL policy. This rejects encoded
JavaScript URLs, including entity/control-character tricks, as well as script
tags, event handlers, arbitrary app-action attributes, IDs/names, forms,
iframes, unsafe CSS, SVG and MathML supplied as raw question markup.

Allowed links use HTTP/HTTPS, safe relative paths or mailto. Images may also use
blob URLs or base64 PNG/JPEG/GIF/WebP; SVG/data-HTML and protocol-relative URLs
are rejected. External resources can still make network requests when rendered;
this policy does not make arbitrary external images private or available offline.

Mathematical text is entity-decoded and escaped **before** HTML parsing, with no
unsafe restoration after sanitization. KaTeX is always given `trust:false`,
`maxExpand:1000` and `maxSize:30`. Each question has a fresh null-prototype macro
dictionary. Global inline macros can be reused during one legacy question's
autorender pass without affecting another question. Separate V2 math blocks use
independent render options.
KaTeX's own generated accessible MathML is retained; it is not user HTML.
Raw fields over 131072 characters, excessive markup and overly deep trees fail
closed. Unsupported browser formatting gets a visible review notice; the local
upload validator rejects unsafe source instead of rewriting stored questions.

The raw question bank, canonical scoring identity, answer values and save keys
are unchanged. Runtime sanitization also protects older local question sources.
The matching Edge validator is prepared locally; the hosted endpoint and older
public clients have not received this patch. This is defense against executable
content, not a claim that the entire application is impossible to compromise.

## Pinned dependencies and provenance

- KaTeX **0.19.1**, DOMPurify **3.4.17**, parse5 **8.0.1**.
- Test/vendoring tools are exact-pinned in `tests/package-lock.json`.
- `tools/vendor_formatting.cjs` copies official distributions and snapshots the
  parser/entity decoder as classic bundles; no application build step is added.
- `tools/build_math_catalogue.cjs` validates examples from the version-tagged
  official KaTeX supported-functions reference. No runtime network fetch is used.
- `vendor/formatting-provenance.json` records package integrity and asset SHA384
  hashes. Licenses accompany the vendored assets.

The KaTeX update includes the fix for
[GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7).
The current trust settings do not depend on inherited object properties.

## Verification and manual acceptance

```powershell
npm ci --prefix tests --ignore-scripts
node --test tests/safe-formatting.test.cjs
python -B tools/validate_content_safe.py --formatting-profile
python -B tools/check_sync.py --base HEAD --all --reviewed --inventory --output .local-reports/v149-safe-formatting-sync.json
node tests/formatting-harness.cjs
```

Review changed documentation/manifests before using `--reviewed`. The formatting
profile processes real banks programmatically and emits fixed-vocabulary metadata
only: 840 questions / 5718 fields, zero blocked fields at this checkpoint. It is
not an academic review or a claim that every real question was visually checked.

Open `http://127.0.0.1:4253/`. Choose Content Studio → synthetic common semester →
Synthetic math → synthetic unit one, then **Load synthetic JSON into the open
editor**. Open the toolbar, choose Matrix, insert, and validate. Expect a real
matrix preview, valid JSON, unchanged question ID/answer and normal validation.
Try an incomplete `\frac{` and expect insertion to disable. Repeat in the chunk
editor under Validate & Merge. This fixture uses synthetic data and mocked
services; it cannot prove signed-in or real workspace persistence.

Open **synthetic formatting/security demo** and its practice/review/exam/browse/
directory and V2 links. Expect formatting/table/equations to remain, executable links
to be absent and the attack sentinel to stay zero. Click **Save synthetic demo
offline**, wait for ready confirmation, stop this fixture server and reopen the
cached demo. Expect the same rendered equations and formatting. This exercises
local asset caching only, not a new hosted or physical-phone acceptance claim.

For the ordinary local app, open Admin → Content Studio and use a disposable
draft in the same way. Insert a formula, wait for the existing autosave status,
reload/Restore and validate. Do not upload/publish during this check. Existing
workspace persistence suites cover the input handler; a live account round-trip
is outside the synthetic browser fixture's scope.
