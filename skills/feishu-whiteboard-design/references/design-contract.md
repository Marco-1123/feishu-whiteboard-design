# Design Contract

The JSON design contract is the authoritative handoff to native `lark-whiteboard`. Markdown is only
a human-readable companion.

## What it controls

- selected design system and semantic color roles;
- page archetype and allowed aspect-ratio range;
- visual anchor and information hierarchy;
- two to eight major regions;
- region role, component grammar, semantic source references and relative span;
- permitted data encodings;
- content-integrity coverage;
- production quality gates and connection policy.

## What it does not control

- exact node coordinates;
- final line breaks;
- diagram route selection;
- Feishu API payload construction.

Those remain native whiteboard responsibilities, but the rendered result must satisfy the contract.

## Composition archetypes

- `editorial-dashboard`: judgment, metrics and evidence in a balanced reporting field.
- `stage-review`: results, change drivers and next-stage priorities.
- `process-story`: a directional route with attached evidence, ownership and risks.
- `decision-comparison`: criteria, alternatives, recommendation and embedded tradeoffs.
- `system-map`: capabilities, layers and interfaces as topology.
- `evidence-landscape`: claims and evidence as an editorial argument field.

Archetypes are composition strategies, not fixed templates.

## Required behavior

- Keep the communication anchor visible at first glance.
- Use both axes and vary span by information weight.
- Do not generate an empty region to complete a grid.
- Do not stretch a short item into a full-width bar.
- Do not create generic evidence, risk or action regions when the source does not contain them.
- Do not repeat the same source reference in multiple regions unless the second appearance adds a
  different visual function.

Validate against `assets/design-contract.schema.json`.
