# Socrates

Two skills for learning something properly.

- **Socrates** is a tutor for any topic. It starts from what you want to be able to do, finds out what you already know, teaches in 5 to 10 minute sessions, and only raises your level when you've earned it. It keeps your progress and brings ideas back for review at widening intervals.
- **Visualize** explains an idea as a picture. It picks the picture from the shape of the idea (a flow, a process, a feedback system, look-alike cases, a timeline or a structure), shows the whole thing first, then lets you walk through it and push on it. Every number comes from a small model that checks itself.

Socrates uses Visualize when a picture would help. You can also use Visualize by itself: "visualize how shared savings works".

## Install

In Claude Code:

```
/plugin marketplace add nicodeguyo/nico-tools
/plugin install socrates@nico-tools
```

In the Claude app, zip either folder under `skills/` and add it as a skill.

## Use

- "Teach me how Medicare Advantage Star Ratings turn into money."
- "Quiz me on prior authorization."
- "What's due?" picks up your reviews across every topic.
- "Show me" at any point in a lesson gets a picture.
- "Visualize the path a claim takes through a payer."

## What's inside

- `skills/socrates/` — the tutor, a five-word systems lens (Stocks, Loops, Delays, Levers, Traps), and domain packs. The first pack covers quality in value-based care, with checked models for Star Ratings timing, MA bonus and rebate, MSSP shared savings and the Controlling High Blood Pressure measure. `packs/README.md` shows how to add your own.
- `skills/visualize/` — the picture rules, the six shapes, seven behaviour patterns, a measuring script (`scripts/check.js`) and a worked example (`assets/example.html`) that follows one insurance claim through all six pictures.

## How it has done so far

The first version of Socrates ran real tutoring tracks on value-based care quality, agent architecture and a maths topic. This version adds the checked models, the packs and Visualize. It has been tested piece by piece (the models pass their self-tests and the example page passes the measuring script in light and dark at phone width) but has not yet been through a full live course. Expect rough edges and tell me about them.

The numbers in the value-based care pack were checked against public sources in December 2026. Program rules change every year, so the tutor is told to look up the current figure before teaching it.

## Credits

Socrates began from Jane Street's socratic-tutor (MIT). Visualize borrows ideas from Andrej Karpathy's notes on output formats, Cathryn Lavery's diagram-design and tt-a1i's archify, and from Donella Meadows' Thinking in Systems.
