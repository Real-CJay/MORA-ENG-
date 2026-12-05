# Mora React question preview

This standalone candidate uses the supplied Gemini interaction prototype and
Mora’s `paper-question` and `paper-states` composition references. It serves three
synthetic questions with in-memory state. It makes no requests to the live app
or its backend. Vercel excludes the `tests/` directory.

From the repository root:

```powershell
npm.cmd ci --prefix tests/question-react-preview
npm.cmd --prefix tests/question-react-preview run dev
npm.cmd --prefix tests/question-react-preview run build
```

Open [the preview](http://127.0.0.1:4276/) in Brave or add that address to an
Onlook frame while the server is running. Edit the TSX or CSS in this directory
and Vite updates the frame. Try the equation controls, advance to the long code
question, then open **Get help** on the lattice question. Use the rotation
slider or drag the cube sideways. Check an answer and open **Explanation**.
Reloading resets the preview.

Run the native Brave verification from the repository root while the preview is
running. Set `MORA_PLAYWRIGHT_MODULE` if Playwright Core is installed somewhere
other than the repository’s usual Codex runtime. Set `MORA_BRAVE_PATH` for a
nonstandard Brave installation.

```powershell
node tests/question-react-preview/review.browser.cjs
```

The check saves local captures under `.local-reports/question-react-preview`.
UI state lives in React. A future adapter would pass the live engine’s question
and session states to the components and send player actions back to that
engine. The demo answer check, hints and explanation use only the local fixture.
The visual descriptor in `src/questions.ts` is preview data, not a V2 schema
addition. The lattice component can be reused in a lesson independently of
the question player.

## V2 help

Build the shared React runtime and optional classic-script assets with
`npm.cmd --prefix tests/question-react-preview run build:bundles` (or
`build:runtime` plus `build:live`). The static app loads `react-runtime.min.js`
and `question-help.min.js` on demand in V2 questions with help content. If the asset fails, it
uses the inline controls. The live player keeps its existing quiz engine,
rendered blocks and authored content.

Run `node tests/desktop-ui-harness.cjs`, then open
[the synthetic V2 player](http://127.0.0.1:4262/). Start **Practice**, open
**Get help** for **Hint 1**, then reveal **Hint 2**. Check an answer and open
**Explanation**. Start **Exam** to verify that hints still work while answer
feedback is withheld. Run the same flows across desktop and phone sizes with
`node tests/question-react-preview/review-v2.browser.cjs`.

The V2 review also covers boxed equations, numbered statements, a responsive
flowchart, plain Python source, multiline code output, matching, and written
self-assessment. The guide adapter accepts an optional component for a separate
visual region. The app supplies no component, so the region stays hidden.

## Modules and study path

Build the optional classic-script bundle with
`npm.cmd --prefix tests/question-react-preview run build:modules`. The
production study-menu commit mounts the React entries before initializing the
existing route and path handlers. The app retains the classic entries and
platforms if the script is unavailable.

Start the synthetic server with `$env:MORA_TEST_PORT='4278'; node tests/serve.cjs --home-chat`.
Use [Modules](http://127.0.0.1:4278/home-chat-test?reactModules=1&view=modules)
and [the study path](http://127.0.0.1:4278/home-chat-test?reactModules=1&view=path),
or run `node tests/question-react-preview/review-modules.browser.cjs`.

## Sign-in and You design review

Start the same Vite preview and open [Sign in](http://127.0.0.1:4276/account-you.html)
or [You](http://127.0.0.1:4276/account-you.html?view=you). Sign in with
`student@example.test` and `mora-demo`, or create a demo account and choose a
batch. Password recovery shows a local confirmation. The Google control opens
the sample You view. These actions stay in memory and use no backend.

Review the three flagged cards and open **Detailed view** for all five samples.
On **Overview**, check the separate Flagged Questions, Smart Practice, and
Learning Activity cards, and read the ranking descriptions alongside their bars.
Switch the activity period and hover, focus, or tap a bar. Open a module under
**Modules & Papers** to compare the single question coverage bars and archive
score badges. Then compare the batch and semester layouts under
**Leaderboards** and look for the batch badges on the podium and standings.
The sample values and actions illustrate the layout. Live
profiles, Smart Practice, progress, and ranking connections are separate work.

Run `node tests/question-react-preview/review-account-you.browser.cjs` to save
Brave captures at 1440×900, 1246×774, 1024×768, 390×844, and 360×800 under
`.local-reports/account-you-preview/`. Use the `activity=empty`, `activity=error`,
or `activity=manual` query parameter with `view=you` to review those states.

Build the real app's classic-script account bundle with
`npm.cmd --prefix tests/question-react-preview run build:account`. Start the
normal static app with `$env:MORA_TEST_PORT='4280'; node tests/serve.cjs` and open
[You](http://127.0.0.1:4280/analytics). The real app uses the existing auth and
study data services. The intake migration requires its own backend rollout.

Run `node tests/question-react-preview/review-live-account.browser.cjs` with
that server running. It opens the actual routes against synthetic auth and study
responses. For the intake migration, set `MORA_PGLITE_MODULE` to an installed
PGlite package and run `node tests/student-intake.sql.cjs` in disposable Postgres.
The browser run also checks the former You deep links, paper review, profile
saving and the recovery screen when the account asset is unavailable.

Owner-selected source files and SHA-256 values:

- `mora_sign_in_screen_tsx.tsx` — `50e0ff35c38504aae137fd81ead79cd5700ce65b9ed189fdbcf6f0c4053806bc`
- `mora_you_tab_tsx.tsx` — `3ff1383e3953e189ae8905f5925e6829216b00ede377c6e6b466025e6270c2fd`
