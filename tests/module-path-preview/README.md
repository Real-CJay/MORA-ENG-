# Learning Path preview

Run from the repository root in PowerShell.

```powershell
$env:MORA_TEST_PORT = '4272'
node tests/serve.cjs --module-path-preview
```

Open [the local preview](http://127.0.0.1:4272/module-path-preview). Use **Module**
to compare the six themes. Select a platform to move the mascot. Open
**Mascot expressions** to try individual poses. Start or Review opens a
one-question study session with a result and a guarded exit. The floating mascot
opens a sample assistant with an optional reply-error simulation. **View state**
simulates loading, confirmed empty, saved offline and unavailable views. Retry
restores the ready view.

Open the [connected mascot lab](http://127.0.0.1:4272/module-path-preview/mascot-lab)
for the owner's original artwork and twelve supplied clips. For this review the
updated server runs on port 4272 because the previous 4271 server is still using
its earlier route list. Start a fresh server with `MORA_TEST_PORT=4272` and the same
`--module-path-preview` flag.

Use **One Tap · Shuffle**, or click/tap the character. One or two activations use
one greeting variant. Three to five rapid activations request Almost Fall; six
or more request Fall. A burst allows at most 700 ms between activations. Reactions
wait for the current safe boundary and recover automatically. Further taps during
Fall do not restart it.

Use **Start Thinking**, then **Answer Ready** during a thought cycle. The status
acknowledges receipt immediately; the mascot finishes its one-second cycle and
continues through the authored lead-in, bulb and return. The 120-frame version is
the default; the 150-frame version is selectable. **Cancel thinking** exits without
a bulb, and stale request IDs are ignored. **Sleep** loops until **Wake** or a tap.
A thinking request received during sleep wakes first. An answer already available
at the next idle/wake boundary goes directly into the neutral-pose bulb ending.

**Replay**, **Stop**, **Reduced motion** and **Inspect individual clips and frames**
are below the stage. The inspector shows every original clip, including the old
thinking/wobble, without the behavior edits. Stop holds a still immediately.
The preview preloads JSON for all clips, so the open lab works offline. It pauses
when offscreen or hidden. A cold offline reload is not guaranteed by this local
opt-in harness.

The preview uses synthetic fixtures. Its files stay under `tests/`, and its
responses forbid outbound connections; the mascot lab may fetch its own local
animation JSON. It does not initialize app or service
worker code and has no account or progress storage.

Reference inputs are the owner-provided `MODULES INSIDE.tsx`, the recordings
from November 9, the owner-supplied platform screenshot and mascot reference,
and `paper-module-entry` for the module summary composition. This is the
combined design candidate for the path, mascot, assistant and session flow.

## Motion provenance

- Package and version: `motion@14.11.1` (MIT)
- Bundle: [dist/motion.js](https://cdn.jsdelivr.net/npm/motion@14.11.1/dist/motion.js)
- SHA-256: `f1f1596a82c118e3ec7b5124915b9fbe5457dc151a1f17fa5c754de1d368283d`
- License: [MOTION-LICENSE.txt](MOTION-LICENSE.txt) from upstream commit `562facbba4a550091311b299d06ff438325a5045`

## Supplied mascot and Lottie provenance

The lab uses `lottie-web@5.13.0`'s SVG light player (MIT), bundled as
`lottie-light.min.js` with [LOTTIE-LICENSE.txt](LOTTIE-LICENSE.txt). Its controller
and data adapter are classic scripts. The combined path preview retains its
earlier Motion prototype.

[assets/provenance.json](assets/provenance.json) records player and source hashes.
Original archives remain under `assets/originals`; each JSON file is the exact
`a/animation.json` payload. The SVG is unchanged. Derived playback data is created
in memory by `mascot-loop-data.js`, preserving those files.

[assets/segments.json](assets/segments.json) is the playback mapping. All intervals
are end-exclusive, at 60 fps.

| Behavior | Source frames |
| --- | --- |
| Common idle | Short Celebration 0–120 |
| Original One Tap | 110–220, then 220–330 |
| Cute One Tap | 120–180, then 180–450 |
| Almost Fall | 120–360, then 360–720 |
| Fall | 120–360, then 360–1200 |
| Short / Big Celebration | 120–240 / 120–300 |
| Wrong Answer | 120–240 |
| Thinking entry | Both new variants 120–150 |
| Thinking loop | 150–210, six-frame closure correction |
| Answer ending | 210–480 with matching entry; bulb begins near 285 |
| Answer already available | 285–480 |
| Cancel thinking | 210–285 with matching entry |
| Sleep entry | 120–240 |
| Sleeping loop | 240–330, six-frame closure correction |
| Wake ending | 330–480 with matching entry |

The proposed sleep interval 216–334 was rejected because its endpoints include
opening eyes. The chosen cycle stays closed-eyed. The final six source frames of
derived loops ease to their start pose. Derived exits ease from that shared pose
over their first six frames, then retain the authored ending. Other handoffs use
a short 100 ms opacity blend between preloaded poses.

Fall's export uses a 45% root scale. Behavior playback restores 100%, then uses
native SVG-bound measurements sampled every ten frames to frame the travel.
Almost Fall uses the same framing approach. Its minimum fit scale is about 95.6%;
Fall's is 91.2%. Only rectangular composition crops are released in these two
mask-free runtime copies; the artwork paths and original inspection are intact.
The Cute export's `fall` marker exceeds the clip duration and is not used.

`MoraMascotLab.snapshot()` is read-only diagnostics. Preview simulation methods
`startThinking(variant)`, `answerReady(requestId)` and `cancelThinking(requestId)`
expose the same flow as the buttons. They have no connection to the app backend.
The controller owns request identities, boundary queuing and invalidation; Lottie
only plays the requested segment. The native captures and browser acceptance
scripts are under `.local-reports/mascot-connected/`.
