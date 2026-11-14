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
to review one enlarged character, its live idle animation, expressions,
and actions. The controls sit below the stage. The lab also exposes the
reduced-motion and missing-Motion fallback status.

The preview uses synthetic fixtures. Its files stay under `tests/`, and its
responses forbid outbound connections. It does not initialize app or service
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
