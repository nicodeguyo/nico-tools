<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.png">
    <img src="assets/hero-light.png" alt="Yes Chef: Claude reads the job back before it builds the wrong thing. Heard, Slingshot, Grill, Fire." width="900">
  </picture>
</p>


# Yes Chef

**Find the most ambitious version of the job worth doing. Then decide what to approve.**

Use Yes Chef in [ChatGPT desktop or Codex](#chatgpt-desktop-and-codex), [Claude Code](#claude-code) or [Claude chat](#claude-chat). Give it your goal, what you cannot change and any evidence you already have. You can suggest a solution without committing to it.

> We spend 45 minutes fixing speaker labels per episode. Should we add another AI pass? We have recordings and edit histories. No uploads or new spend. Plan only.

A good plan might use separate microphone tracks to prevent swaps, or let an editor identify a voice once and propagate that correction. It should say how to test for missed errors and what evidence would justify a faster turnaround promise.

## What it looks like

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/example-dark.png">
    <img src="assets/example-light.png" alt="An example exchange. The request: make me a deck on why our clinic's no-shows went up. Claude reads back the goal, proposes finding and removing the cause instead of reporting it, asks one question with its pick, and writes a ticket to approve." width="820">
  </picture>
</p>

<p align="center"><sub>An illustrative exchange. A one-line request becomes a job you have agreed to, before any work is done.</sub></p>

## What it does

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stages-dark.png">
    <img src="assets/stages-light.png" alt="The four stages. Heard: Claude says your goal back. Slingshot: it shows the most ambitious version worth doing. Grill: it asks only the decisions that are yours. Fire: you read the exact prompt and nothing starts until you say so." width="820">
  </picture>
</p>

| Stage | What you get |
| --- | --- |
| **Heard** | A short readback of the outcome and the limits that actually bind. |
| **Slingshot** | A worthwhile improvement for a small job. For a big one, compare a direct fix, prevention and a different design. Keep the original when it wins. |
| **Grill** | Answer up to three independent questions per round. Your answers determine what gets asked next. Confirm the agreement before the ticket. |
| **Fire** | An editable ticket or a multi-session spec with dependencies, an independent test and stopping conditions. |

## How the interview works

A simple edit gets one quick confirmation. For a larger decision, even with a complete PRD, expect an interview before a ticket. Each question includes a recommendation and what would reverse it. Standard work often takes two or three rounds. Strategy, architecture and consequential tradeoffs can take longer. After three rounds, decide whether to continue or delegate specific decisions.

If the priority changes from preventing returns to speeding up refunds, the next question should be about the delay. A prior defect target no longer decides whether the plan works. Yes Chef keeps unaffected choices, reopens dependent ones and tracks what you delegated or deferred. It checks how the plan could miss the real goal, reward the wrong metric, shift work elsewhere or aim too low.

**Alignment check** is the last chance to fix the scope before drafting. Confirming it produces a preview. A separate approval starts work. A reservation like “I agree, however…” gets an answer first.

## Using it

| Say this | What happens |
| --- | --- |
| `Yes Chef this` followed by a goal | Plan this job. Ask to keep it enabled in the conversation if you want it for later jobs. |
| `Go bigger` | Question the next constraint while keeping your real limits. |
| `Go deeper` | Improve the evidence or craft within the agreed scope. |
| `Grill me harder` | Reopen the interview and challenge even settled assumptions. |
| `Q2 B` or your own words | Answer a specific question. |
| `Yes chef` during questions | Take the recommendations for this round. |
| `Yes chef` on the alignment check | Confirm scope and preview the ticket. |
| `Fire` during questions or `Skip to ticket` | Preview only. Missing consequential decisions leave a blocked draft. |
| `Fire` or `Yes chef` on the current unblocked ticket | Start the approved work. Edits get a revised preview first. |
| `Fire` on a spec | Approve the plan and any agreed save location. Approve a specific ticket to start implementation. |
| `Plan only` or `Prompt only` | Interview, deliver the agreed artifact and stop. |
| `raw:` or `just do it` | Skip planning for this request within existing permissions. |

The assistant can choose tools, methods and architecture within your approval. It checks original evidence, borrows techniques from other disciplines when useful, and labels stretch goals as exploratory. Ask what could disprove its recommendation. Planning instructions guide model behavior. Keep platform permission controls in place.

## Install

### ChatGPT desktop and Codex

Pick **one** installation route. If you already ran the 0.4.0 Mac updater, open a fresh chat and skip the setup below.

- In **ChatGPT desktop**, type `@` and select **Yes Chef**. Add your task.
- In **Codex CLI or the IDE**, type `$yes-chef` or choose it from `/skills`.
- If discovery is stale, start a new session or restart the app. See [OpenAI's skill documentation](https://learn.chatgpt.com/docs/build-skills).

**Personal skill.** Copy the complete [yes-chef folder](../plugins/yes-chef/skills/yes-chef/) into `~/.agents/skills/` on a clean profile. On macOS, from the repository root with Node 22 or newer, you can generate the standalone installer instead.

```sh
node yes-chef/scripts/publish.mjs chatgpt ~/Downloads/chef-040
```

Double-click `Install-Yes-Chef.command` in the new folder. It works offline, backs up the previous instructions from any of three recognized desktop editions and leaves custom versions untouched. It does not change global instructions. Repeating the installation checks all six files.

**Combined Mac update.** Run `node yes-chef/scripts/publish.mjs mac ~/Downloads/chef-040-all` to build `Yes-Chef-0.4.0.command`. It performs the desktop installation and then uses the Claude CLI to refresh the GitHub marketplace and update an existing user installation of `yes-chef@nico-tools` from this repository. The Claude update needs a network connection. It leaves unrelated installations alone. The desktop update remains in place if Claude cannot update.

**Repository plugin.** With a Codex CLI supporting plugin installation, use the [marketplace](../.agents/plugins/marketplace.json) and [portable plugin](../plugins/yes-chef/).

```sh
codex plugin marketplace add nicodeguyo/nico-tools
codex plugin add yes-chef@nico-tools
```

Local installation applies to this machine. ChatGPT web and mobile need a separately distributed plugin. Publishing source on GitHub does not list it in the public plugin directory.

**Existing Codex installations with automatic readback.** If you already use the old publisher, update with `node yes-chef/scripts/publish.mjs codex`. This replaces the dedicated skill directory in `~/.codex/skills/` and updates a marked block in `~/.codex/AGENTS.md`. Preserve custom changes first. Use `check codex` in place of `codex` to compare files without writing.

### Claude Code

Use Claude Code 2.1.286 or newer for the interactive controls.

```
/plugin install yes-chef --marketplace nicodeguyo/nico-tools
```

For an existing installation, run the following in a terminal, then restart Claude Code.

```sh
claude plugin marketplace update nico-tools
claude plugin update yes-chef@nico-tools
```

When enabled, the plugin plans new interactive jobs automatically. To call it directly, write `Yes Chef this` followed by your goal or choose `/yes-chef:yes-chef`. The controls offer **Yes chef**, **Skip to the ticket**, **Confirm and preview**, **Fire**, **Edit ticket** and **Save lesson** as appropriate. Pasting a ticket or saying “thanks” leaves it unapproved.

- `/heard` shows status. `/heard off` and `/heard on` control readback. `/heard check` requests a comparison with current prompting guidance.
- Save individual lessons only with explicit approval. The default is `~/.claude/yes-chef/lessons.md`. Point **Lessons file** at a private location if needed. Keep personal lessons out of public repositories.
- The default helper check adds a note without a model call. The optional **Rewrite helper prompts** setting uses an extra call. The guides never schedule work or start a reviewer by themselves.

### Claude chat

From the repository root, run `node yes-chef/scripts/publish.mjs chat ~/Downloads/chef-chat`. Upload `yes-chef-skill.zip` under **Customize → Skills**. For automatic readback, add the generated `yes-chef-preferences.md` to your instructions. The optional `--lessons <file>` includes private lessons in those preferences. Review them before uploading. Use typed replies in chat.

For a shared Claude repository, run `node yes-chef/scripts/publish.mjs repo <path>`. This replaces its dedicated `.claude/skills/yes-chef` directory and places a marked block in `CLAUDE.md`. Check with `node yes-chef/scripts/publish.mjs check repo <path>`. Avoid loading duplicate copies. When migrating from Heard or Slingshot, retire those plugins and keep your chosen lessons file.

## Maintenance

The [shared instructions](../plugins/yes-chef/skills/yes-chef/SKILL.md) require the [interview guide](../plugins/yes-chef/skills/yes-chef/references/grilling.md) for Standard and Deep jobs. They load [ambition](../plugins/yes-chef/skills/yes-chef/references/ambition.md), [validation](../plugins/yes-chef/skills/yes-chef/references/validation.md) and [orchestration](../plugins/yes-chef/skills/yes-chef/references/orchestration.md) only when relevant. The Claude edition adds [interface instructions](rules/claude.md). Edit the shared source, regenerate with `node yes-chef/scripts/sync-claude.mjs`, then check both editions.

```sh
node yes-chef/scripts/sync-claude.mjs --check
node --test yes-chef/tests/*.test.mjs
claude plugin validate --strict yes-chef
claude plugin test yes-chef
```

## Verdict

The original Heard measure counted corrections after work had already changed per 100 prompts. The baseline was 1.0 and the first reading was 1.6 against a target of 0.5 or lower. That was a miss. The [comparison suite](evals/) tests the model alone, the previous desktop edition and this edition on matched prompts. No measured reduction in cost or corrections is claimed for 0.4.0.

## Credit

Yes Chef grew out of Heard and Slingshot. It draws on Felix Rieseberg’s [How to be more ambitious](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/), questioning requirements as described in Walter Isaacson’s *Elon Musk* (2023), leverage points and system traps in Donella Meadows’ *Thinking in Systems* (2008), and Matt Pocock’s [Grilling workflow](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md) and his approach to tickets and specs.

## Get the next one

New tools go out first in my weekly email, Value Prompt, the short version of what's new in AI and healthcare. [Get it here](https://valueprompt.pages.dev/?utm_source=github&utm_medium=tool&utm_campaign=yes-chef).

## License

Yes Chef is free to use, change and share under the MIT license, in `LICENSE` at the root of this repository.
