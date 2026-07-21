# Feishu Whiteboard Design Directive

This is a visual design contract, not a content template. Preserve the complete source meaning. The native lark-whiteboard Skill owns information architecture, diagram topology, coordinates and Feishu production.

## 1. Design selection

- System: **Linear Command** (linear-command)
- Selection confidence: high
- Selection evidence: job:technical-system, tone:technical
- Communication job: technical-system
- Audience: technical leadership
- Tone: technical
- Density: compact
- Composition request: system-map

## 2. Design DNA

- Promise: Make system state, dependency and ownership immediately traceable.
- Hierarchy: Precise grid, compact labels and explicit connectors.
- Rhythm: Command-like, dense enough for systems, never visually noisy.
- Signature motifs: command header; violet node index; thin dependency line; compact status strip
- Grid: 12-column precise grid
- Asymmetry: medium
- Page rhythm: system header, topology, state and dependency close
- Closing behavior: status or ownership strip aligned to the system grid

## 3. Color system

- canvas: #F7F7F8
- surface: #FFFFFF
- surfaceRaised: #FFFFFF
- surfaceSubtle: #EFF0F7
- ink: #202124
- inkSecondary: #696B73
- border: #D7D8E0
- divider: #E5E6EB
- brand: #5E6AD2
- brandStrong: #3D45A5
- brandSoft: #E8E9FF
- info: #5363D5
- success: #16856B
- warning: #8A5A3B
- danger: #B74245
- highlight: #7D57C2

- Peer data: violet family.
- Exceptions: status colors only in state-bearing components.
- Categorical sequence: #5E6AD2, #7B61D1, #4C84D3, #2E9B80, #B7793E, #747780.
- Sequential scale: #EFEFFF, #DADCFB, #B8BCEF, #8C94E1, #5E6AD2.
- Labels: direct labels, compact but never below minimum size.
- Never use color alone for status; pair it with direct text, shape or position.

## 4. Typography and spacing

- display: 43px / 53px, weight 700
- pageTitle: 33px / 43px, weight 700
- sectionTitle: 24px / 31px, weight 700
- cardTitle: 19px / 26px, weight 700
- body: 17px / 25px, weight 400
- caption: 15px / 22px, weight 400
- label: 14px / 20px, weight 600
- metricXL: 45px / 53px, weight 700
- metricL: 33px / 41px, weight 700

- Outer margin: 48px; gutter: 16px; region gap: 20px.
- Panel padding: 20px; internal gap: 12px; title/subtitle gap: 12px.
- Target 4-8 major regions. Use 4 columns as a bias, not a forced grid.
- Keep at least 16px from text to container edge and 12px from text to rules.
- Wrap on semantic boundaries. Never shrink body text below 16px.

## 5. Geometry and component language

- Radius: 4px; border: 1px cool-gray; connector: 2px violet, orthogonal when useful.
- Enclosure: structured; rule character: precise.
- Candidate components (not mandatory modules):
- **capability-map** — Show a system of abilities, layers or domains and their relationship. Variant: layered modules with compact technical labels. Use only when the source contains the required semantic structure.
- **process-chain** — Show ordered transformation, handoff or value flow. Variant: indexed nodes and explicit boundary-connected arrows. Use only when the source contains the required semantic structure.
- **status-board** — Scan several named objects by explicit state. Variant: console-like rows with fixed state column. Use only when the source contains the required semantic structure.
- Choose visual grammar from meaning. Metrics require measurements, progress requires a denominator, trends require ordered observations, and a variance bridge requires a start, signed contributors and an end.

## 6. Composition behavior

- Build one coherent overview from content-shaped regions; do not convert every section into a full-width row.
- Use both axes. Short modules share a row; dense modules receive more area; related evidence stays near the claim it supports.
- Vary grammar by meaning: narrative field, metric, chart, table, matrix, lane, topology, sequence or evidence rail.
- Do not create empty cells, stretched one-line bars, a narrow closing strip or a needlessly long canvas.
- Preserve important information by recomposing, nesting or widening. Never delete evidence to satisfy a visual ratio.

## 7. Style-specific prohibitions

- soft lifestyle illustration
- unattached arrows
- ambiguous layer hierarchy
- decorative gradients

## 8. Feishu production and quality gate

- Use native editable text and shapes. Use solid colors only; forbid gradient, filter, blur, opacity, mask, clipPath.
- Attach directional connectors to node boundaries and preserve a clear reading path.
- Render and inspect locally, write to Feishu, query the live board back, and inspect the exported image.
- Reject text overflow, clipping, text on rules, accidental overlap, misaligned peers, unjustified whitespace, weak page closure, meaningless color variation and content loss.
