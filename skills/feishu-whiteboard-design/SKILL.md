---
name: feishu-whiteboard-design
metadata:
  version: "3.1.0"
description: >
  Direct the visual design of editable Feishu/Lark whiteboards. Analyze source semantics without
  dropping information, automatically select a coherent design system and composition archetype,
  compile a machine-readable design contract, then hand production to native lark-whiteboard.
  Use for OnePages, reports, reviews, dashboards, decisions, processes, system maps, research and
  complex visual summaries. This Skill controls design and quality; native lark-whiteboard controls
  rendering and Feishu writing.
---

# Feishu Whiteboard Design Director

Turn complete source material into an auditable visual contract. Do not ask the user to choose a
template, palette or engine by default.

## Required workflow

### 1. Inventory source meaning

Read [design-constitution.md](references/design-constitution.md) and
[semantic-model.md](references/semantic-model.md).

Create `semantic-brief.json` from the complete source:

- communication job, audience and purpose;
- claims, metrics, evidence, risks, actions and semantic groups;
- explicit relationships between those items;
- stable IDs, importance and source references.

This is not a prose summary. Preserve exact values, units, uncertainty, responsibility and timing.
Critical, high and medium items are required coverage.

Validate conceptually against `assets/semantic-brief.schema.json`.

### 2. Compile the design contract

Run:

```bash
node "$SKILL_DIR/scripts/compile-design-contract.mjs" \
  --input semantic-brief.json \
  --output design-contract.json \
  --markdown design-contract.md
```

The compiler automatically selects:

- one of nine complete visual systems;
- a semantic composition archetype;
- page aspect-ratio bounds and spatial balance;
- visual hierarchy and two to eight content-shaped regions;
- allowed component grammar and data encodings;
- content-integrity coverage and quality gates.

Every style runs on a shared enterprise foundation adapted from Semi Design. For complex systems,
data-heavy reports or dense operational material, read
[semi-design-adaptation.md](references/semi-design-adaptation.md). Reuse the foundation's spacing,
type, semantic color and data encoding rules; do not copy web UI chrome.

Read [design-contract.md](references/design-contract.md) only when the contract needs interpretation.
The JSON contract is authoritative.

### 3. Produce with native whiteboard

Read [native-whiteboard-handoff.md](references/native-whiteboard-handoff.md). Pass exactly:

1. the complete source material;
2. `semantic-brief.json`;
3. `design-contract.json`.

Native `lark-whiteboard` owns topology, coordinates, SVG/DSL/Mermaid route selection, editable node
generation, Feishu writing and live-board query.

Before any Feishu operation, run `scripts/check-lark-session.mjs` once. Never loop over login. One
logical write gets one idempotency token; a single transient retry must reuse it.

### 4. Evaluate the live board

Query the board image from Feishu, then use
[evaluation-governance.md](references/evaluation-governance.md) and
`assets/evaluation-rubric.json`.

Reject the board when:

- required source references are missing;
- text overflows, clips, collides or overlaps;
- the canvas drifts outside the contract aspect ratio;
- mechanical stacking, accidental holes or a weak closing strip damages composition;
- color changes without semantic meaning;
- the live board was not visually inspected.

The passing score is 82, and every gated dimension must pass.

## Design boundaries

- Design may reorganize visual form, never source truth.
- Do not invent metrics, trends, denominators, status or relationships.
- Do not convert unequal information into equal cards.
- Do not force generic evidence, risk or action modules.
- Do not solve density by shrinking body text below the medium minimum.
- Do not generate SVG, DSL, Mermaid, OpenAPI nodes or coordinates in this Skill.
- Do not call the legacy structured whiteboard renderer.
- Do not deliver from local render alone; the live Feishu board is the product.

## Progressive references

- Always: [design-constitution.md](references/design-constitution.md),
  [semantic-model.md](references/semantic-model.md),
  [native-whiteboard-handoff.md](references/native-whiteboard-handoff.md).
- Data-heavy source: [data-visualization.md](references/data-visualization.md).
- Complex composition: [composition-system.md](references/composition-system.md).
- Component choice: [component-language.md](references/component-language.md).
- Style details: [style-profiles.md](references/style-profiles.md).
- Semi enterprise foundation: [semi-design-adaptation.md](references/semi-design-adaptation.md).
- Quality review: [evaluation-governance.md](references/evaluation-governance.md).

## System assets

- `assets/semantic-brief.schema.json`: loss-prevention semantic inventory.
- `assets/design-contract.schema.json`: machine-readable production contract.
- `assets/composition-archetypes.json`: semantic composition strategies.
- `assets/foundations.json`: medium, type, grid, spacing and accessibility primitives.
- `assets/semi-foundation.json`: ByteDance Semi Design tokens adapted for whiteboard use.
- `assets/styles.json`: nine automatic visual systems, with `semi-enterprise` as the safe default.
- `assets/components.json`: semantic component grammar.
- `assets/evaluation-rubric.json`: weighted review and fatal failures.
