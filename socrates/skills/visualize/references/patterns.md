# Behaviour patterns

Shapes describe how a picture is laid out. Patterns describe what the thing being explained does. When behaviour is the point, choose the pattern first; it tells you which shape to use and what the picture must contain. Use one pattern per picture.

The idea of choosing a behaviour pattern before a layout comes from Cathryn Lavery's diagram-design skill (MIT). These are written for general and health care use.

| The reader must understand | Pattern | Shape |
|---|---|---|
| Why two similar items got different outcomes | Paired trace | Cases |
| Why work piles up and waits | Queue and bottleneck | Process or System |
| How messy input becomes a record you can trust | Loose input to structured record | Flow |
| Where an item stands and what can happen next | Lifecycle | Process |
| How money or effort escapes a loop | Detour with a leak | System |
| How a starting amount becomes a final amount | Successive cuts | Flow |
| Which defence catches what, and what gets through | Layers with residual risk | Structure |

## Paired trace

Two items run through the same ordered rules and end differently.

- **Must show:** the same rules in the same order for both; a status in words for every rule (pass, fail, not reached), never color alone; a marker on the first rule where they differ; both final outcomes.
- **Budget:** exactly 2 traces, 3 to 8 rules.
- **Mistakes:** two separately ordered flows; dots without words; treating "skipped" and "not reached" as the same; highlighting every difference instead of the first.
- **In health care:** two claims, one denied; two patients, one in a quality measure's denominator; two prior authorization requests.

## Queue and bottleneck

Several sources feed one point with limited capacity.

- **Must show:** the separate sources; the queue with a count; the capacity as a rate with units ("8 an hour"); the single constrained step; what happens to work that doesn't get through (waits, expires, is dropped).
- **Budget:** 5 sources, one bottleneck, two outcomes.
- **Mistakes:** an even pipeline that hides the contention; capacity implied by box size; "high volume" with no number.
- **In health care:** prior authorization review, coding work queues, chart chase at year end, appeals.

## Loose input to structured record

Conversation, notes or documents are turned into fields.

- **Must show:** a short real excerpt of the source; the named step that transforms it; the finished record with labelled fields; a visible link from at least one phrase to the field it fills; any field left unknown, shown as unknown.
- **Budget:** 4 source snippets, 6 fields, 3 links.
- **Mistakes:** a sparkle between two boxes; fields with no source; certainty invented for a missing fact.
- **In health care:** chart abstraction for a quality measure, coding from a visit note, intake to a referral, an AI summary that has to be audited.

## Lifecycle

One item moves through states, with waiting, retries and dead ends.

- **Must show:** the happy path as one line; every other state placed off it; each transition labelled with what triggers it; terminal states marked as final; a way back from every recoverable failure.
- **Budget:** 8 states, 12 transitions.
- **Mistakes:** leaving out the waiting states, which is where the time goes; a failure state with no exit; states named for systems instead of status.
- **In health care:** a claim (sent, pended, denied, appealed, paid), a referral, an authorization, a care gap from open to closed.

## Detour with a leak

A main flow, a side loop that returns late, and a loss that never returns.

- **Must show:** the main pipe; the detour as a stock with an amount; the return, thinner and later; the leak; the loop that makes it worse over time; the delay.
- **Budget:** 4 stocks, 2 loops.
- **Mistakes:** showing only the recovered amount; no delay; a fix aimed at speed when the leak is the cost.
- **In health care:** denials and rework, readmissions, referral leakage, patients lost to follow-up.

## Successive cuts

A starting amount is reduced in a fixed order by different parties.

- **Must show:** the starting amount; each cut in order with its size and who takes it; the final amount; the fact that order matters.
- **Budget:** 4 cuts.
- **Mistakes:** showing only start and end; cuts drawn in the wrong order; percentages with no base.
- **In health care:** billed to allowed to patient share to paid; a benchmark to shared savings; a capitation payment after withholds.

## Layers with residual risk

Several defences in a row, none perfect.

- **Must show:** the risk entering; each layer and what it stops; what gets past each one; what remains at the end and what happens then.
- **Budget:** 5 layers, one risk.
- **Mistakes:** implying the last layer brings risk to zero; equal slabs with nothing passing through; counting audit as prevention.
- **In health care:** denial prevention (scheduling, registration, coding, scrubber, payer), medication safety, controls on an AI agent.
