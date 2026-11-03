# Safe rich formatting and equation authoring

Owner-approved local security follow-up, 2026-11-01: preserve rich formatting,
provide a formula/symbol toolbar, and prevent executable question markup.
Local package: v151 / shell v159 (original formatting/toolbar checkpoint v149).
Nothing in this work deploys, pushes, changes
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

### Renderer failure containment — v150, 2026-11-02

A synthetic expression with 2000 nested groups caused a real KaTeX RangeError
despite `maxExpand:1000`, aborting the following question's rendering. The shared
autorender now catches unexpected failures per question scope, retains the safe
source/formatting/actions and appends one generic notice. Later question scopes
still render. Retrying cannot duplicate notices; replacing the source and
rerendering clears the inline notice. V2 math blocks similarly keep a source
fallback and notice, without immediately retrying a loaded failing renderer.
Later autorender passes preserve the V2 block notice until that block is replaced.
V2 text/table blocks own separate autorender scopes so parent passes cannot
duplicate their notices. Already rendered/error output and typed math wrappers
are skipped during autorender, keeping a typed failure's raw source literal.

At v150 this contained exceptions; it did not provide a hard CPU deadline for expensive
valid expressions. KaTeX's [security options](https://katex.org/docs/security.html)
cover expansion loops, visual size and trusted extensions, not complete worker
isolation. No formula-length/nesting policy, scoring behavior or stored
question data was introduced in that checkpoint. The approved v151 limits follow.

### Background math — v151, approved and implemented locally 2026-11-03

All existing shared math surfaces use `js/math_worker_client.js` and the static
classic `js/math_worker.js`. The worker imports pinned KaTeX and the shared
`js/math_protocol.js`; it receives only expressions, display flags, a strict-preview
flag and a job number. Auth tokens, questions, answers and progress are not sent.
Rich HTML still passes through the existing sanitizer on the page. There is no
synchronous compilation fallback if Worker/CSP/assets are unavailable.

- Two worker slots, at most 64 waiting jobs. Queue wait is limited to 30 seconds;
  startup to five seconds; computation to two seconds after the worker is ready.
  A timed-out worker is terminated and later work gets a new worker. There is no
  automatic retry loop. Large review scans feed scopes gradually into the pool.
- Maximum 8192 UTF-16 source characters per expression, 64 expressions and 131072
  source characters per scope/job, and 256 KiB aggregate UTF-8 output per job.
  Over-budget jobs retain original safe source and one generic notice. Question
  data is not truncated, rewritten or rejected from storage by these display limits.
- Same-scope macros share a fresh null-prototype dictionary; other questions/jobs
  and separate V2 typed blocks cannot inherit it. Trust/expansion/visual-size
  settings are fixed in the worker, never accepted from question metadata.
- Requests capture account/navigation ownership and exact current source nodes.
  Disconnected, edited or superseded targets cannot receive old results or
  warnings. V2 detached-tree construction starts jobs on the next microtask, after
  synchronous attachment. Only math text containers change; controls/listeners
  remain. Pending/invalid/expired toolbar previews cannot insert an old expression.
- Protocol, client, worker and KaTeX are required version-matched shell assets.
  Existing response CSP covers the document and worker; no policy was weakened.

The content-safe profile processed the 840 bundled questions / 5718 rich fields:
3063 delimited expressions, maximum 261 source characters, conservative maximum
45 expressions and 100030 output bytes per question. Zero input/output-limit
scopes and zero renderer failures were found. This covers bundled fields only;
held exports/figures were not inspected. It is not an academic or visual review.
The worker also renders all 901 public catalogue examples successfully.

Workers allow stalled compilation to be stopped without blocking the UI. They
are not a hard process-memory sandbox, and browser timer throttling means the
clock is not a real-time guarantee. Output bounds apply after compilation; they
do not prevent every temporary allocation. DOM insertion/layout, HTML parsing
and formula scanning still run on the page with their separate display bounds.
Physical-phone deadline calibration and hosted acceptance remain unclaimed.
The content-validation suite runs its files sequentially: its parallel PGlite/Node
processes exhausted host memory during verification; all 57 assertions passed
when run sequentially. No application limit was raised to accommodate the runner.
Standalone authored short-note pages are outside this quiz/preview/toolbar batch.

Local native-browser acceptance passed online and after caching/stopping the
fixture server/cold reopening: actual two-second termination, advancing UI
heartbeat and working action button, following/recovered math, stale-result
rejection, paused-Finish with retained answer and one synthetic persistence
receipt, rich practice/review/exam/browse/directory/V2 formatting, Setup/chunk
preview behavior, and an offline Studio matrix preview. The fixture uses real
renderers/worker/attempt code and mocked persistence; no live account round-trip,
real score write, publication or phone-authoring test is claimed.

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
node --test tests/safe-formatting.test.cjs tests/math-worker.test.cjs
python -B tools/validate_content_safe.py --formatting-profile
python -B tools/check_sync.py --base HEAD --all --reviewed --inventory --output .local-reports/v151-math-worker-sync.json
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

For failure recovery, open `http://127.0.0.1:4253/formatting-recovery` while the
fixture server runs. Expect two warnings and two rendered equations, retaining
rich labels and the raw failed source. Click **Try answer action**, then
**Rerender**: the action count becomes one and warnings stay at two. Click
**Replace failed formulas**: expect zero warnings and four equations. At v151 the 6000 nested groups exceed the approved source limit, so both
legacy and V2 source fallbacks are deterministic rather than dependent on browser
stack depth. This uses synthetic content and no saves.

Open `http://127.0.0.1:4253/math-worker-check` and click **Run integrated acceptance**,
then **Try UI action** during the stall. Expect TIMEOUT, an advancing heartbeat,
recovery OK and true results for stale ownership, paused-Finish and one synthetic
session. The deliberately stalled worker exists only behind a fixture query;
production worker code has no stall switch. Cache using **Save synthetic demo
offline**, wait for ready, stop the fixture server, reload and repeat. Open the
cached Studio fixture and Matrix preview as well. Do not upload/publish anything.
