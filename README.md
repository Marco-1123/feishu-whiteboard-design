# Feishu Whiteboard Design Director

A design-system Skill for editable Feishu/Lark whiteboards. It works with native
`lark-whiteboard` instead of replacing it:

- this Skill inventories source meaning, selects a visual system and compiles an auditable design
  contract;
- native `lark-whiteboard` decides topology, coordinates and rendering, then writes and verifies the
  live Feishu board.

The user supplies material and receives a board. Template, palette and engine choices remain
automatic unless the user explicitly asks for a specific direction.

## Production path

```text
complete source
    ↓
semantic-brief.json
    ↓
design-contract.json
    ↓
native lark-whiteboard
    ↓
live Feishu query and scored review
```

There is only one production entry point:

```bash
node skills/feishu-whiteboard-design/scripts/compile-design-contract.mjs \
  --input semantic-brief.json \
  --output design-contract.json \
  --markdown design-contract.md
```

Old prose directives, independent style selectors and legacy renderers are not part of production.

## What the system controls

1. **Information integrity** — stable source references prevent critical claims, metrics, evidence,
   risks and actions from disappearing.
2. **Design foundations** — typography, spacing, grid, geometry, accessibility and Feishu medium
   limits.
3. **Visual systems** — nine coherent systems with semantic color roles and data palettes;
   `semi-enterprise` is the default for general work reports. It combines Semi's enterprise foundations with the proven Feishu blue family.
4. **Composition grammar** — six semantic archetypes that organize a OnePage by relationships,
   instead of repeating fixed modules.
5. **Component language** — metrics, trends, comparisons, processes, evidence, risk and action forms.
6. **Production contract** — a machine-readable contract constrains the native renderer without
   forcing hand-written coordinates.
7. **Live quality gate** — the Feishu board, not the local SVG, is the final product.

See [Design System Architecture](docs/design-system-architecture.md).

## Install

```bash
npx skills add Marco-1123/feishu-whiteboard-design --skill feishu-whiteboard-design
```

Install and authenticate the official Feishu/Lark CLI Skills so native `lark-whiteboard` is
available.

## Connection behavior

The Skill checks the Lark session once per task. A verified session proceeds immediately. It never
loops over login. A real authorization failure stops once with a clear message. One logical write
uses one idempotency token; the only allowed transient retry reuses that token.

## Validate

```bash
npm test
npm run check
node skills/feishu-whiteboard-design/scripts/check-lark-session.mjs
```

The contract compiler and schemas are under
`skills/feishu-whiteboard-design/`; a complex reference case is under `examples/contracts/`.
