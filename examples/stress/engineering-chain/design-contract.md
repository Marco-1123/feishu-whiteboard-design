# Feishu Whiteboard Production Contract

The JSON contract is authoritative. This summary is for human inspection only.

## Direction

- Style: Linear Command (linear-command, explicit)
- Archetype: system-map
- Canvas: target 1.6:1, allowed 1.35-2.1:1
- Balance: The topology occupies the main field; outcomes, interfaces and maturity signals sit in compact edge regions.

## Region plan

- 1. **communication anchor**: statement-block, full, anchor; source refs: claim_architecture
- 2. **progress and targets**: progress-group, full, primary; source refs: metric_volume, metric_success, metric_latency, metric_cache, metric_retry, metric_budget
- 3. **capability topology**: capability-map, wide, primary; source refs: claim_governance, group_runtime, group_guardrails
- 4. **supporting evidence**: evidence-table, wide, secondary; source refs: evidence_ingress, evidence_orchestration, evidence_query, evidence_analysis, evidence_delivery, evidence_knowledge
- 5. **risks and constraints**: risk-register, half, secondary; source refs: risk_schema, risk_permission, risk_burst
- 6. **commitments and next moves**: action-plan, wide, secondary; source refs: action_contract, action_breaker, action_slo, action_knowledge

## Integrity

- Required refs: claim_architecture, claim_governance, metric_volume, metric_success, metric_latency, metric_cache, metric_retry, metric_budget, evidence_ingress, evidence_orchestration, evidence_query, evidence_analysis, evidence_knowledge, evidence_delivery, risk_schema, risk_permission, risk_burst, action_contract, action_breaker, action_slo, action_knowledge, group_runtime, group_guardrails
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
