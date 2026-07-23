# Design System Architecture

This project is a design-control layer for native Feishu whiteboards. It does not draw the board and
it does not replace native content reasoning. It turns complete source material into a traceable
semantic inventory and a machine-readable design contract.

## Why two Skills

The design Skill is strongest at visual coherence, hierarchy, composition and quality governance.
Native `lark-whiteboard` is strongest at diagram topology, coordinates, editable node generation and
Feishu writing. Keeping those responsibilities separate avoids both failure modes:

- unrestricted native generation can drift in style and spacing;
- a closed custom renderer can become rigid, repetitive and destructive to content.

The design contract is the interface between them.

## Seven layers

1. **Semantic inventory**
   Preserves claims, metrics, evidence, risks, actions, groups and relationships with stable source
   references. It is a loss-prevention map, not a shortened article.

2. **Foundations**
   Defines typography, spacing, grid, geometry, accessibility, density and native Feishu constraints.

3. **Visual systems**
   Defines eight coherent languages. Each has design DNA, semantic color roles, chart palettes,
   rhythm, typography behavior and component variants.

4. **Composition archetypes**
   Uses communication purpose and source relationships to select an editorial dashboard, stage
   review, process story, decision comparison, system map or evidence landscape. Archetypes are
   strategies, not fixed templates.

5. **Component grammar**
   Maps semantic structures to visual forms. Metrics, trends, variance, comparison, process,
   evidence, risk and action are not interchangeable cards.

6. **Design contract**
   Declares the visual system, aspect-ratio range, hierarchy, information-shaped regions, allowed
   components, data encodings, content coverage and quality gates. It deliberately omits exact
   coordinates so native whiteboard retains layout intelligence.

7. **Live governance**
   Queries the Feishu board and checks content coverage, composition, typography, color semantics,
   editability and visual defects. A successful API response is not sufficient.

## Production invariant

Pass exactly three inputs to native whiteboard:

1. complete source material;
2. `semantic-brief.json`;
3. `design-contract.json`.

The source remains the truth. The semantic brief proves coverage. The design contract controls form.

## Connection invariant

Authentication is checked once. A verified session proceeds without login. Automatic login retries
are zero. A failed check stops once. This prevents the repeated reconnect behavior caused by stale
status interpretation or mixed CLI/Skill versions.

## Reference foundations

- [Feishu Universe Design overview](https://open.feishu.cn/document/tools-and-resources/design-specification/written-in-advance)
- [Feishu color specification](https://open.feishu.cn/document/design-specification/design-language/color?lang=zh-CN)
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Atlassian design foundations](https://atlassian.design/foundations/)
- [Atlassian data visualization guidance](https://atlassian.design/foundations/data-visualization/)

These sources inform hierarchy, semantic tokens, accessibility and data encoding. The whiteboard
systems in this repository are original implementations, not replicas of branded interfaces.
