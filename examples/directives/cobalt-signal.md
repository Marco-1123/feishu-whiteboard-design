# Feishu Whiteboard Design Directive

This is a visual design contract, not a content template. Preserve the complete source meaning. The native lark-whiteboard Skill owns information architecture, diagram topology, coordinates and Feishu production.

## 1. Design selection

- System: **Cobalt Signal** (cobalt-signal)
- Selection confidence: high
- Selection evidence: job:innovation-vision, tone:energetic
- Communication job: innovation-vision
- Audience: management and product
- Tone: energetic
- Density: balanced
- Composition request: vision-to-roadmap

## 2. Design DNA

- Promise: Create controlled visual energy around a strategic shift.
- Hierarchy: Cobalt anchors and oversized numerals lead; neutral fields preserve readability.
- Rhythm: Confident asymmetry with clear structural counterweights.
- Signature motifs: cobalt title slab; oversized metric; offset index block; coral exception marker
- Grid: 12-column grid with intentional offset spans
- Asymmetry: high but balanced
- Page rhythm: bold premise, structured proof, decisive directional close
- Closing behavior: strong cobalt anchor or next-horizon field, never a thin strip

## 3. Color system

- canvas: #F7F4EC
- surface: #FFFFFF
- surfaceRaised: #FFFFFF
- surfaceSubtle: #E8EDFF
- ink: #181B25
- inkSecondary: #646A78
- border: #C9D1EA
- divider: #DDE2F1
- brand: #315EFB
- brandStrong: #193BA8
- brandSoft: #DDE5FF
- info: #3E6BE8
- success: #16836C
- warning: #9C641F
- danger: #C4513D
- highlight: #7A4FC2

- Peer data: cobalt family before adding categories.
- Exceptions: coral marks at most one decisive exception per region.
- Categorical sequence: #315EFB, #6B72E8, #16A085, #F0A23B, #C4513D, #7A4FC2.
- Sequential scale: #E9EDFF, #C9D4FF, #91A8FF, #5E7DFE, #315EFB.
- Labels: bold endpoints and neutral supporting labels.
- Never use color alone for status; pair it with direct text, shape or position.

## 4. Typography and spacing

- display: 48px / 58px, weight 700
- pageTitle: 37px / 48px, weight 700
- sectionTitle: 26px / 35px, weight 700
- cardTitle: 21px / 29px, weight 700
- body: 18px / 28px, weight 400
- caption: 16px / 24px, weight 400
- label: 15px / 22px, weight 600
- metricXL: 50px / 58px, weight 700
- metricL: 37px / 45px, weight 700

- Outer margin: 64px; gutter: 24px; region gap: 28px.
- Panel padding: 24px; internal gap: 14px; title/subtitle gap: 12px.
- Target 3-6 major regions. Use 3 columns as a bias, not a forced grid.
- Keep at least 16px from text to container edge and 12px from text to rules.
- Wrap on semantic boundaries. Never shrink body text below 16px.

## 5. Geometry and component language

- Radius: 3px; border: 1px cool-blue; connector: 2px cobalt.
- Enclosure: mixed; rule character: strong.
- Candidate components (not mandatory modules):
- **statement-block** — Make one source-supported conclusion or recommendation unmistakable. Variant: cobalt anchor with concise high-contrast statement. Use only when the source contains the required semantic structure.
- **metric-card** — Expose a measured result, target, delta or operating state. Variant: oversized cobalt value on neutral surface. Use only when the source contains the required semantic structure.
- **roadmap** — Show phases, milestones and evolving focus over time. Variant: offset phase blocks with one continuous cobalt route. Use only when the source contains the required semantic structure.
- **trend-chart** — Show change over an ordered interval. Variant: cobalt primary series and direct endpoint labels. Use only when the source contains the required semantic structure.
- Choose visual grammar from meaning. Metrics require measurements, progress requires a denominator, trends require ordered observations, and a variance bridge requires a start, signed contributors and an end.

## 6. Composition behavior

- Build one coherent overview from content-shaped regions; do not convert every section into a full-width row.
- Use both axes. Short modules share a row; dense modules receive more area; related evidence stays near the claim it supports.
- Vary grammar by meaning: narrative field, metric, chart, table, matrix, lane, topology, sequence or evidence rail.
- Do not create empty cells, stretched one-line bars, a narrow closing strip or a needlessly long canvas.
- Preserve important information by recomposing, nesting or widening. Never delete evidence to satisfy a visual ratio.

## 7. Style-specific prohibitions

- multiple saturated slabs
- coral as decoration
- poster-like empty hero
- asymmetry without alignment

## 8. Feishu production and quality gate

- Use native editable text and shapes. Use solid colors only; forbid gradient, filter, blur, opacity, mask, clipPath.
- Attach directional connectors to node boundaries and preserve a clear reading path.
- Render and inspect locally, write to Feishu, query the live board back, and inspect the exported image.
- Reject text overflow, clipping, text on rules, accidental overlap, misaligned peers, unjustified whitespace, weak page closure, meaningless color variation and content loss.
