# Home carousel and mascot chat · local v177

Latest owner correction (2026-11-17): Home uses the spacious card treatment from
`owner-home-spacious-cards`: 40px desktop feature insets, 32px at split widths and
24px on phones. Desktop page-top spacing is 40px, the greeting/carousel reserve
64px, the gap before cards 32px, and page-bottom spacing 48px. Feature titles use
30/36px bundled Mora Inter at weight 900; streaks and statistics keep their strong
numeral hierarchy. Weekday markers, a neutral three-line divider, quiet borders
and larger group/action gaps follow the new input. Small captions keep readable
neutral contrast. The Mora wordmark, icons, data and handlers remain authoritative.

**My semesters is removed from Home and its loading placeholder.** Enrollment
management remains in My Modules. Home's existing enrolled carousel, Continue
Practice, Browse modules, guest/unenrolled outcomes and Retry behavior remain.

The preview retains 88px rows in a 176px window (96/192px below 720px), mandatory
paired snapping, edge fades and final-pair clamping. Its native scrollbar, arrows
and gutter are hidden; wheel, keyboard and touch scrolling stay active. Browsing
never changes the selected practice destination. Long labels can grow both rows.

Review: `.local-reports/home-v177/review.html`. Run
`node tests/home-v176.browser.cjs` for the current paired-window/card checks. The
historical driver filename is retained so existing verification entry points keep
working; current reports default to `home-v177`. The broader Home/chat/platform
regression is separate. The regular 1536×800 and 1920-wide views still fit; long
text, manual statistics and errors may extend the page normally.

App: http://127.0.0.1:4173/ . Synthetic fixture:
http://127.0.0.1:4276/home-chat-test . Both are local only.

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
