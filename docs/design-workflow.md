# Mora design workflow and model research

Research checked 2026-11-06. This is a local design-instruction batch, not a new
roadmap stage, app redesign or hosted update. Visual rules live in
[DESIGN.md](../DESIGN.md); the project skill lives in
[mora-design](../.agents/skills/mora-design/SKILL.md).

## Model choice

No comparative Mora evaluation was run. Provider demonstrations, generic coding
scores and one video do not establish a universal winner for visual taste or
faithfulness to our components. Distinguish visual exploration from implementing
an already approved interface.

| Work | Practical starting choice | Basis / limit |
| --- | --- | --- |
| Try a fresh visual direction | Gemini 3.1 Pro, if already available to the owner | Google's verified Pro page shows creative/multimodal capabilities. Trying it is a recommendation, not a measured claim that it looks less AI-generated than competitors. |
| Alternative design/visual review | Claude Opus 5.5 | Anthropic documents vision-heavy work and explicitly warns that vague requests to avoid generic design still produce default styles. No Mora comparison establishes it as better. |
| Write/maintain this design contract and implement it in this repo | GPT-6.1 Sol in Codex, normal/default effort first | OpenAI recommends it for repeated code/app/document work at lower cost than Astra. Existing repository tools and context reduce handoff work. |
| Resolve a particularly difficult design/system conflict | GPT-6 Astra, selectively | OpenAI's stronger judgment option; not necessary for every button or edit. |

For lowest overhead, keep one implementation model and the same design reference.
Do not buy another subscription on a claimed universal ranking. If comparing
models, give each the same brief, reference frames, DESIGN.md, synthetic content,
canvas/tool access, viewport and revision budget. Compare one existing screen's
fidelity and one related new screen's consistency; record obvious drift, required
corrections and usage. The owner judges appearance. This comparison is a proposal,
not an authorization to spend or run external models.

## What each artifact does

- Canvas: exact spatial reference, components and states the owner can edit.
- DESIGN.md: portable named values and the rationale for applying them. It uses
  Google's draft YAML-plus-Markdown structure; it is not an executable stylesheet.
- Skill: the procedure an agent follows to read references, reuse implementation
  components, inspect old-state leakage and verify the running result.
- App CSS/DOM and focused checks: actual enforcement and observable behavior.
  Visual screenshot comparison remains necessary for layout fidelity.

The skill is repository-local under `.agents/skills`, rather than installed
globally for unrelated projects. Codex supports discovery there. If the current
session does not list it yet, use its exact file path or reload the session.
Other agents may require a skill installation or an explicit instruction to read
that path. Do not assume a file named DESIGN.md is automatically loaded by every
tool: AGENTS.md explicitly links it for Mora UI work.

Example request:

> Use $mora-design to implement the assigned Modules frame. Read DESIGN.md and
> the approved Home/components first. Reuse their type, spacing and controls.
> Preserve the current enrollment handlers. Compare the running Modules screen
> and its loading/error/expanded states to the assigned reference before reporting.

In another tool without skill discovery, replace `$mora-design` with:
`Read .agents/skills/mora-design/SKILL.md and follow it for this task.`

One short project skill is more useful here than stacking several general design
skills with conflicting art direction. Use tool-specific skills for operating a
canvas when needed. They do not supersede Mora's approved design or behavior.

## Reference status and remaining gaps

| Reference | Status and use |
| --- | --- |
| Owner's demo 02 direction and subsequent corrections in this chat | Established direction. Clean palette, university audience, paper/topic focus, larger readable type; no new lessons or mobile redesign. |
| Standalone browser demo, formerly port 4260 | Working interaction reference; not Paper and not the real app's scoring/storage policy. Startup files/exports must be identified before claiming it was inspected. |
| [Paper file](https://app.paper.design/file/01M6JG68P2DBXS08HS62BF8XDS/p-1-0) | Earlier design boards, not updated to Inter/latest typography. Admin board partial. MCP was quota-blocked on 2026-11-05; that observation is not a current access test. |
| Local implementation at 6c2c7d5, v159 / shell v167 | Technically checked candidate. Its CSS measurements inform DESIGN.md; this is not blanket owner visual approval. |
| `.local-reports/ui-correction-{home,question,admin}-2026-11-05.png` | Local implementation evidence, not frozen approved target images. Question/Admin evidence is synthetic. These ignored files are not a portable reference library. |
| Brilliant.design | Candidate replacement canvas, recommended for a bounded trial. No connection, import quality or token enforcement has been tested in this repo. |

Still needed before claiming a locked visual baseline: identify/export the owner-
approved screen frames and states with viewport dimensions, version and approval
status. Keep them separate from implementation screenshots. Do not fill that gap
by labeling today's app screenshots approved. A new approved screen should update
the relevant components and DESIGN.md together, not overwrite unrelated pages.

## Local review of this instruction batch

1. Read DESIGN.md: verify the explicit palette exceptions, Inter type scale,
   main versus study header, behavior boundaries and candidate/reference status.
2. Read the skill: an Admin styling task should inspect inner tabs and inline
   rules; a question task should inspect selection/paused/feedback and long content.
3. A new family should map to an approved component pattern. A missing entire
   frame is a candidate, not a completed approved design inferred from Home.
4. No app files were edited by this batch. Browser acceptance of the new skill's
   effectiveness must happen on a subsequent actual UI task; syntax checks do not
   establish that future model behavior is reliable.

## Primary research sources

- [Google DESIGN.md announcement](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/)
  and [draft format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md).
- [Gemini Pro](https://deepmind.google/models/gemini/pro/): page inspected as
  Gemini 3.1 Pro with 3.5 marked coming soon; account availability may differ.
- [Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) and
  [its design-default guidance](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5).
- [OpenAI model selection](https://learn.chatgpt.com/docs/models),
  [skill discovery](https://learn.chatgpt.com/docs/build-skills) and
  [frontend guidance](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4).
  The older frontend article supports the workflow, not today's model ranking.
