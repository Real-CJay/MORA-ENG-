# Metadata escaping repair

Local v148 / shell v156. This extends the approved local security work without
changing scoring, save keys, question identity, curriculum data or hosted state.

## Confirmed defects and repairs

The previous legacy templates inserted image descriptions directly into quoted
HTML attributes. A description containing quotes could create an event handler.
Paper/year labels could also create HTML in cards and confirmation dialogs or
break their executable button arguments. The synthetic original-checkpoint
browser fixture reproduces this: its attack sentinel increments on page load.

Metadata validation is not HTML escaping. The actual upload validator accepts
quoted image descriptions and literal unit/paper labels, which are legitimate
text values. A regression runs the real validator with synthetic pack/image
bytes to establish this boundary. It supplies fixture image dimensions, not a
claim of image-decoder acceptance.

The repaired code:

- Escapes image URL/description attributes in legacy practice, results review,
  exam and View All. Directory image actions carry their URL as escaped data.
- Moves paper IDs, offline IDs, reset labels, directory record IDs and flag/exam
  question IDs into escaped data attributes. Static handlers read those values;
  user-controlled strings no longer become executable button code there.
- Escapes unit chips, module labels/descriptions/icons, paper headings, year
  badges, unit-result names, subject back labels and browse/reset titles as text.
- Keeps the review image's formatted question hint in an escaped data attribute,
  then passes its original value to the existing viewer. The former JSON string
  inside a double-quoted onclick attribute also broke ordinary quoted captions.

Question bodies/options retain their existing formatter and approved safe HTML,
including superscripts and LaTeX. No renderer surface is expanded, and the V2
answer/check controls are unchanged. Offline DOM IDs and progress keys retain
their prior values; this changes HTML serialization, not storage identity.

This is a repair of these metadata boundaries, not a claim that arbitrary legacy
HTML is safe. Legacy text validation, the existing formatting contract and earlier
CSP/SRI work remain distinct. Inline controls still exist, so the current CSP is
not a strict inline-script-free policy. Earlier prepared backend hardening and
MFA enforcement are still not activated on the hosted app.

## Local checks

```powershell
node --test tests/metadata-security.test.cjs tests/security.test.cjs tests/runtime.test.cjs
node tests/metadata-security-harness.cjs
```

Open http://127.0.0.1:4251. The harness uses actual classic render functions with
synthetic catalog questions and mocked actions; it never loads real banks or
contacts hosted Auth, progress or content services.

1. Open Original attack reproduction. The frozen e313612 render must increment
   the attack sentinel. It is deliberately vulnerable, local-only test output.
2. Open practice, review, exam, browse, papers and directory. Each repaired view
   must keep the sentinel at zero. Metadata looking like an img tag stays literal;
   the synthetic diagram, superscript and existing question formatting remain.
3. On practice, click the two Save offline buttons. Inspect the action output:
   the unit argument stays numeric and the paper ID retains all its original
   quotes, backslash, ampersand and HTML-looking text. No real cache is modified.
4. Open the synthetic reset dialog, then Reset & Start Fresh. Its label stays
   literal and the mocked reset receives the original ID/label. Keep Progress
   closes the dialog without that action.
5. On review, click the diagram. The viewer action receives the original quoted
   description and rich question hint. On papers, start/reset/browse buttons
   retain the original paper value. On directory, expand/image/Ask controls
   retain their original record/URL values. None invokes the real AI.

Stop the fixture with Ctrl+C. These isolated checks supplement the compatibility
suite; they do not certify hosted headers, actual content quality or live MFA.
