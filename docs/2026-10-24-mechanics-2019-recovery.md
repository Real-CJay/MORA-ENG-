# Mechanics 2019 source recovery — 2026-10-24

The owner supplied the 2019 Statics & Dynamics scan to repair the missing
Mechanics diagrams. This is a partial content repair within the existing V2
migration work. No application code, answer key, question ID, progress key,
curriculum record or hosted content is changed.

## Recovered material

Twelve PNG crops under `IMAGES/Mechanics/Past Papers/2019 Batch 18/` restore
figures for 17 of the 18 affected existing questions. Shared figures are stored
once under the filenames already referenced by the bank. Crops are rendered
directly from the supplied PDF at 150 dpi; no engineering diagram is generated,
redrawn or reconstructed. PNG integrity, dimensions and file-size limits are
checked, and each final crop was visually inspected.

The source SHA-256, PDF page numbers, crop rectangles, output hashes and printed
number mapping are recorded in
[`2026-10-24-mechanics-2019-recovery.json`](2026-10-24-mechanics-2019-recovery.json).
The supplied scan has 12 PDF pages; printed page numbers differ. Q1–20 are the
existing Statics bank (`mechanics_pp_041`–`mechanics_pp_060`). Dynamics Q21–23
are outside that bank and were not imported; a complete existing bank is not
being claimed as the complete printed exam.

The new ignored draft snapshot `.local-reports/v2-paper-candidates-2026-10-24/`
keeps 379 questions in 13 packs with 382 topic memberships. The 20 source-matched
Mechanics questions now have verified `source.qno`. The printed shared
introduction, hint and tension-positive convention for Q17–19 are restored in
those draft bodies. Original banks, answer indices and option ordering remain
unchanged. Other papers' printed numbers and presentation still need review.

The local bundled-ID inventory is refreshed because actual image bytes now exist
for those 17 questions. This does not approve a legacy/V2 identity bridge, publish
anything or rewrite saved history. Application assets remain v125 / shell v133;
the newly supplied files use the existing image paths.

## Remaining source defects

**Owner review flag — held on 2026-10-24.** The owner asked to keep this whole
paper flagged and continue release-readiness work. This paper remains a local
draft awaiting owner review; it is not cleared for upload/publication or marked
as a completed migration. Q12 recovery and Q16's marked choice remain open.
Independent Stage 14 verification may proceed with synthetic content.

**Q12 remains unresolved.** Its figure is cut off in the actual embedded photo
on PDF page 4 (printed page 6). The lower beam geometry and dimensions are not
present in the PDF or the next page. No placeholder or guessed diagram is added.
The old bare Q12 image reference is also left pending until its complete source
can be recovered. The draft validation still reports one `IMAGE_UNRESOLVED`.

Source handwriting is retained, including marks on Q2–3/Q5 and beside Q16 choice
(c). Q16 includes all four diagram choices and its full loading diagram; the
handwritten mark is not treated as an official answer. Owner review or a clean
source is required before publication. Existing answer keys are not inferred
from the underlining in this scanned paper.

## Manual review and next input

Open `.local-reports/mechanics-2019-recovery-2026-10-24/review.html`. Inspect all
12 figures, especially every dimension, support/load label and the four Q16
diagrams. The final panel shows the original Q12 page and its truncated edge.
Compare the page numbers and crop records with the supplied PDF. This is a local
review artifact, not a published quiz or an acceptance of academic correctness.

To finish this repair, supply a full photo/scan of Figure Q12. A clean Q16 source
would also remove the marked-choice review concern. Real content publication,
legacy identity/history cutover and hosted/device acceptance remain open. The
partial recovery is not a completed V2 migration or Stage 14 signoff.
