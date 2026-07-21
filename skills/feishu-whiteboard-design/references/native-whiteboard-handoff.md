# Native Whiteboard Handoff

The design system and `lark-whiteboard` have separate ownership. Neither may silently absorb the
other's responsibilities.

## Design director owns

- style selection;
- palette roles;
- typography hierarchy;
- spacing and geometry language;
- density and composition bias;
- visual review criteria.
- component appearance and data-visualization semantics.

## Native lark-whiteboard owns

- complete content interpretation;
- information architecture and diagram choice;
- coordinates and canvas bounds;
- SVG, DSL, Mermaid or PlantUML route;
- editable shape generation;
- local render/check/fix loop;
- Feishu document creation, board writing and live-board verification.

## Handoff payload

Pass exactly two inputs:

1. The complete source material, unchanged and unabridged.
2. The generated `design-directive.md`.

Use this instruction:

> Create the complete editable Feishu whiteboard from the source material using the native
> lark-whiteboard workflow. Treat the attached design directive as visual guidance only. Preserve
> the source's important information and choose the most meaningful diagram topology. Do not force
> generic evidence/risk/action sections, do not reduce everything to equal cards, and do not ask the
> user to select a renderer or template. Render, inspect, correct, write to Feishu, query it back and
> inspect the live result. Candidate components in the directive are allowed only when their semantic
> prerequisites exist in the source.

## Conflict rule

Content truth and native medium constraints outrank aesthetics. The directive may change visual form,
never source meaning. If a visual rule would require information loss, expand or recompose the board.

If the directive and native route disagree on implementation, preserve the directive's semantic roles
and visual character while following the native route's technical constraints.
