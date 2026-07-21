# Design System Architecture

This project is a visual-direction layer for native Feishu whiteboards. It does not summarize source
material and it does not draw the board. Its output is a complete design contract that constrains how
the native whiteboard Skill composes, styles and validates the result.

## Five layers

1. **Foundations** define the medium boundary: editable native shapes, grid, spacing, typography,
   geometry, density and accessibility.
2. **Design systems** define eight coherent visual languages. Each language contains design DNA,
   semantic color roles, type behavior, rhythm, component variants, composition preferences and
   data-visualization palettes.
3. **Component language** maps information semantics to visual forms. A metric, trend, comparison,
   process, evidence chain and risk register are different structures, not interchangeable cards.
4. **Composition grammar** selects spatial relationships from the source structure. It permits grids,
   lanes, editorial columns, causal chains, maps and mixed canvases without enforcing a fixed page
   template.
5. **Quality gate** checks content preservation, alignment, overflow, color semantics, hierarchy and
   the final board returned by Feishu.

## Why this is not a palette library

A palette only decides colors. A design system also decides what receives emphasis, how information
is grouped, how dense the page may become, which components express a semantic relationship, how
charts encode categories and exceptions, and how the final board is inspected. Switching systems
therefore changes the visual argument, not only the paint.

## Selection model

The Agent infers a design job, audience and tone. It scores all systems and returns one selected
system with confidence and reasons. Low-confidence inputs fall back to Feishu Blue. Users may name a
system explicitly, but ordinary users are not required to make a design decision.

## Reference foundations

- [Feishu Universe Design overview](https://open.feishu.cn/document/tools-and-resources/design-specification/written-in-advance)
- [Feishu color specification](https://open.feishu.cn/document/design-specification/design-language/color?lang=zh-CN)
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Atlassian design foundations](https://atlassian.design/foundations/)
- [Atlassian data visualization guidance](https://atlassian.design/foundations/data-visualization/)

These references inform hierarchy, harmony, consistency, semantic tokens and accessibility. The
systems in this repository are original whiteboard-specific implementations rather than replicas of
those products.
