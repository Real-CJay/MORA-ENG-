# Pluggable Interactive Playgrounds (Schema V2)

Schema V2 questions can embed interactive React visual widgets directly inside `body`, `explanation`, `stimuli[].body`, or option blocks using the `playground` block type.

## JSON Block Format

Use `{ "type": "playground", "kind": "<registered_id>", "config": { ... }, "caption": "..." }`:

- `kind` (required): Alphanumeric/hyphen/underscore ID (`1–120` chars) matching a registered playground in `tests/question-react-preview/src/playgrounds/registry.tsx`.
- `config` (optional): Object with up to 40 keys validated and clamped by that playground's `validate()` function before rendering.
- `caption` (optional): String up to 300 characters rendered as a `<figcaption>`.

## Built-In Registered Kinds

1. `quadratic` — Quadratic curve explorer (`{ constant: 1..9 }`)
2. `epsilon-delta` — Epsilon–delta limit explorer (`{ center, offset, epsilon, delta }`)
3. `riemann-sum` — Riemann sum explorer (`{ partitions: 2..24, sample: 'left' | 'midpoint' | 'right' }`)
4. `flowchart-trace` — Flowchart execution stepper (`{ input: 1..8 }`)
5. `register-addition` — 8-bit signed register addition simulator (`{ left: -128..127, right: -128..127 }`)
6. `complex-plane` — Interactive Argand / complex plane explorer (`{ real: -4..4, imag: -3..3 }`)

## Adding a New Playground Type (2 Steps)

1. Create your `.tsx` React component in `tests/question-react-preview/src/playgrounds/` and register it with `registerPlayground({ kind, title, validate, Component })` inside `tests/question-react-preview/src/playgrounds/registry.tsx`.
2. Rebuild the shared bundles with `npm --prefix tests/question-react-preview run build:bundles`, bump the cache-busting query/version across `index.html`, `quiz_app.js`, and `service-worker.js`, and run `node --test tests/playgrounds.test.cjs tests/react-runtime.test.cjs`.

Playgrounds stay lazy-loaded via `vendor/react-question/playgrounds.min.js` on top of the shared `vendor/react-question/react-runtime.min.js` runtime and fall back calmly if an unknown `kind` or offline bundle is encountered.
