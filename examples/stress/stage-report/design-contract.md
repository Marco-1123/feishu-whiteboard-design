# Feishu Whiteboard Production Contract

The JSON contract is authoritative. This summary is for human inspection only.

## Direction

- Style: Feishu Blue (feishu-blue, explicit)
- Archetype: stage-review
- Canvas: target 1.6:1, allowed 1.35-2.1:1
- Balance: Keep results and metrics above the fold; place drivers beside risks or actions. Avoid repeating the same fact in a metric, evidence row and action row.

## Region plan

- 1. **communication anchor**: statement-block, full, anchor; source refs: claim_result
- 2. **measured change**: trend-chart, full, primary; source refs: metric_skills, metric_weekly_active, metric_hours, metric_accuracy, metric_errors, metric_latency, metric_p0
- 3. **main argument structure**: roadmap, wide, primary; source refs: claim_driver, claim_h2, group_h2, group_drivers, group_capability
- 4. **supporting evidence**: evidence-table, wide, secondary; source refs: evidence_entry, evidence_automation, evidence_layers, evidence_capability
- 5. **risks and constraints**: risk-register, half, secondary; source refs: risk_metric, risk_freshness, risk_peak
- 6. **commitments and next moves**: action-plan, wide, secondary; source refs: action_july, action_august, action_september

## Integrity

- Required refs: claim_result, claim_driver, claim_h2, metric_skills, metric_weekly_active, metric_hours, metric_accuracy, metric_latency, metric_errors, metric_p0, evidence_entry, evidence_automation, evidence_layers, evidence_capability, risk_metric, risk_freshness, risk_peak, action_july, action_august, action_september, group_drivers, group_capability, group_h2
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
