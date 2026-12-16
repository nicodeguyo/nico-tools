# Pack: quality in value-based care

Checked December 2026. Everything here comes from public rules and specifications. Figures marked **(yearly)** change by rule: look up the current value at the source in section 8 before teaching it, and say which year it is for.

Models: `vbc_quality_models.py` (run it to see PASS). Use its functions for every worked number, and its eight made-up members for the blood-pressure measure.

## 1. Scope and target tasks

How quality is defined, counted, checked, graded and paid across lines of business, and which steps AI can take over.

- **Explain a program.** Given any program (MA Stars, MSSP, Medicaid, commercial), explain how its measures are defined, calculated, abstracted and reported, and how the result turns into money.
- **Defend a roadmap.** Map the yearly workflow step by step and sort each step into human, AI-assisted or automated, in front of a skeptical VP of Quality.
- **Calculate a measure.** Compute a real measure (Controlling High Blood Pressure) from patient data and match a reference numerator and denominator.
- **Read the incentives.** Say what a rule change will make plans and providers do next.

## 2. Subskill tree

1. **Programs and money** — who writes, who checks, who grades, who pays, for each line of business.
2. **Measure anatomy** — eligible population, denominator, exclusions, numerator, time windows. Depends on nothing.
3. **Data sources and chart abstraction** — claims, supplemental data, medical record review, ECDS. Depends on 2.
4. **Reporting, audit and timelines** — the yearly calendar and the lag to payment. Depends on 1 and 3.
5. **Year-round gap closure** — how a care gap is found, worked and closed. Depends on 2 and 3.
6. **AI sorting** — human, assisted or automated, and why. Depends on 3, 4 and 5.
7. **Builder** — calculating a measure in code. Depends on 2.

## 3. Mental models

- **Writer, Checker, Grader.** NCQA writes most measures (HEDIS). A certified auditor checks the plan's numbers. The payer grades: CMS for MA Stars and MSSP, the state for Medicaid, NCQA and employers for commercial, CMS for marketplace plans.
- **Same report card, different wallets.** One measure set feeds several programs, and each pays differently.
- **Measure, rate, pay: one year apart each.** Care in year Y is rated in October of Y+1 as the "Y+2 Star Ratings" and paid in Y+3. `stars_timeline()`.
- **A curve, not a bar (MA Stars).** Cut points are recalculated each year from how all plans performed, so a plan can't know the 4-star line in advance.
- **Three doors (MSSP).** Meet the quality standard: full sharing rate. Miss it but meet the alternative standard: rate scaled by quality score. Meet neither: no shared savings. `mssp_shared_savings()`.
- **Earn back what's held (Medicaid).** Many states withhold part of the capitation payment and return it for hitting targets written into the contract. Details differ by state.
- **Reputation, not a check (commercial).** NCQA Health Plan Ratings and accreditation help win employer business; pay-for-performance sits downstream in provider contracts.
- **Follow the storefront (marketplace).** Plans sold on the ACA exchanges are rated by CMS's Quality Rating System, not by NCQA.
- **Count, Check, Ship.** January to May: count and chase charts. Spring: audit. Mid-June: submit. October: ratings.
- **Missing means failed.** In a measure like blood-pressure control, no documented result counts as not controlled.

## 4. Glossary

- **HEDIS** — NCQA's measure set for health plans.
- **Measurement year (MY)** — the calendar year the care happened in.
- **Eligible population / denominator** — who the measure counts. **Numerator** — who met it.
- **Exclusion** — a member removed from the denominator for a defined reason (hospice, for example).
- **Continuous enrollment** — the member must have been covered long enough for the plan to be accountable.
- **Administrative method** — computed from claims and other electronic data only.
- **Hybrid method** — claims plus a sample of medical records reviewed by hand.
- **ECDS** — electronic clinical data systems reporting: clinical data without the hand-pulled sample. NCQA is moving measures to it.
- **Supplemental data** — non-claims data a plan may add if it passes audit rules.
- **Medical record review validation (MRRV)** — the auditor's re-check of abstracted charts.
- **Primary source verification** — proving a data point against the original record.
- **Cut point** — the score a measure needs for a given number of stars.
- **QBP** — quality bonus payment, the benchmark increase for MA plans at 4 stars or more.
- **Rebate** — the share of (benchmark − bid) a plan keeps and must spend on extra benefits.
- **APP Plus** — the measure set MSSP ACOs report on.
- **Withhold** — money held back from a payment until targets are met.

## 5. Misconceptions

| Wrong belief | Why it's tempting | Correction |
|---|---|---|
| This year's care pays next year | Most bonuses work that way | MA Stars money arrives in MY+3 |
| A plan can lock in 4 stars by hitting a known rate | Targets are usually fixed | Cut points are set after results come in |
| NCQA grades every program | NCQA writes the measures | The payer grades; NCQA writes |
| NCQA rates ACA marketplace plans | NCQA rates commercial plans | CMS's Quality Rating System does |
| CMS sets Medicaid withhold targets | CMS oversees Medicaid | The state sets them in its contract |
| A missing result is simply left out | "No data" sounds neutral | It counts as a miss |
| The first or the average reading counts | Averages feel fair | The most recent valid reading counts; same-day readings use the lowest systolic and lowest diastolic |
| Anyone with a hypertension diagnosis is in | One diagnosis seems enough | Two dated visits in the window, in the age band, enrolled, not excluded |
| The rebate share steps up at 4 stars | The bonus does | The rebate steps at 3.5 (65%) and 4.5 (70%); the benchmark bonus starts at 4 |
| Automate whatever the model gets right | Accuracy looks like the test | Also ask: can it be verified against a source, can an error be undone, will it survive audit |

**AI sorting rule of five.** For each step ask: who is accountable, what an error costs, can the output be verified against a primary source, can it be reversed, and does it leave audit evidence.

## 6. Systems map (MA Stars)

- **Stocks.** Open care gaps; documented results; the plan's star rating; rebate dollars.
- **Loops.**
  - (R) higher stars → bonus and bigger rebate → richer benefits → more members → more revenue to spend on quality → higher stars
  - (B) more plans improve → cut points rise → the same score earns fewer stars
- **Delays.** About three years from care to payment; chart chase and audit finish months after the year ends; cut points appear after the year is over.
- **Levers.** Weak: chase more charts. Stronger: get results documented at the visit so nothing needs chasing. Strongest: what the contract pays for.
- **Traps.** Gaming the metric (documenting to the threshold); chasing the wrong goal (the reading, not the blood pressure); shifting the burden (year-end chart chase standing in for year-round care); success to the successful (bonus money funds the next win).

Sketch-and-predict prompts: "CMS triples the weight of two outcome measures. What do plans do in the next 90 days, and when does it show in payment?" "Most plans improve by two points on a measure. What happens to a plan that held steady?"

## 7. Visual vocabulary and running case

Use these in every picture for this domain, so what the learner sees in one lesson carries to the next.

- **Plan or payer:** blue. **Patient:** amber. **Provider:** plum. **Missed, denied or lost:** red.
- **Rule-makers and graders** (NCQA, CMS, the state, the auditor): the neutral ink color, drawn as outlined boxes.
- **Money** is a band or pipe whose width is the amount. **Time** is a ruler with real proportions.

**Running case: Maria.** Made up. Maria is 67, has hypertension, and is in a Medicare Advantage plan. She saw her doctor twice in 2025 with the diagnosis recorded. In 2026 her blood pressure was 128/80 in March and 146/88 in November. Carry her through the course:

- *Measure anatomy:* is she in the denominator, and which reading counts? (She is, and the November reading does: not controlled.)
- *Chart abstraction:* where would an abstractor find the November reading, and what if it's only in a scanned note?
- *Timeline:* her 2026 result is rated in October 2027 and paid in 2029.
- *Gap closure:* what would have had to happen before December 31?
- *AI sorting:* which of those steps could a model do, and what would the auditor need to see?

Which picture fits which subskill: programs and money is a **Structure** (writer, checker, grader) and a **Flow** (benchmark to bonus); measure anatomy is a **Flow** (population cut down to the numerator) and a **paired trace** (two patients, one in and one out); reporting and timelines is a **Timeline**; gap closure is a **Process**; Stars incentives are a **System**.

## 8. Sources and numbers to re-check

**Sources**

- NCQA HEDIS measures and yearly "what's new" notes: https://www.ncqa.org/hedis/
- CBP measure summary (plain language): https://www.hopkinsmedicine.org/johns-hopkins-health-plans/providers-physicians/health-care-performance-measures/hedis/controlling-high-bp
- eCQM version of the BP measure with published logic (CMS165): https://ecqi.healthit.gov/
- CMS Star Ratings fact sheet (2027): https://www.cms.gov/newsroom/fact-sheets/2027-medicare-advantage-part-d-star-ratings
- MedPAC Medicare Advantage Payment Basics: https://www.medpac.gov/document-type/payment-basic/
- KFF on the quality bonus program: https://www.kff.org/medicare/issue-brief/medicare-advantage-quality-bonus-payments/
- MSSP quality standard, 42 CFR 425.512: https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-425/subpart-F/section-425.512
- MSSP quality guidance and the yearly 40th-percentile score: https://www.cms.gov/medicare/medicare-fee-for-service-payment/sharedsavingsprogram/quality-measures-standards.html

**Numbers, with their year**

- MA benchmark bonus: 5 points at 4+ stars; 10 in double-bonus counties; 3.5 for new or low-enrollment plans. Statutory.
- MA rebate share: 50% below 3.5 stars, 65% at 3.5–4, 70% at 4.5+. Statutory.
- 2027 Star Ratings: published October 8, 2026; drive 2028 bonus payments. **(yearly)**
- Star measure list and weights change every year; the 2027 ratings added two Part D measures and raised two outcome weights from 1 to 3. **(yearly)**
- MSSP quality standard for PY2025–2026: 40th percentile of MIPS Quality category scores, on the APP Plus set; reported as a score of 73.85 for PY2026 (76.70 for PY2025). **(yearly — confirm on the CMS page)**
- MSSP alternative standard: 10th percentile on at least one outcome measure in the set. The health equity adjustment is removed from PY2026. **(yearly)**
- CBP: ages 18–85; two hypertension visits between January 1 of the prior year and June 30 of the MY; controlled is below 140/90. Check the current year's exclusions, which readings count, and whether the hybrid method still applies, since NCQA is moving measures to ECDS. **(yearly)**
- HEDIS submission is in mid-June after the measurement year; confirm the date. **(yearly)**
- Medicaid: no national figure. Look up the state contract.

`cbp_member()` is a teaching version. For the builder task, the reference is the published measure logic, not this file.
