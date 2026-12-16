---
name: visualize
description: Explains an idea as a picture the reader can see, walk through and push on. Picks the picture from the shape of the idea (a flow of money or quantity, a process, a feedback system, look-alike cases, a timeline, or a structure), takes every number from a checked model, and measures the result at phone width before handing it over. Use whenever someone asks how or why something works, says "show me", "visualize", "diagram this", "draw it", "map this out", "I don't get it", "make this easier to understand" or "give me intuition", wants a process map, flow diagram or system map, or when a written explanation has already failed once. Works for business, policy, health care, finance and technical topics.
---

# Visualize

Most explanations fail because they are in the wrong form. A timeline told in a paragraph, or a feedback loop told as a list, makes the reader draw the picture in their own head. This skill draws it for them.

A reader who says "show me" wants three things: to see the whole idea in a few seconds, to trust that it's right, and to be able to redraw it next week and explain it to someone else. Everything below serves one of those.

`assets/example.html` is a complete worked example: one insurance claim shown as all six kinds of picture. Read it before building your first page, and copy its structure.

## The order: See, Walk, Push, Check

Every visual follows this order. Stop at the rung the idea needs.

1. **See.** The whole picture, complete, before any interaction. Its headline states the takeaway as a sentence ("A denial is a detour with a leak"), so the reader has the conclusion even if they look for five seconds.
2. **Walk.** The same picture, one step at a time. Each step lights its part and dims the rest, with one or two sentences underneath.
3. **Push.** One or two controls that change the picture itself. If the real thing has a knob, that's the knob.
4. **Check.** An optional "Test yourself" at the bottom, closed by default, plus a one-line prompt to redraw the picture from memory.

Never put a question in front of the picture. Someone who asked to be shown something is not asking to be tested, and a gate punishes curiosity. Testing belongs to a tutor (see the end of this file).

A static picture with a good caption is a finished answer. Add Walk when there are steps or layers to separate, and Push when there is something to change. In a chat reply, See is usually enough: draw one picture inline, say what to look at, and offer the page in one line.

## First, the model

Before drawing, write down what is true: the inputs, the rule, the output, and two or three worked cases. When the idea has numbers and code can run, write the rule as one small function and run the cases. Every label, example and readout then comes from that function, and the page runs its cases on load and refuses to show anything if one fails.

A handsome picture of a wrong number is worse than no picture. For facts that change (rates, rules, dates, prices), look up the current value first and show the year. Mark made-up numbers as made up right where the reader meets them, not in a footnote.

## Pick the picture from the shape of the idea

| The reader needs to understand | Picture | Example |
|---|---|---|
| Where a quantity goes as it's split or cut | **Flow** | Where a $1,200 bill ends up |
| Who does what, in what order, and where it can fail | **Process** | The path a claim takes through a payer |
| Why a system behaves as it does over time | **System** | Why denials cost more than they look |
| How look-alike situations differ | **Cases** | Two $0 payments that mean opposite things |
| When things happen and how long they take | **Timeline** | A clean claim against a denied one |
| What something is made of | **Structure** | What's inside a remittance |

`references/shapes.md` gives each one its required parts, its budget and its usual mistakes. Read the section for the shape you choose.

When the point is behaviour (a queue backing up, two decisions diverging, messy input becoming a record), `references/patterns.md` names the pattern and what the picture must contain. Check it before drawing anything about rules, queues, handoffs or risk.

If a sentence or a three-column table says it as well, write that. Before building, say the plan in one line: the shape, and anything being left out.

## Rules that make a picture teach

**Delete.** A picture is finished when nothing more can be removed. Keep to about nine boxes and twelve arrows. Past that, split into an overview and a detail picture, and show both. The example's process map does this: nine boxes on top, the four checks underneath.

**One job per layer.** The picture shows structure or sequence. Steps say what happens at each part. Prose says why, and where the idea stops. Don't repeat one sentence across all three.

**One word per thing.** Use the same term in the headline, the labels, the steps and the caption, and prefer the reader's own word. Title each step with the exact label of the part it lights.

**Text and picture point at each other.** A term in the caption jumps to its part; tapping a part jumps to its step.

**Labels on the marks.** Name things where they are drawn. Use a legend only for an encoding that repeats across pictures.

**One visual vocabulary.** Decide once what each color means (in the example: plan blue, patient amber, provider plum, lost or denied red) and keep it in every picture of the set. When a domain pack supplies a vocabulary, use it. One or two accents per picture; if four things are highlighted, nothing is.

**One running case.** Carry the same concrete example through every picture in a set, with the same numbers.

**Works as a still.** Every fact has to survive a screenshot, because pictures end up in slides and documents. Nothing important appears only on hover or after a tap, and motion never carries meaning.

**Show the arithmetic once.** Recompute every derived number, and write the sum where the reader can check it.

**Say where it stops.** Note what varies in the real world and what the picture leaves out.

## Build and deliver

- **In a chat reply:** one inline picture using the session's visual tool, with a sentence on what to look at. Never ASCII art.
- **As a page:** one self-contained HTML file with inline SVG and no libraries, phone first, in light and dark. Publish it so it opens on a phone; in Claude Code, write the file and open it.
- **Where neither works:** a small worked example in plain text, three or four rows the reader can check by eye.

`references/drawing.md` has the mechanics: sizes, label budgets, arrows, color tokens and the page skeleton. Read it before writing SVG.

## Check before handing over

Run `node scripts/check.js <page.html> --views a,b,c`. It loads the page at phone width in both themes and fails on script errors, sideways scroll, text that is too small or outside its drawing, and overlapping labels. It warns when a drawing is over budget, and it saves a screenshot of every view.

Then open the screenshots and look. The script cannot tell whether the picture is clear. Check that the eye lands on the main path first, that nothing reads as broken, and that a stranger could say what it shows.

Report what happened in plain words: "automated checks passed and I looked at every view", or "automated checks passed; not visually reviewed", or "couldn't run the checks here". Never claim a look you didn't take.

If a visual fails on the reader's device, don't resend it. Drop to a simpler form and remember what works for them.

## After delivery

The reply must make sense without opening the page: the takeaway in one to three lines, what was assumed or made up, then the page. Offer one next step at most. Don't build the next rung unasked.

Keep material internal to someone's employer out of anything published. Use public rules and made-up data.

## With a tutor

When a tutoring skill such as `socrates` is running, it decides when to show and it asks the questions, in the chat. This skill supplies the picture: take the idea and the learner's sticking point, choose the shape, build from the tutor's model and pack vocabulary if it has them, and hand back the picture with its one-line takeaway. Leave "Test yourself" out of pages made for a tutor; keep the redraw prompt.
