# Published V2 menu parity — 2026-10-12

This record covers the deployed hierarchy/colour repair, not complete practice
setup parity. The later user-approved full-parity batch is local v115 / shell
v123; see [published practice parity](2026-10-12-published-practice-parity.md).
Production remains the v114 / shell v122 build described below.

Approved sequence: verify/commit touch cropping, then implement the published
module menu as one batch. Touch cropping was committed as `a0c5a10`; physical
touch-device crop acceptance remains manual, distinct from its pointer tests.

## What changed (frontend; now deployed)

- A database-only module now offers **Unit-wise Papers** and **Full Past Papers**,
  not a flat list of uploaded entries.
- Unit-wise → **Past Paper Questions** or **Target Questions**; Target → **Normal**
  or **Hard**. Empty categories/units are marked Coming soon and disabled.
- Full-paper cards use published curriculum paper labels/years. Unit cards use
  the placement's published unit labels/order. Shared placements remain isolated.
- Past-paper unit views derive automatically from the original papers' numeric
  question units, alongside any separately published unit bank. No copied bank,
  duplicate upload, new question ID, or database record is created.
- Only explicit targetNormal/targetHard sources appear as target questions.
  Past papers are never relabeled as targets or assigned inferred difficulty.
- Unit selection supports one or multiple units. It filters original immutable
  sources before combining and deduplicating them; scored-content conflicts still
  fail. IDs, owning versions, session source versions, and history contracts stay
  unchanged. Full papers preserve source order and existing exam behavior.
- Sources remain available inside a collapsed offline-download section. Existing
  complete-source cache verifies images before a copy is marked ready. Cold
  offline menus derive units/counts from the verified saved packs, not the network.
- Catalog metadata verifies pack hashes and records only IDs, numeric unit
  membership, and counts. At most three metadata reads run concurrently; images
  are not downloaded just to show the menu. Pack resources are released afterward.
- The existing 20-source-per-attempt bound remains. A selection exceeding it now
  explains the limit instead of silently doing nothing. Catalogs over 100 entries
  fail safely; paging larger catalogs is outside this repair.
- Counts/labels/actions fit mobile cards. Existing bundled module routes and
  scoring are preserved; their separate hosted-entry section remains available.
- Follow-up menu styling uses the existing module colour automatically for
  unit-wise cards, blue for full papers, cyan for normal targets and red for hard
  targets. Icon badges, tinted borders/counts, keyboard focus and selected-unit
  styling apply to future modules and entries too. Colour metadata accepts only
  six-digit hex values; invalid/missing values use the established cyan fallback.
  This changes presentation only, not content, routes, grading or saves.
- Frontend assets v114 / app shell v122 include the new classic-script helper.
  Implementation made no Supabase/Edge change, real content inspection or push.
  The separately approved frontend rollout now serves these assets at
  `https://mora-eng.vercel.app`; see [rollout record](2026-10-12-frontend-rollout.md).

## Verification and boundaries

Synthetic Node tests exercise all four buckets, paper-only automatic unit views,
source-pinned unit saves/history resolution, multi-unit deduplication, target
separation, malicious labels, empty units, failed integrity, cold offline menus,
and account changes during metadata loading. Existing student, delivery, runtime,
and offline regressions remain required by the compatibility checker.

Desktop and 390px touch-enabled mobile Edge browser checks run the production menu
and catalog/attempt functions in an explicit local-only harness. They traverse
full-paper exam (feedback remains locked), derived-unit practice, normal/hard
navigation, completion with in-memory receipts, and back navigation. No real
backend is contacted; external font imports are blocked. This does not certify
hosted account persistence or physical-device cropping.

Run locally:

```powershell
node --test tests/published-menu.test.cjs tests/remote-catalog.test.cjs tests/v2-student-integration.test.cjs
$env:MORA_TEST_PORT = '4198'
node tests/serve.cjs --published-menu
# In another terminal, with Playwright available:
node tests/published-menu.browser.cjs
```

If Playwright is bundled outside normal Node resolution, pass its package path
as the browser script's first argument. Screenshots go to ignored local reports.
The harness at `/published-menu-test` is available only with its explicit flag;
production index never loads synthetic data.

## Manual acceptance (one batch)

1. Reload `https://mora-eng.vercel.app` (apply the update banner if present), then
   Semester 1 → Common Modules → Computer Science.
   Confirm Unit-wise Papers and Full Past Papers instead of a basic list.
2. Full Past Papers → 2024: confirm all questions in original paper order.
3. Back → Unit-wise Papers → Past Paper Questions: confirm meaningful unit names,
   accurate counts, one-unit practice, and selecting several units together.
   No additional Studio upload should be needed for that same published paper.
4. Unit-wise → Target: show Coming soon if no target banks are published. With
   explicit banks, Normal/Hard display only their respective units/questions.
5. Expand Source papers and offline downloads, save each required source, then
   reload offline. Confirm full papers and derived unit practice remain available.
6. Return to an existing bundled module and confirm its original menus still work.
7. On all new menu levels, confirm icon badges and coloured borders/counts:
   module colour for unit-wise, blue for full papers, cyan/red for normal/hard.
   Select a unit: its card highlights. Empty categories remain disabled. Reload
   the app (apply the update banner if present) to load v114. Desktop/mobile
   synthetic browser checks verify these accents without real backend requests.

Both localhost and the approved production alias serve the repaired frontend.
No paper needs re-uploading or re-publication for the menu repair. Read-only
production guest menu checks passed on desktop and touch-enabled mobile; the
synthetic completion tests remain separate from hosted account persistence.

Deviations: none. This is the approved menu repair, not a new numbered stage.
Escalations: frontend rollout is complete. Physical touch-crop and full Stage
12.4 authenticated/offline/rollback acceptance remain separate from these tests.
