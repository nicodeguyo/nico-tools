# Packs

A pack is a head start for one domain: ground that has already been checked, so a course doesn't begin from memory. Read the matching pack before the Map step. A pack never replaces the diagnostic, and its numbers still get checked against the current year's source before they are taught.

## Packs in this folder

- `vbc-quality.md` — quality in value-based care: HEDIS measure anatomy, chart abstraction, MA Stars, MSSP, Medicaid, commercial, and what AI can and can't take over. Models: `vbc_quality_models.py`.

## Adding a pack

One markdown file, these eight headings, as short as will do the job:

1. **Scope and target tasks** — what the pack covers and 3–4 things a learner might want to be able to do.
2. **Subskill tree** — 4–8 subskills in dependency order.
3. **Mental models** — a short name and one line each.
4. **Glossary** — terms in plain words.
5. **Misconceptions** — the wrong belief, why smart people hold it, the correction. These become distractors.
6. **Systems map** — Stocks, Loops, Delays, Levers, Traps (skip if the topic isn't a system).
7. **Visual vocabulary and running case** — what each color means in every picture for this domain, and one made-up example to carry through the whole course.
8. **Sources and numbers to re-check** — primary sources with links, and every figure that changes yearly, stamped with its year.

Add a `<pack>_models.py` beside it when the domain has rules that can be run. Each model is a small pure function with a self-test at the bottom (`python <file>` prints PASS). Use public rules and made-up data only; nothing internal to an employer goes in a pack.

Good next packs for health care: claims adjudication, revenue cycle, risk adjustment, clinical decision support.
