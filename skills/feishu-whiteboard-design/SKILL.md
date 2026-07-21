---
name: feishu-whiteboard-design
description: >
  Direct the visual design of editable Feishu/Lark whiteboards, including automatic style selection,
  restrained color systems, typography hierarchy, spacing, geometry and composition guidance. Use
  together with the native lark-whiteboard Skill whenever a whiteboard, OnePage, infographic,
  dashboard, process, comparison, roadmap or visual report should look polished and consistent.
  This Skill does not summarize source material or draw the board itself; lark-whiteboard remains
  responsible for content interpretation, diagram construction, Feishu writing and final inspection.
---

# Feishu Whiteboard Design Director

Act as the design director, then hand production to the native `lark-whiteboard` Skill. Never replace
its content reasoning or rendering workflow.

## Workflow

1. Read the complete source material without shortening it.
2. Infer the audience, formality, information density and dominant visual relationship. Do not ask the
   user to choose unless they explicitly want control.
3. Read [style-library.md](references/style-library.md) and select one style. Default to
   `feishu-blue` for ordinary work reports. Honour an explicitly named style.
4. Create `design-intent.json` with only visual decisions:

```json
{
  "style": "feishu-blue",
  "density": "balanced",
  "composition": "auto",
  "audience": "management",
  "tone": "formal"
}
```

5. Expand it into a deterministic visual directive:

```bash
node "$SKILL_DIR/scripts/build-design-directive.mjs" \
  --input design-intent.json \
  --output design-directive.md
```

6. Read [native-whiteboard-handoff.md](references/native-whiteboard-handoff.md), then invoke the
   native `lark-whiteboard` Skill with both the **complete source material** and
   `design-directive.md`. The native Skill owns the narrative structure, diagram type, coordinates,
   SVG/DSL/Mermaid route, writing and Feishu-side verification.
7. Inspect the live Feishu board. Reject text overflow, clipping, accidental overlap, weak hierarchy,
   unbalanced whitespace, repeated card grids or a needlessly long canvas. Correct through the native
   whiteboard workflow without changing factual content.

## Boundaries

- Never summarize, drop, merge, rank or rewrite evidence merely to fit a design.
- Never generate SVG, DSL, Mermaid, OpenAPI nodes or coordinates in this Skill.
- Never force fixed semantic modules such as evidence/risk/action when the material does not need them.
- Never treat a style as a rigid page template. Style controls visual language; content controls
  topology and spatial composition.
- Never ask the user to choose versions, engines, palettes or templates by default.
- Never call an older structured whiteboard renderer. Use `lark-whiteboard` for production.
- Preserve editable native shapes and follow all medium constraints from `lark-whiteboard`.

## References

- [style-library.md](references/style-library.md): automatic style selection and six visual systems.
- [design-principles.md](references/design-principles.md): universal hierarchy, spacing and color rules.
- [composition-guidance.md](references/composition-guidance.md): non-template spatial guidance.
- [native-whiteboard-handoff.md](references/native-whiteboard-handoff.md): exact two-Skill contract.

