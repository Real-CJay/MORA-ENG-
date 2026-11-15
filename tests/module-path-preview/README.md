# Learning Path preview

Run from the repository root in PowerShell.

```powershell
$env:MORA_TEST_PORT = '4271'
node tests/serve.cjs --module-path-preview
```

Open [the local preview](http://127.0.0.1:4271/module-path-preview). Use **Module**
to compare the six themes. Select a platform to move the mascot. Open
**Mascot expressions** to try individual poses. Start or Review opens a
one-question study session with a result and a guarded exit. The floating mascot
opens a sample assistant with an optional reply-error simulation. **View state**
simulates loading, confirmed empty, saved offline and unavailable views. Retry
restores the ready view.

Open the [mascot lab](http://127.0.0.1:4271/module-path-preview/mascot-lab)
to review the owner's supplied artwork and seven animations. The controls sit
below one enlarged, tappable character. Select an animation, Replay or Stop it,
and enable Reduced motion to inspect stills. The frame inspector supports exact
pose comparison. Tap twice within 700 ms to branch from One Tap into Almost
Falling, which recovers automatically. Playback pauses offscreen and in hidden
tabs. All seven clips are preloaded for offline playback in the open lab.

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

The standalone lab uses `lottie-web@5.13.0`'s SVG light player (MIT), bundled as
`lottie-light.min.js` with [LOTTIE-LICENSE.txt](LOTTIE-LICENSE.txt). It needs no
runtime code evaluation, external CDN, build step or module-script conversion.
The combined path preview still uses its earlier Motion prototype.

[assets/provenance.json](assets/provenance.json) records player and source SHA-256
hashes. Original `.lottie` archives are kept under `assets/originals`; the runtime
JSON is the exact `a/animation.json` payload from each archive. The source SVG is
unchanged. Exported state machines are preserved in the archives; the lab owns
playback to ensure completion does not depend on another click.

| Behavior | Source | Frames, end exclusive |
| --- | --- | --- |
| Idle | Short Celebration | 0–120, loop |
| One Tap | One Tap | 0–330, once |
| Almost Falling | ALMOST FALLING | 42–480, once, includes recovery and settle |
| Short Celebration | Short Celebration | 120–240, once |
| Big Celebration | Big Celebration | 120–300, once |
| Wrong Answer | Wrong answer | 120–240, once |
| Thinking | Thinking | 110–330, loop including return pose |
| Sleep / Wake | Sleep and Wake | 0–480, once |

Native pose review selected One Tap frame 110 → Almost Falling frame 42. A queued
rapid-tap branch waits for that pose, with a 100 ms opacity blend across the
remaining export differences. Further taps do not restart recovery. Reduced
motion selects a still; Replay explicitly plays one pass, including for loops.
Stop holds the current frame. Replay repeats the selected animation after it has
returned to idle. The runtime exports read-only `MoraMascotLab.snapshot()` for
local browser acceptance. No app or hosted mascot integration is included.
