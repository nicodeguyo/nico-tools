# Validation

Identify the claim most likely to change the recommendation. Choose the smallest check that could actually refute it.

- State the baseline, unit, denominator, comparison group and one safeguard against shifting the burden. Include failures, human work and delayed costs. Do not drop hard cases just because they lack a successful outcome.
- Prefer independent observations, system records, executable tests or blinded human judgment. For code, exercise the changed behavior and a regression case. For physical or creative work, inspect the rendered artifact in context and separate measurable defects from taste. For predictive claims, reserve unseen examples and avoid leaking future information.
- Test a plausible counterexample. A replay estimates what might have happened. A simulation depends on its assumptions. Agreement between models is not independent ground truth. State what the evidence cannot establish.
- Before running a trial, define what supports adoption, what warrants a revision, and what should stop it. Include an inconclusive outcome if evidence is missing. Propose thresholds as assumptions when no approved threshold exists.
- Report observed results separately from hypotheses and projections. Preserve a reusable failing example when authorized. Never keep private source material in a shared evaluation set.

Example — Count spend on all attempts in the same cohort, then divide by distinct approved orders. Track approval rate and review minutes alongside cost. With zero approvals report spend and an undefined ratio.
