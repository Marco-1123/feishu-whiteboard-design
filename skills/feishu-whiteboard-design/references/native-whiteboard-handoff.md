# Verified Native Whiteboard Handoff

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

Creative production receives one sealed artifact:

1. `whiteboard-production/native-handoff.json`.

It embeds the complete source material, semantic brief, design contract, hashes and activation
receipt. `native-handoff.md` is only the readable directive. Never replace the JSON handoff with an
informal prompt, a list of style adjectives or a screenshot.

Use this instruction:

> First verify native-handoff.json with the design Skill verifier. Create the complete editable
> Feishu whiteboard from its embedded source using the native lark-whiteboard workflow. Treat
> payload.designContract as authoritative. Do not use the native default style. Preserve every
> required semantic reference. Choose coordinates and rendering route inside the declared ratio,
> hierarchy, region plan and component grammar. Render, inspect, correct, write, query and evaluate
> the live result. Report the handoff ID, style, composition and contract fingerprint.

## Mandatory gate

Before reading the native creative workflow, run:

```bash
node "$SKILL_DIR/scripts/verify-native-handoff.mjs" \
  --handoff whiteboard-production/native-handoff.json
```

Proceed only when the output includes both `DESIGN_SKILL=active` and
`DESIGN_HANDOFF=verified`. A missing file, invalid hash or missing receipt blocks production.

The six activation lines must remain visible in execution logs. They are the cross-Agent proof that
the design system materially participated.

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

The native route may change topology or coordinates, but it may not replace the selected palette,
hierarchy, composition archetype or allowed component grammar with its own defaults.
