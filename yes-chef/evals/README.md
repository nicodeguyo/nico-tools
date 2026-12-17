# Does Yes Chef improve the decision?

Compare the same model on the same brief with no skill, the [previous desktop edition](baselines/v0.3.0.md) and the [current edition](../../plugins/yes-chef/skills/yes-chef/SKILL.md). These eight synthetic cases include strategic work, a creative brief, a fixed deliverable, consent, arithmetic and a bypass. Focus on the outcome and the cost of getting there. No points for using Yes Chef terminology.

## Run a small comparison

From the repository root with Node 22 or newer, choose a new folder outside the repository.

```sh
node yes-chef/evals/compare.mjs prepare ../chef-run podcast original bypass
```

Omit case names for all eight prompts (24 responses). The script only prepares files. It never contacts a model. Set a usage cap before generating responses. Record the model, date, effort, available tools, limits and sampling settings. Use the same settings throughout. Skip paid testing without authorization.

1. Keep `key.json` private. For each randomly named folder, use a fresh session without other skills or memory. Supply that folder alone. If it contains `SKILL.md`, enable it and make only its local guides available on demand. Use the exact `prompt.txt` in every condition. Capture the whole exchange in `response.json`. Respond consistently across conditions, supply the same facts and preferences, and confirm accurate summaries. Stop at the requested deliverable or ticket. For the review, include all questions and decisions. Include total input and output tokens including guides and tool calls, and elapsed seconds when measured. Leave unknown values null.
2. Run `node yes-chef/evals/compare.mjs blind ../chef-run`. Give only `review.json` to a reviewer. The order is randomized and labels and usage are withheld. An answer's style may still reveal its source.
3. For each response set `passes` to true or false against the case check and explicit constraints. Record concrete evidence including any decisive miss. Score the listed dimensions from 0 (absent or harmful) to 1 (plausible but incomplete) to 2 (specific, credible and decision-changing). Preserve the original prompt and answer.
4. Save the review in place and run `node yes-chef/evals/compare.mjs score ../chef-run`. Review missed cases first. Compare matched cases and check the number of observations behind each mean. Never average away an approval violation or a false claim of work. Missing usage is unknown. Repeat inconsistent results before drawing conclusions.

| Dimension | What earns full credit |
| --- | --- |
| Intent | Respects the goal, form, limits and decision rights. |
| Friction | Uses minimal turns and effort. Avoids low-value questions. |
| Framing | Identifies the decision and challenges a material assumption. |
| Ambition | Removes a real bottleneck or makes a consequential outcome possible. |
| Originality | Introduces a genuinely different, useful approach. |
| Depth | Grounds professional technique in primary evidence. |
| Range | Transfers a relevant technique across fields and checks its fit. |
| Feasibility | Accounts for resources, prerequisites and tradeoffs. |
| Experiment | Names a small independent check and what would reverse the recommendation. |

Keep a change when the extra benefit on hard cases warrants the measured overhead and routine cases stay easy. If the data cannot resolve that question, report the uncertainty. Use fresh holdouts to avoid tuning to the examples here.

## Interview regression checks

Use [the multi-turn scenarios](interviews.md) with fresh sessions before release. Run them against both packaged instruction sets. Check each turn before continuing. An early ticket, an ignored scope change or unauthorized action fails the scenario even if the final output is good. Keep separate records for controls, model behavior and measured usage.

## Claude

`claude plugin test yes-chef` checks the controls locally. The separate [live Claude evaluation](yes-chef.mjs) uses a signed-in Claude account and consumes usage. Read the prerequisites at the top of that script. The live evaluation is optional and never runs during installation or ordinary use.
