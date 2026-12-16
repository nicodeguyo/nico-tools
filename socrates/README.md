<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.png">
    <img src="assets/hero-light.png" alt="Socrates: learn it well enough to explain it to someone else. Aim, Map, Teach, Test, Return." width="900">
  </picture>
</p>


**You asked Claude to explain it. It did, clearly. A week later you couldn't explain it to anyone.**

That's what reading an answer does. It feels like learning and leaves almost nothing behind. What stays is what you had to pull out of your own head, more than once, with days in between.

Socrates turns Claude into the tutor who makes you do that. It comes with **Visualize**, which explains an idea as a picture you can walk through and push on.

```
/plugin install socrates --marketplace nicodeguyo/nico-tools
```

## What a session looks like

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/session-dark.png">
    <img src="assets/session-light.png" alt="An example session: Socrates asks what you want to be able to do, sets a target, teaches one idea with a worked example, asks a multiple-choice question, and shows your level on each subskill." width="820">
  </picture>
</p>

<p align="center"><sub>An illustrative session. Yours will follow the same shape on whatever you ask it to teach.</sub></p>

## What you get

**It starts from what you want to do.** The first question is never "what do you want to know?" It's what you want to be able to do with it: decide something, build something, pass something, explain it to your team. That one sentence becomes the final test, and it decides what gets taught and what gets cut.

**It fits in ten minutes.** A session is 5 to 10 minutes: a couple of reviews, one new idea, done. Each turn fits one phone screen, and you answer with a letter. Say "go deeper" when you have longer.

**Your level means something.** Each part of the topic has a level from 0 to 5, and moving up takes two good answers, one of them cold, on a question you haven't seen, after other things have come between. Every question has a "Not sure" option that costs nothing, so a lucky guess never passes for knowing.

**The wrong answers teach too.** Each wrong option is a mistake smart people really make. Pick one and Socrates tells you what that choice shows you believe, then comes back to it first next time.

**It comes back before you forget.** Once you know something, it returns for review after 1 day, then 3, 7, 21 and 60. Miss one and it drops a level. Ask "what's due?" and it lists your reviews across every topic. It never nags you; reviews run when you open a session.

**The numbers are checked.** When an idea has arithmetic in it, the tutor works from a small model that tests itself, so the worked example and the answer key agree.

**You leave with a cheat sheet.** Each topic keeps one short reference: the mental models by name, the terms, the key numbers with their year, and the mistakes you've already corrected.

## Visualize: the picture comes first

Say "show me" in a lesson, or use it without the tutor: *"visualize how a claim gets paid."*

<p align="center">
  <img src="assets/visualize.gif" alt="A flow diagram of a $1,200 medical bill. It is walked through one step at a time, then the deductible slider is moved and the plan's payment drops to zero." width="340">
</p>

Every picture follows the same order, and stops as soon as the idea is clear:

1. **See.** The whole picture at once, with the takeaway as its headline. Five seconds is enough to get the point.
2. **Walk.** The same picture one step at a time. Each step lights its part and dims the rest.
3. **Push.** A slider or two that changes the picture itself. If the real thing has a knob, that's the knob.
4. **Check.** An optional "test yourself", closed until you open it. Nothing is ever asked before you've been shown.

It picks the picture from the shape of the idea:

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/six-pictures-dark.png">
    <img src="assets/six-pictures-light.png" alt="One insurance claim drawn six ways. Flow: where a quantity goes. Process: who does what and where it fails. System: why it behaves that way. Cases: how look-alikes differ. Timeline: when and how long. Structure: what it is made of." width="820">
  </picture>
</p>

<p align="center"><sub>One insurance claim, six pictures. These are taken from the worked example that ships with the skill, <code>skills/visualize/assets/example.html</code>.</sub></p>

The numbers in a picture come from one small function with test cases, and the page refuses to draw if a case fails. A handsome picture of a wrong number is worse than no picture.

## Try it

| Say this | And this happens |
|---|---|
| "Teach me how Medicare Advantage Star Ratings turn into money." | A new course: your goal, a quick check of what you know, then the first idea. |
| "Quiz me on prior authorization." | Questions at your level, hardest gaps first. |
| "What's due?" | Your reviews across every topic, numbered. |
| "Show me." | A picture of the idea you're on. Say it again to walk it, then push it. |
| "Visualize the path a claim takes through a payer." | A picture, no tutoring. |
| "Simpler." / "Example." / "Just tell me." | What they say. |

## Install

**Claude Code.** In a terminal session, type:

```
/plugin install socrates --marketplace nicodeguyo/nico-tools
```

Answer `y` to add the marketplace. You get both skills.

<details>
<summary>On an older Claude Code, or if that line isn't recognized</summary>

```
/plugin marketplace add nicodeguyo/nico-tools
/plugin install socrates@nico-tools
```

</details>

**Claude app (claude.ai, desktop, mobile).** Download this repository, zip the `skills/socrates` folder and the `skills/visualize` folder separately, and upload each under **Customize → Skills**. Skills need **Code execution and file creation** turned on under **Settings → Capabilities**. Your phone uses the same account, so it picks both up.

**A work computer.** Either route works. Both skills are plain text you can read before installing, and neither needs anything personal on that machine.

## Fair questions

**Isn't this a quiz bot?** No. It teaches first, from a worked example, and asks afterwards. When you're wrong it doesn't hand you the answer; it asks a narrower question until you see the contradiction yourself, and explains outright only after two or three tries.

**Where is my progress kept?** In Claude's memory where that exists, in a `learning/` folder in Claude Code, and otherwise as a short block of text you paste back with "resume from:".

**Can I use it for work topics?** Yes, and that's what it was built for. Progress and public facts are saved as usual. Anything internal to your employer stays out of personal memory and is kept in your work folder, and examples are built from public sources or made-up data.

**What topics does it know?** Any. For some it has a head start: a *pack* holds a tested map of a subject, its common mistakes, checked models and sources. The first pack covers quality in value-based care. `skills/socrates/packs/README.md` shows how to write your own.

**I only wanted a quick answer.** Then you'll get one. Socrates only starts when you ask to be taught, quizzed or drilled.

<details>
<summary><b>What's inside</b></summary>

- `skills/socrates/` holds the tutor and its five-part method (Aim, Map, Teach, Test, Return), a five-word lens for mapping any system (Stocks, Loops, Delays, Levers, Traps), and the packs. The value-based care pack has checked models for Star Ratings timing, the Medicare Advantage bonus and rebate, shared savings in MSSP and the Controlling High Blood Pressure measure.
- `skills/visualize/` holds the picture rules, the six shapes, seven patterns for showing behaviour, a script that measures a page at phone width in light and dark (`scripts/check.js`), and the worked example.

</details>

## How it has done so far

The target: after a course, I can do the task I named at the start, in front of someone who can tell whether I got it right, and still do it a month later.

The first version of Socrates ran real tutoring tracks on value-based care quality, agent architecture and a maths topic. This version adds the checked models, the packs and Visualize. It has been tested piece by piece: the models pass their self-tests, and the example page passes the measuring script in light and dark at phone width. It has not yet been through a full live course. Expect rough edges and [tell me about them](https://github.com/nicodeguyo/nico-tools/issues).

The numbers in the value-based care pack were checked against public sources in December 2026. Program rules change every year, so the tutor is told to look up the current figure before teaching it.

## Credit

Socrates began from Jane Street's [socratic-tutor](https://github.com/janestreet/agent_skills) (MIT) and keeps its earned levels and its refusal to flatter. Visualize borrows ideas from Andrej Karpathy's notes on output formats, Cathryn Lavery's diagram-design and tt-a1i's archify, and from Donella Meadows' "Thinking in Systems" (2008).

## Get the next one

New tools go out first in my weekly email, Value Prompt, the short version of what's new in AI and healthcare. [Get it here](https://valueprompt.pages.dev/?utm_source=github&utm_medium=tool&utm_campaign=socrates).

## License

Free to use, change and share under the MIT license, in `LICENSE` at the root of this repository.
