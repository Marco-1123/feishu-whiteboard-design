# Feishu Whiteboard Design Director

A complete visual-design-system Skill for editable Feishu/Lark whiteboards.

![Eight complete visual systems](docs/style-gallery.svg)

It automatically chooses a coherent design language, produces a deterministic design contract, then
works with native `lark-whiteboard` for content reasoning, drawing, Feishu writing and live inspection.
It does not replace the native whiteboard engine and never shortens source material to satisfy a design.

## Design-system layers

1. **Foundations** — medium rules, 12-column grid, spacing scale, typography, geometry and accessibility.
2. **Eight style systems** — independent design DNA, semantic tokens, rhythm, component variants and chart palettes.
3. **Component language** — metrics, trends, bridges, matrices, flows, lanes, roadmaps, capability maps and evidence forms.
4. **Composition system** — relationship-led spatial grammar rather than fixed templates.
5. **Quality standard** — local and Feishu-side inspection for content, layout and visual-system integrity.

Read the [design-system architecture](docs/design-system-architecture.md) for the full model and
reference foundations.

## Install

```bash
npx skills add Marco-1123/feishu-whiteboard-design --skill feishu-whiteboard-design
```

Also install and authenticate the official Feishu/Lark CLI Skills so native `lark-whiteboard` is available.

## Use

Ask an Agent to create a polished Feishu whiteboard or OnePage. The Agent uses
`feishu-whiteboard-design` first and native `lark-whiteboard` second. Users do not need to choose a
style; the design director selects automatically unless a style is explicitly requested.

## Visual systems

- `Feishu Blue` — formal work reports and stage reviews.
- `Apple Studio` — premium executive decisions and focused comparison.
- `Linear Command` — technical systems, workflows and architecture.
- `Editorial Data` — research, evidence and data narrative.
- `Jade Operations` — operations, governance and capability systems.
- `Cobalt Signal` — transformation, launch and innovation stories.
- `Graphite Boardroom` — dark executive and high-stakes decision reviews.
- `Signal Coral` — human, expressive and creative communication.

## V3 design exploration

Six additional directions are isolated in an experimental area for visual screening before they can
enter automatic selection: Carbon Grid, Fluent Layered, Material Expressive, Geist Mono, Polaris
Warm and Pajamas Bold. They are adaptations of design-system principles for editable whiteboards,
not copies of branded interfaces.

- [Candidate comparison](docs/v3-style-candidates.svg)
- [Research principles and selection notes](explorations/v3-style-candidates/README.md)
- [Two-Skill linkage sample](examples/linkage-v3/fluent-layered-linkage.svg)

The linkage sample intentionally passes the complete source to native `lark-whiteboard`; the design
director supplies only visual rules. It verifies that richer design direction does not require the
design Skill to own content, topology or Feishu production.

## Project boundary

This repository contains no legacy renderer, content-budget rules or historical scene templates. It is
limited to visual direction and native-whiteboard coordination. Source semantics decide what appears;
the design system decides how it looks and how visual quality is judged.
