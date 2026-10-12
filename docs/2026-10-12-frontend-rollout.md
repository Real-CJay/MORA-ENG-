# Approved frontend rollout — 2026-10-12

## Scope and result

The user approved staging frontend commit `99b65ed`, checking it, then promoting
the same build on the existing Vercel project. The live alias now serves assets
v114 / service-worker shell v122, including the touch crop repair and automatic
published-menu hierarchy/colours. This was frontend deployment only: no database
write, Edge deployment, real paper publication/deletion, paid activation, new
project or Git push. Existing untracked scratch scripts were excluded and left
untouched. No real question text or figures were inspected.

- Project: `mora-eng`, `prj_OZGTl2s4mt9K3CODLPS16GoBGbfU`.
- Team: `januparansindu-6726s-projects`.
- Source: `99b65ed4a84e7a96fa2c2f64298d0469ccbc26f7` on `main`.
- Candidate and promoted deployment: `dpl_Cwc3t8sh1fLmnGhY1EyVsbtX2M2M`.
- Immutable deployment:
  `https://mora-pg0cz61lj-januparansindu-6726s-projects.vercel.app`.
- Live public alias: `https://mora-eng.vercel.app`.
- Previous production: `dpl_9nLq86yXFZVsJhnfXizi1iEnH8eF`,
  `https://mora-k9ifb2ot0-januparansindu-6726s-projects.vercel.app`.
  It served assets v110 / shell v118, confirmed before promotion. Keep this
  deployment as the rollback target; rollback was not executed or tested here.

## Deployment procedure

Vercel deployment guidance was used to stage a production build without moving
the primary public alias, verify it, then promote that exact deployment without
rebuilding. The source came from an isolated Git archive of the approved commit,
not the working tree or untracked exports. CLI dry-run exclusions and the linked
team/project were checked before uploading. No protection rules were disabled.

The CLI assigned the generated team/project alias to the candidate even with
`--skip-domain`; the primary `mora-eng.vercel.app` alias stayed on v110 until the
explicit promotion. This platform behaviour is recorded rather than claiming
that every alias stayed unchanged. Authenticated CLI access checked the protected
candidate. Its new origin was not added to Supabase secrets; backend origin checks
used the already configured primary production origin.

## Evidence

- All 26 compatibility suites passed via
  `python -B tools/check_sync.py --reviewed --inventory --output .local-reports/sync-status.json`.
  Scratch exclusions were reviewed; no unmapped or failed contract was accepted.
- Synthetic Edge desktop and 390px touch-enabled mobile browser checks passed:
  full-paper exam feedback lock, derived-unit practice, target-hard navigation,
  source-pinned in-memory receipts, colour accents and viewport fit. These tests
  use the isolated harness, not production accounts.
- Both the READY candidate and the promoted public alias passed read-only static
  acceptance: 35 referenced assets SHA-256 matched the archived commit; shell
  v122 matched; `/admin`, `/quiz/math` and the shared CS semester route returned
  the v114 app; nonexistent assets and excluded tests/docs/Supabase helpers were
  404, not a synthetic successful SPA response.
- Existing upload and delivery preflights accepted the exact production origin.
  Guest listing reported one published past paper and no separate past-unit or
  target banks. Unknown origins remained denied. Unauthenticated publication
  remained 401. These checks neither published nor changed any content.
- Fresh production guest browser checks passed on desktop and touch-enabled
  mobile: full-paper and unit-wise cards, expected blue/module accents, published
  paper card, derived unit list, selected-unit highlight/action and viewport fit.
  There were no page errors. No real question or attempt was opened; no progress
  was saved. The browser check waits for the real scheduled render after clicks,
  unlike the simpler synchronous synthetic harness.
- Vercel returned no error/fatal runtime-log groups for this deployment in the
  checked 30-minute window. This is not evidence about browser or Supabase logs.

## One consolidated manual acceptance round

On `https://mora-eng.vercel.app`, reload and apply the app update if offered.

1. Semester 1 → Common Modules → Computer Science: confirm coloured Unit-wise
   Papers and Full Past Papers cards. Full Past Papers → 2024 opens the published
   paper in source order. Return through Back without losing placement context.
2. Unit-wise Papers → Past Paper Questions: select one unit, then several units;
   confirm accurate counts and the intended questions, with no duplicate IDs.
   Target Questions stays Coming soon until an explicit target bank is published.
3. Expand Source papers and offline downloads, save the required sources while
   online, then reload offline. Confirm full-paper and selected-unit practice.
   Reconnect and verify account-scoped history once; do not clear app storage or
   pending receipts merely to force a refresh.
4. Confirm an existing bundled module still has its original menu/quiz/history.
5. Admin → Content Studio → Guided Cropping: on a physical touch device, draw a
   crop, cancel an interrupted drag, zoom and crop again. Verify boundaries and
   image quality. Merely navigating or testing a crop does not require uploading,
   publishing or deleting any real draft.

## Remaining work and limits

Hosted authenticated two-account history/receipt checks, cold offline attempts,
failed-update retention and actual rollback are not newly certified by this
frontend rollout. Physical touch-device cropping also needs user acceptance.
These gaps remain visible; public V2 is not being described as globally complete.

The next recommended workflow improvement is Studio autosave/project recovery,
then a unified release-readiness checklist. Define its scoped persistence and
account-isolation requirements before implementation; do not silently add a new
storage contract, rewrite Studio, or alter question/progress IDs. Light mode stays
a separate visual pass. No new numbered stage was invented by this rollout.

Deviations: the generated Vercel team/project alias moved during staging; the
primary live alias moved only after candidate acceptance and explicit promotion.

Escalations: no rollout blocker. Remaining manual/hosted acceptance is listed
above and is not a reason to weaken authentication, integrity or publication gates.
