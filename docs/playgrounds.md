# Pluggable Interactive Playgrounds (Schema V2)

Schema V2 questions can embed interactive React visual widgets directly inside `body`, `explanation`, `stimuli[].body`, or option blocks using the `playground` block type.

## JSON Block Format

Use `{ "type": "playground", "kind": "<registered_id>", "config": { ... }, "caption": "..." }`:

- `kind` (required): Alphanumeric/hyphen/underscore ID (`1–120` chars) matching a registered playground in `tests/question-react-preview/src/playgrounds/registry.tsx` or a lazy domain bundle in `tests/question-react-preview/src/playgrounds/domains.ts`.
- `config` (optional): Object with up to 40 keys validated and clamped by that playground's `validate()` function before rendering.
  - `config.reveal` (optional): `'setup-only'` or `'explore'`.
- `caption` (optional): String up to 300 characters rendered as a `<figcaption>`.

## Prompt (`body`) vs Explanation (`explanation`) Reveal Policy

- **Prompt (`body`) default:** Cropped exam figures stay as `image` blocks in `body` to preserve exact exam fidelity and prevent spoilers. When a `playground` block is placed in `body` without an explicit `config.reveal`, solver playgrounds default to `reveal: 'setup-only'` (geometry and loads only; no computed answers or solution diagrams).
- **Explanation (`explanation`) default:** Post-answer playgrounds default to `reveal: 'explore'`, unlocking solved curves, force breakdowns, sliders, and toggles.
- Core Stage D demo engines (`quadratic`, `epsilon-delta`, `riemann-sum`, `flowchart-trace`, `register-addition`, `complex-plane`) keep `explore` in both prompt and explanation for backward compatibility.

## Architecture: Core Registry + Lazy Per-Domain Chunks

Playgrounds mount via `vendor/react-question/playgrounds.min.js` on top of the shared `vendor/react-question/react-runtime.min.js` runtime and fall back calmly if an unknown `kind` or offline bundle is encountered.

Domain-specific physics and math engines live in lazy domain bundles under `/vendor/react-question/playgrounds/<domain>.min.js`, loaded on demand by `window.MoraPlaygrounds.load(kind)` so opening one module never downloads engines for unrelated subjects:

- **Core (`playgrounds.min.js`):** `quadratic`, `epsilon-delta`, `riemann-sum`, `flowchart-trace`, `register-addition`, `complex-plane`
- **Mechanics (`mechanics.min.js`, Phase P1):** `beam-sfd-bmd` (point/UDL/UVL/end-moment beam solver), `truss-2d` (nodal equilibrium + Method-of-Sections cut overlay)
- **Mathematics (`math.min.js`, Phase P1):** `calculus-explorer` (Darboux/Riemann/tangent/epsilon-delta), `matrix-plane`, `complex-lab` (Argand, Euler unit circle, roots of unity, Cauchy–Riemann grid)
- **Materials (`materials.min.js`, Phase P2 — implemented):** `crystal-lattice-3d` (with Miller/corner-midpoint plane slicing, 2D atomic cross-section, and a `fullSizeAtoms` toggle), `tensile-curve`
- **Fluids (`fluids.min.js`, Phase P2 — implemented):** `metacentric-stability` (elliptical/rectangular planform & load-shift tilt), `siphon-bernoulli` (nozzle, friction head loss, cavitation threshold), `fluid-free-surface`, `pump-system-curve`
- **Electrical (`electrical.min.js`, Phase P2 — implemented):** `ac-phasor-scope`, `three-phase-compass`, `waveform-rms` (square/pulse/sawtooth RMS & average power)
- **Computer Science (`cs.min.js`, Phase P2 — implemented):** `cs-execution-lab`, `circular-buffer-ring`

## Local Playground Sandbox

Run `npm --prefix tests/question-react-preview run dev` and open `/playgrounds-sandbox.html` to test registered and planned engines side by side in **Prompt (`body`)** vs **Explanation**, at both **Desktop (720px)** and **Mobile (375px)** widths, with live JSON config validation.

## Adding or Rebuilding Playgrounds

1. Register engines in `tests/question-react-preview/src/playgrounds/registry.tsx` (or a lazy domain bundle built with `vite.playground-domain.config.mjs`).
2. Rebuild with `npm --prefix tests/question-react-preview run build:playgrounds` (and `npm --prefix tests/question-react-preview run build` for preview surfaces), bump the cache-busting query/version across `index.html`, `quiz_app.js`, `js/question_renderer.js`, and `service-worker.js`, and run `node --test tests/playgrounds.test.cjs tests/react-runtime.test.cjs`.
