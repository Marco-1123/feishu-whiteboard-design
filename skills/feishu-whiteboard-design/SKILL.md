---
name: feishu-whiteboard-design
metadata:
  version: "3.2.0"
description: >
  Mandatory design-orchestration layer for creating or beautifying editable Feishu/Lark
  whiteboards. Always use before native lark-whiteboard when the user asks to create a OnePage,
  report, review, dashboard, decision view, process, system map, research summary or any new visual
  board. Preserve source meaning, select a coherent visual system and composition, seal them into a
  verified native handoff, then use lark-whiteboard for rendering and Feishu writing. Do not use for
  export-only or raw-node inspection requests.
---

# Feishu Whiteboard Design Director

Turn complete source material into a sealed, auditable native-production handoff. This Skill is the
primary orchestrator; native `lark-whiteboard` is the production capability. Do not ask the user to
choose a template, palette or engine by default.

## Non-bypassable production path

Never enter native whiteboard creation directly. A creative board task is blocked until
`verify-native-handoff.mjs` prints `DESIGN_HANDOFF=verified`.

### 1. Materialize and inventory the complete source

Save the complete user material unchanged as `source-material.md`. Do not substitute a summary.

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

### 2. Prepare one sealed native handoff

Run:

```bash
node "$SKILL_DIR/scripts/prepare-native-production.mjs" \
  --source source-material.md \
  --brief semantic-brief.json \
  --output-dir whiteboard-production
```

This single production command validates the brief, selects the design system and composition,
compiles the contract, embeds the complete source, computes hashes and creates:

- `native-handoff.json`: authoritative, self-contained payload for native production;
- `native-handoff.md`: human-readable visual and composition directive;
- `design-contract.json`: design inspection artifact;
- `activation-receipt.txt`: cross-Agent audit marker.

Every style runs on a shared enterprise foundation adapted from Semi Design. For complex systems,
data-heavy reports or dense operational material, read
[semi-design-adaptation.md](references/semi-design-adaptation.md). Reuse the foundation's spacing,
type, semantic color and data encoding rules; do not copy web UI chrome.

Read [design-contract.md](references/design-contract.md) only when interpretation is necessary.
`native-handoff.json` is authoritative for production.

### 3. Verify before invoking native whiteboard

Run:

```bash
node "$SKILL_DIR/scripts/verify-native-handoff.mjs" \
  --handoff whiteboard-production/native-handoff.json
```

The log must contain all six activation lines:

```text
DESIGN_SKILL=active
DESIGN_HANDOFF=verified
DESIGN_STYLE=<style-id>
DESIGN_COMPOSITION=<archetype>
DESIGN_CONTRACT=<sha256>
DESIGN_HANDOFF_ID=<id>
```

Missing or mismatched output is a hard stop. Do not silently fall back to native defaults.

### 4. Produce with native whiteboard

Read [native-whiteboard-handoff.md](references/native-whiteboard-handoff.md), then read both
generated handoff files. Pass the complete `native-handoff.json` payload to the native workflow.
Native `lark-whiteboard` owns topology, coordinates, SVG/DSL/Mermaid route selection, editable node
generation, Feishu writing and live-board query. It does not own visual style selection after a
verified handoff exists.

Before any Feishu operation, run `check-lark-session.mjs` once. Never loop over login. One
logical write gets one idempotency token; a single transient retry must reuse it.

### 5. Evaluate and report the live board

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

The final response must report:

- design handoff ID;
- selected visual system;
- selected composition;
- contract fingerprint;
- live-board evaluation result.

If these fields are absent, do not claim the design Skill was used.

## Design boundaries

- Design may reorganize visual form, never source truth.
- Do not invent metrics, trends, denominators, status or relationships.
- Do not convert unequal information into equal cards.
- Do not force generic evidence, risk or action modules.
- Do not solve density by shrinking body text below the medium minimum.
- Do not generate SVG, DSL, Mermaid, OpenAPI nodes or coordinates in this Skill.
- Do not call the legacy structured whiteboard renderer.
- Do not deliver from local render alone; the live Feishu board is the product.
- Do not call native creative production before the verified activation receipt exists.
- Do not describe the linkage as successful merely because the final board resembles a style.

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
- `scripts/prepare-native-production.mjs`: only supported creative-production entry point.
- `scripts/verify-native-handoff.mjs`: hard gate before native production.
