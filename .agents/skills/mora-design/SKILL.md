---
name: mora-design
description: >-
  Production visual contract and check_design.py evidence verification for Mora
  Quiz. Use when committing production UI changes against DESIGN.md and
  docs/design/contract.json; does not restrict isolated Exploration/Prototype
  sandboxes.
---

# Mora Production Design Check

Applies in full in **Production Mode** (isolated **Exploration / Prototype
Mode** sandboxes inherit `DESIGN.md` brand, semantic, and contrast anchors
while exploring flexible surface/typography/motion variants — see
[mora-workflow](../mora-workflow/SKILL.md)).

## Checklist

1. Read [DESIGN.md](../../../DESIGN.md), [QUALITY.md](../../../docs/design/QUALITY.md),
   and relevant reference IDs in [references.json](../../../docs/design/references.json).
2. Keep owner-approved frames, candidates, and current implementation distinct
   — never treat passing tests or existing code as visual approval.
3. Verify production changes against `DESIGN.md` tokens, contrast minimums,
   bundled `Mora Inter`, and `tests/ui-rules.test.cjs` invariants across both
   React (`tests/question-react-preview/src/*`) and classic shell surfaces.
4. Inspect native renders with synthetic data at **both** desktop
   (`1440×900`, `1024×768`) **and** mobile (`390×844`, `360×800`) plus
   `mobile-native` checks (reporting real-hardware items honestly).
5. Run `python -B tools/check_design.py`, `node --test tests/ui-rules.test.cjs`,
   and `python -B tools/check_sync.py`. Never edit references to excuse a
   mismatch; separate implemented, verified, reviewed, and owner-accepted in
   handoffs.
