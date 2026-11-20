# Home carousel and mascot chat · local v178

Latest owner correction (2026-11-18): the large centered heading is the module
name, with enrolled semester labels and the selected topic number beneath. For
example: Materials Science / Semester 1 - Topic 7. Topic and Mixed practice
selection never replace the module heading. Mixed practice has no topic number.
Semester labels come from the existing confirmed curriculum placements in
curriculum order; shared modules remain deduplicated. Missing context is marked
unavailable, not guessed. Positive numeric unit keys take precedence over the
full topic-order fallback; the five-item preview index is never a topic number.

The five-logo carousel straddles the module card's top border; both white cards
share their top edge on two-column layouts. Visual tile sizes are 112/64/40px on
desktop, 88/56/40px on phones. All centers stay on one line through selection,
hover and interrupted movement. Tiles scale around their centers without a
vertical hover lift. Split-width offsets keep all five visible and touch targets
remain at least 44px. The large right-hand Home logo and its column are removed.

The header, 448px progress/topic column and action group are centered. Module-card
insets are 80px at the top on desktop, 68px on phones, with 40/32/24px responsive
side padding. The enlarged logo has its own clearance on stacked layouts. Keep
bundled Mora Inter, the white canvas, real progress, existing actions and models.
My semesters remains absent from Home. Enrollment errors and Retry remain in the
module panel; the onboarding anchor still has a valid target.

The topic preview retains mandatory adjacent snapping, two visible rows, edge
fades and a hidden scrollbar. Scrolling alone never changes the selected practice
destination. Reduced motion, account/route guards and data-readiness gates remain.
No API, schema, progress storage, scoring or backend changes are included.

Review: `.local-reports/home-v178/review.html`. The current native driver remains
`node tests/home-v176.browser.cjs`; its historical filename preserves existing
entry points. Reports default to `home-v178`. The broader Home/chat/platform
regression is separate. Local app: http://127.0.0.1:4173/ . Synthetic preview:
http://127.0.0.1:4276/home-chat-test . No deployment or push.

The v175 behavior remains: Home waits for selected-module data/history before
revealing the page. Module aliases resolve the artwork palette; CS is purple and
Materials uses brighter emerald progress/border shades. Mouse/pen hover works on
hybrid devices. Module Back reuses white My Modules cards and loading states,
preserving its route and selected semester. The v176 paired preview supersedes
v175's single-row interpretation; existing reference IDs and statuses are retained.

The 2026-11-15 correction supersedes the v173 appearance described below where noted:
Home now uses at most five recent enrolled modules with outline icons, UP NEXT,
module-wide PROGRESS, four nearby Topic Mastery topics and Mixed practice, and
Continue Practice / Browse modules. The activity card uses DAY STREAK / KEEP IT UP!,
the supplied yellow bulb with QUESTIONS and red target with ACCURACY. Module cards
contain no accuracy figure. No activity-origin storage or paper suggestions were added.

Existing verified delivery/history readers load the selected module first and
prefetch the other roster modules sequentially, within a 20-second per-module read
deadline. Selected-module sources and history must settle before Home is revealed.
Numeric coverage requires complete
identities and history; offline saved sources may show topics without claiming a
complete inventory. The old persistent loading marker is removed. New snapshot or
curriculum revisions invalidate in-memory details; account/navigation guards discard
obsolete reads. This adapter changes no queries, save formats, schema or scoring.

The larger chat mascot moves continuously to a reserved perch as the panel opens.
Module paths have an independent companion that sinks behind the old platform rim
and springs from the newly selected one. Hover/focus/selection raise platforms and
selection persists after pointer exit. Direct mascot taps, balance/fall, sleep/wake,
and genuine completion/error reactions reuse the supplied controller and lazy clips.
Reduced motion and hidden/offscreen pausing remain supported. Production contains
no animation-test UI; the existing lab retains its inspection controls.

All transitions must flow smoothly both ways, including interrupted motion. Native
review artifacts for this correction are under `.local-reports/home-v174/`.

For the current synthetic review, open http://127.0.0.1:4276/home-chat-test .
The normal app remains http://127.0.0.1:4173/ . On Home, select one of the five
outline module icons, select a nearby topic, then Continue Practice. Mixed practice
uses the existing multi-unit setup; Browse modules opens the existing catalog.
Inside a module, hover a platform without moving its mascot, then select another
and check its persistent raised state and the mascot's sink/spring transfer.
The larger assistant moves above the study action card so that it remains usable
on phones. Open/close the assistant and check its reserved perch above the composer.
The current static server still has no real AI endpoint; synthetic replies verify
presentation only. Native review captures and checks remain candidates for owner review.

## Historical v173 implementation notes

Owner direction: 2026-11-15. Prior connected mascot lab checkpoint: `96febd1`.
This is a local UI integration candidate; it is not a public release.

## Review

Open http://127.0.0.1:4173/ and sign in using your existing account. Home shows
confirmed enrolled modules. Select their artwork above the feature card, or use
Left/Right/Home/End while a carousel button is focused. Open module follows the
existing curriculum selection and study path. Browse remains in My Modules.
Home's own Browse/Explore action has been replaced. Guests get Sign in; a student
without modules gets Choose your modules. Same-account updates retain selection;
a different account resets it. The most recent enrolled practice module is preferred
on initial load. Shared module placements are represented once with their context.

Coverage is unique attempted question identities / unique available identities,
using existing account performance reads and loaded bundled inventory. Repeats do
not increase it. Missing IDs, truncated performance reads, pending sync, unloaded
inventory, authored delivery metadata or published summaries without identities keep coverage unavailable.
The bank count may still be shown when known. Accuracy remains automatic scoring;
manual activity is separate. No API, schema, save keys or scoring changes were made.
The new `homePerformance` snapshot projection is memory-only and uses existing reads.

The mascot replaces the JA launcher throughout the app. It opens the same chat,
with existing providers, context, formatting, copy, resize, snap, minimize/maximize
and close. Real send/retry events drive Thinking, the bulb ending, or Wrong Answer.
Response text never waits for animation. Close/reopen and replaced presentation
requests invalidate stale animation work. The standalone lab keeps its other controls.

The static local server has no `/api/januda` endpoint. Actual AI responses require
the existing API environment; no backend repair or deployment is part of this batch.
A response failure on this static server must remain visible rather than be hidden.

## Runtime and provenance

Static classic scripts; bundled Inter and `lottie-web` 5.13.0 (MIT).
`assets/mascot/v1/provenance.json` records unchanged source payloads and reusable
controller/derivation hashes. Original owner archives remain in the lab. The app
uses shared idle, both tap variants, default 120-frame Thinking, and Wrong Answer.
Runtime loop closures and matching exits are derived in memory. Fall, sleep and
large celebrations are lab-only. Idle, static SVG and runtime scripts belong to
the required offline shell; reactions load on demand and the service worker caches
successful requests. Failed animation loads retain a static SVG; a later activation
can recover. AI responses still need network access. Hidden/offscreen playback
pauses, and reduced motion shows representative stills.

## Synthetic acceptance

Run `node tests/serve.cjs --home-chat` on port 4274 for the opt-in fixture:
http://127.0.0.1:4274/home-chat-test . Its controls use production presentation and
chat handlers with synthetic data and memory-only reply promises. It performs
no hosted calls or real-account writes. `tests/home-chat.browser.cjs` drives native
Brave at 1920x1200, 1440x900, 1024x768, 768x800, 390x844 and 360x800. Its hidden-state
check uses an explicit visibility fixture; offscreen pause uses native observation.
Legacy Google font imports are blocked during acceptance; the new surfaces use
bundled Mora Inter. Offline acceptance covers loaded animation playback.

Review screenshots, browser results, coverage semantics, design evidence and the
compatibility report under `.local-reports/home-carousel-chat/`. Visual approval
belongs to the owner. No hosted configuration, deployment or push is included.
