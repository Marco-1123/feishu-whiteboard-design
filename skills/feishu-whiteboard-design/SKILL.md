---
name: feishu-whiteboard-design
description: >
  Create a complete visual design direction for editable Feishu/Lark whiteboards: automatically
  select a design system, then define semantic color, typography, spacing, grid, geometry,
  component language, data visualization, composition rhythm and visual quality gates. Use with the
  native lark-whiteboard Skill for polished OnePages, reports, dashboards, processes, roadmaps,
  comparisons, architecture maps and visual summaries. This Skill is the design director only; it
  does not summarize source material, choose the factual narrative, draw SVG or write the board.
---

# Feishu Whiteboard Design Director

Produce a visual design contract, then hand the complete source and that contract to native
`lark-whiteboard`. Style governs expression; source semantics govern structure.

## Workflow

### 1. Diagnose the communication job

Read the complete source. Infer:

- dominant job: report/review, decision, technical system, research, operations, vision or story;
- audience and formality;
- evidence density and data types;
- dominant relationships: comparison, time, flow, hierarchy, causality, status or spatial grouping.

Do not summarize or reorganize the source in this Skill.

### 2. Create a design intent

Read [style-profiles.md](references/style-profiles.md). Choose automatically unless the user names a
style. Use `auto` when confidence is uncertain; the selector has a safe work-report fallback.

```json
{
  "style": "auto",
  "job": "stage-review",
  "audience": "management",
  "tone": "formal",
  "density": "balanced",
  "composition": "auto",
  "signals": ["阶段复盘", "指标", "下一阶段规划"]
}
```

Validate the shape against `assets/design-intent.schema.json` conceptually, then run:

```bash
node "$SKILL_DIR/scripts/build-design-directive.mjs" \
  --input design-intent.json \
  --output design-directive.md
```

The output is a complete contract covering design DNA, semantic colors, typography, spacing, grid,
geometry, candidate components, data visualization, composition and quality gates.

### 3. Apply the system, not a template

Read only the references relevant to the task:

- Always: [foundations.md](references/foundations.md) and [quality-standard.md](references/quality-standard.md).
- Data or metrics: [data-visualization.md](references/data-visualization.md).
- Complex mixed content: [composition-system.md](references/composition-system.md).
- Diagram/component choice: [component-language.md](references/component-language.md).

Candidate components in the directive are conditional. Use a metric only for a measured value, a
trend only for ordered observations, a progress bar only with a denominator, and a variance bridge
only with start, signed contributors and end. Never invent data to satisfy a visual idea.

### 4. Hand production to native whiteboard

Read [native-whiteboard-handoff.md](references/native-whiteboard-handoff.md). Pass exactly:

1. the complete source material, unchanged and unabridged;
2. `design-directive.md`.

Native `lark-whiteboard` owns information architecture, topology, coordinates, rendering route,
editable node generation, Feishu writing and live-board inspection.

### 5. Art-direct the result

Inspect the queried Feishu image against the directive and [quality-standard.md](references/quality-standard.md).
Reject factual loss, text overflow, weak hierarchy, accidental holes, long vertical stacking,
meaningless color variation, repeated card grids or a closing region with insufficient visual mass.
Correct through the native whiteboard workflow without rewriting source truth.

## Non-negotiable boundaries

- Never summarize, drop, merge, rank or rewrite evidence to fit a design.
- Never generate SVG, DSL, Mermaid, OpenAPI nodes or coordinates in this Skill.
- Never force generic evidence/risk/action modules when the source does not require them.
- Never ask users to select engines, templates or palettes by default.
- Never treat a style as a fixed layout. A design system is a coherent set of choices, not a page mold.
- Never call the legacy structured whiteboard renderer. Use native `lark-whiteboard` for production.
- Preserve editable native shapes and obey every medium constraint from `lark-whiteboard`.

## System assets

- `assets/foundations.json`: medium, grid, spacing, type, density and accessibility primitives.
- `assets/styles.json`: eight complete visual systems and automatic-selection signals.
- `assets/components.json`: semantic component grammar and misuse constraints.
- `assets/design-intent.schema.json`: design-intent contract.
