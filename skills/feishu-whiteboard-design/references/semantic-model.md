# Semantic Brief

The semantic brief is the loss-prevention layer between source material and visual design. It is
not a prose summary. It inventories source meaning with stable IDs so the final board can be audited.

## Required inventory

- `claims`: judgments, conclusions and decisions.
- `metrics`: measured values with label, value, unit and context.
- `evidence`: facts or observations that support a claim.
- `risks`: constraints, uncertainties and failure conditions.
- `actions`: commitments, owners, timing and next moves.
- `groups`: named collections such as capabilities, workstreams or option sets.
- `relationships`: sequence, causality, support, contrast, containment, dependency, progress,
  measurement, risk or enablement.

## Importance

- `critical`: the board fails its communication purpose without it.
- `high`: a primary conclusion, measure, constraint or action.
- `medium`: necessary context or supporting logic.
- `supporting`: detail that may be compacted into labels, notes or nested elements.

Critical, high and medium references become required coverage by default.

## Extraction rules

1. Preserve exact numbers, units, direction and comparison basis.
2. Keep uncertain statements marked as uncertain.
3. Do not merge two source items when the merge changes responsibility, time or meaning.
4. Do not invent a metric series, denominator, target, relationship or status.
5. Use short stable IDs. The native board must retain a traceable relationship to those IDs.

Validate against `assets/semantic-brief.schema.json`.
