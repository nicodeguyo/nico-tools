# The six shapes

Each shape answers one kind of question. For each: what must be in the picture, how much it can hold, the mistakes that ruin it, and what Walk and Push usually are. The worked example in `assets/example.html` has one of each.

Budgets are ceilings for one picture. Past them, split into overview and detail.

## Flow — where a quantity goes

Use when an amount is split, cut or merged as it moves through stages: money, patients, claims, hours.

- **Must have:** bands whose width is the amount, on one scale; the amount written on every band; stages in reading order, top to bottom on a phone; each destination named by who ends up with it.
- **Budget:** 3 stages, 8 bands, 12 ribbons.
- **Mistakes:** widths that aren't to scale; a band with no number; colors by stage instead of by owner; crossing ribbons that could be reordered away; a total that doesn't add up.
- **Walk:** one stage at a time, in order. **Push:** the inputs that change the split.
- **Narrow bands:** drop the label on a band too thin to hold it, and list every amount in rows under the picture so nothing is lost.

## Process — who does what, in what order

Use for steps, handoffs and decisions, and above all for where things fail and what comes back.

- **Must have:** a lane per actor when more than one acts; the normal path as one straight line; every exit from that path drawn and named (rejected, denied, returned); arrows labelled unless source and target make the meaning obvious.
- **Budget:** 9 boxes, 12 arrows, 5 lanes.
- **Mistakes:** drawing only the happy path; a ring for a cycle (use a row with a return arrow); every box the same weight; arrows that pass behind boxes; a step named after a department instead of what happens.
- **Walk:** follow one item down the path. **Push:** choose what's wrong with the item and light the path it takes.
- **Too many steps:** collapse a run of similar steps into one box and draw them in a detail picture below.

## System — why it behaves that way

Use when parts feed back on each other and the behaviour over time is the point: incentives, backlogs, leaks, growth.

- **Must have:** the one or two stocks that matter, as boxes with amounts; flows as pipes, width to scale; at least one loop drawn as a loop and named in plain words; every delay marked with its length; the leak, if there is one.
- **Budget:** 4 stocks, 5 pipes, 2 loops.
- **Mistakes:** a tidy cause-and-effect chain with no loop; a loop with no delay; pipes all one width; a map so complete that nothing stands out; presenting the map as proof.
- **Walk:** main flow, then detour, then leak, then loop. **Push:** the rates, plus two or three named scenarios to compare.
- **Always add:** where to intervene, weakest to strongest (tune a number, change a rule or what people can see, change the goal), and one prediction the map makes that could turn out wrong.

Five words cover it: **Stocks, Loops, Delays, Levers, Traps.** The traps worth checking: gaming the metric, chasing the wrong goal, shifting the burden to a quick fix, success to the successful.

## Cases — how look-alikes differ

Use when the reader confuses two or more situations, or needs the edge case.

- **Must have:** the same small picture repeated on one scale; exactly one thing changed per case, named in its title; the result written as numbers under each; a line saying what to notice.
- **Budget:** 4 cases, 2 columns on a phone.
- **Mistakes:** changing two things at once; different scales; cases that differ only in size; no stated lesson.
- **Add a paired trace** when two cases reach different outcomes under the same rules: see `patterns.md`.

## Timeline — when, and how long

Use when duration, order or lag is the point.

- **Must have:** one ruler with real proportions; events as marks on it; alternatives on parallel rows of the same ruler; the gap that matters labelled with its length.
- **Budget:** 3 rows, 6 events per row.
- **Mistakes:** evenly spaced events that hide real gaps; a separate axis per row; calendar dates when elapsed time is what matters; labels that collide at the crowded end.
- **Color:** use the vocabulary for who is holding things up during each stretch.

## Structure — what it's made of

Use for parts and wholes, containment, hierarchy and the anatomy of a document or record.

- **Must have:** containment drawn as boxes inside boxes, or a tree for pure hierarchy; each level named; real content at the innermost level, not placeholders.
- **Budget:** 3 levels of nesting, 8 leaves, tree depth 4.
- **Mistakes:** an org chart for something that isn't a hierarchy; nesting so deep the text shrinks; boxes named only with jargon; arrows in a picture about containment.
- **Tie it to the running case:** show the actual record for the example in the other pictures.

## When none fits

- **Real numbers over categories or time:** a chart, with the chart tool.
- **A real object or place:** a real image, with image search.
- **Two things traded off against each other:** a simple two-axis plot with one point per option.
- **Nothing spatial about it:** write the sentence.
