# Feishu Whiteboard Production Contract

The JSON contract is authoritative. This summary is for human inspection only.

## Direction

- Style: Feishu Blue (feishu-blue, high)
- Archetype: stage-review
- Canvas: target 1.78:1, allowed 1.35-2.1:1
- Balance: Keep results and metrics above the fold; place drivers beside risks or actions. Avoid repeating the same fact in a metric, evidence row and action row.

## Region plan

- 1. **communication anchor**: statement-block, full, anchor; source refs: claim_main
- 2. **measured change**: trend-chart, wide, primary; source refs: metric_progress, metric_efficiency, metric_weekly
- 3. **main argument structure**: roadmap, wide, primary; source refs: claim_driver, group_drivers
- 4. **supporting evidence**: evidence-table, half, secondary; source refs: evidence_coverage, evidence_quality
- 5. **risks and constraints**: risk-register, half, secondary; source refs: risk_metric, risk_permission
- 6. **commitments and next moves**: action-plan, wide, secondary; source refs: action_dictionary, action_scale

## Integrity

- Required refs: claim_main, claim_driver, metric_progress, metric_efficiency, metric_weekly, evidence_coverage, evidence_quality, risk_metric, risk_permission, action_dictionary, action_scale, group_drivers
- Uncovered refs: none
- Policy: Preserve every required reference. Recompose, nest or widen before omitting information. Supporting references may be compacted but never fabricated.

## Production gates

- All critical, high and medium source references are covered
- Canvas aspect ratio stays between 1.35 and 2.10
- No text overflow, clipping, rule collision or unintended overlap
- No accidental empty structural hole or narrow closing strip
- Peer elements share baselines, spacing and color semantics
- Metrics retain label, value, unit and context
- Visual grammar matches the declared semantic relationship
- Body text remains at least 16px
- Live Feishu image is queried and visually inspected after writing
