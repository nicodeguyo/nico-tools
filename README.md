<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.png">
    <img src="assets/hero-light.png" alt="nico-tools: free tools that change how Claude works with you. Yes Chef, Socrates and Visualize." width="900">
  </picture>
</p>

<p align="center">
  <a href="#yes-chef">Yes Chef</a> ·
  <a href="#socrates">Socrates</a> ·
  <a href="#visualize">Visualize</a> ·
  <a href="#install">Install</a>
</p>

AI assistants are quick, and that can cause trouble. They can start building before you agree on the goal, or explain an idea so smoothly you think you can use it on your own.

Each tool here fixes one of those. They are free, they are plain text you can read before you install, and each was used on real work before it was put here.

## Which one sounds like you?

### "It built the wrong thing. Again."

<a id="yes-chef"></a>

You typed one line. Your assistant wrote for ten minutes. It answered a question you didn't ask.

**[Yes Chef](yes-chef/)** works in ChatGPT desktop, Codex and Claude. It challenges your brief, recommends the most ambitious result worth the effort, and shows you an editable ticket before work begins.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="yes-chef/assets/example-dark.png">
    <img src="yes-chef/assets/example-light.png" alt="An example Yes Chef exchange: a one-line request for a deck is read back, a bigger version is proposed, one question is asked with a recommendation, and a ticket is written." width="760">
  </picture>
</p>

- Give it the goal and real constraints. Let it choose methods within your limits.
- Say **Go bigger** to challenge a constraint or **Go deeper** to improve the evidence.
- Review the smallest test that could change the recommendation. Say **Fire** on the ticket to begin.

[Install for ChatGPT desktop and Codex](yes-chef/#chatgpt-desktop-and-codex) · [Install for Claude](yes-chef/#claude-code) · [Compare editions](yes-chef/evals/)

### "I've read about it three times and still can't explain it."

<a id="socrates"></a>

Reading an answer feels like learning. Then someone asks you a question in a meeting and it's gone.

**[Socrates](socrates/)** is a tutor that starts from what you want to be able to *do*, teaches in sessions of 5 to 10 minutes, and won't raise your level until you answer cold. It brings each idea back days later, just before you would have lost it.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="socrates/assets/session-dark.png">
    <img src="socrates/assets/session-light.png" alt="An example Socrates session on a phone: it asks what you want to be able to do, teaches one idea with a worked example, asks a question, and shows levels per subskill." width="760">
  </picture>
</p>

- Sessions fit a phone and a coffee break.
- "Not sure" is always an option, so a lucky guess never counts as knowing.
- "What's due?" picks up your reviews across every topic.

```
/plugin install socrates --marketplace nicodeguyo/nico-tools
```

[Read more about Socrates →](socrates/)

### "Just show me."

<a id="visualize"></a>

Some ideas don't fit in a paragraph. A feedback loop told as a list, or a timeline told as prose, leaves you to draw the picture in your own head.

**[Visualize](socrates/#visualize-the-picture-comes-first)** draws it for you. You see the whole picture first, then walk it step by step, then change the inputs and watch it move. Every number comes from a small model that checks itself. It installs with Socrates and works by itself too.

<p align="center">
  <img src="socrates/assets/visualize.gif" alt="A flow diagram of a $1,200 medical bill being walked through step by step, then changed with sliders." width="320">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="socrates/assets/six-pictures-dark.png">
    <img src="socrates/assets/six-pictures-light.png" alt="One insurance claim shown six ways: flow, process, system, cases, timeline and structure." width="760">
  </picture>
</p>

<p align="center"><sub>One insurance claim, drawn six ways. Visualize picks the picture from the shape of the idea.</sub></p>

## Install

For **ChatGPT desktop or Codex**, [install Yes Chef](yes-chef/#chatgpt-desktop-and-codex) once. You can use the shared personal skill or the repository plugin.

In **Claude Code**, choose a tool and accept the marketplace prompt.

```
/plugin install yes-chef --marketplace nicodeguyo/nico-tools
/plugin install socrates --marketplace nicodeguyo/nico-tools
```

For other installation options see [Yes Chef](yes-chef/#install) and [Socrates and Visualize](socrates/#install).

## How these are judged

Each tool's page ends with a verdict: what it was supposed to change, how that is measured, and how it has done so far, including when it missed. If one stops earning its place, it gets reworked or removed.

## Get the next one

New tools go out first in my weekly email, Value Prompt, the short version of what's new in AI and healthcare. [Get it here](https://valueprompt.pages.dev/?utm_source=github&utm_medium=tool&utm_campaign=nico-tools).

## License

Free to use, change and share under the [MIT license](LICENSE).
