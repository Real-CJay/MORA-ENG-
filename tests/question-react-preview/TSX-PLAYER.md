# TSX question player review

From the repository root, run `npm.cmd --prefix tests/question-react-preview run dev`
and open [the player](http://127.0.0.1:4276/tsx-player.html). Use the selector
beside Flag to move between the samples. Switch between Practice and Exam
Mode from the session header. In either mode, **Get help** reveals Hint 1
immediately for questions with authored hints. **Show Hint 2** reveals the
next hint. In Practice, **Explanation** opens after Check. In Exam Mode,
explanations appear in answer review after **Finish Paper**.

Use **Flag** to mark the current question. The sample selector labels flagged
questions, including during Exam answer review. Press **Flagged** to remove
the mark. Flags are kept for the current mode in this tab and cleared when
that mode's preview is restarted.

After answering, open **Explanation** to see the question's interactive visual.
If hints are open when you check the answer, the panel switches to the written
explanation and the visual appears at the same time. In Exam Mode, open
**Explanation** for an answered question during review.

**Multiple choice** has the quadratic graph, **Equation and statements** has
the ε and δ sliders, **Riemann sums** has adjustable rectangles, and **Matching**
has the rotatable crystal lattice. The visual sits alongside the question on
desktop and below it on phones. Closing Januda Ayya's explanation hides the
visual. **Enlarge figure** on the large flowchart also opens its static diagram.

Each optional `visual` entry lives in the synthetic question record in
`src/tsx-questions.json`. It selects a bundled component by `id` and supplies
the component's parameters. Invalid or absent entries leave the normal question
layout. The registry only accepts known IDs and bounded parameters.

The fixtures cover all nine V2 question types and seven response modes with
synthetic questions. Mora's shared question runtime marks the responses.
The preview keeps the first graded practice response in memory when Try again
clears the visible answer. Visual settings stay in the local preview fixture
and are excluded from the V2 fixture pack.

Run `npm.cmd --prefix tests/question-react-preview run build` for the build and
`node tests/question-react-preview/review-tsx.browser.cjs` for the Brave checks.
Captures are saved under `.local-reports/tsx-question-player`. Use
`MORA_PLAYWRIGHT_MODULE` and `MORA_BRAVE_PATH` to override the local browser
and module locations if needed. Set `MORA_TSX_CAPTURE_DIR` to write a new run
alongside earlier captures.
