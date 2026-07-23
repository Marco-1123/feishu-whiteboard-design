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

Pass exactly three inputs:

1. The complete source material, unchanged and unabridged.
2. `semantic-brief.json`.
3. `design-contract.json`.

The JSON design contract is authoritative. Do not replace it with an informal prompt or a list of
style adjectives.

Use this instruction:

> Create the complete editable Feishu whiteboard from the source material using the native
> lark-whiteboard workflow. Treat design-contract.json as the authoritative visual and composition
> contract. Preserve every required semantic reference. Choose coordinates and the native rendering
> route, but remain inside the declared aspect ratio, hierarchy, region plan and component grammar.
> Render, inspect, correct, write to Feishu, query it back and evaluate the live result.

## Connection and write policy

1. Run `scripts/check-lark-session.mjs` once per task.
2. Treat `verified: true` as authenticated. Do not start another login because a token is refreshing.
3. Never loop over `auth login`.
4. On authorization failure, stop after the single check and report it.
5. Generate one idempotency token for one logical write. A transient write may retry once using the
   same token.

## Conflict rule

Content truth and native medium constraints outrank aesthetics. The contract may change visual form,
never source meaning. If a visual rule would require information loss, recompose or widen the board
inside the allowed aspect-ratio range.

If the contract and native route disagree on implementation, preserve the contract's semantic roles
and visual character while following the native route's technical constraints.
