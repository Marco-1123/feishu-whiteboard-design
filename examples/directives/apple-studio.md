# Feishu Whiteboard Design Directive

This is a visual design contract, not a content template. Preserve the complete source meaning. The native lark-whiteboard Skill owns information architecture, diagram topology, coordinates and Feishu production.

## 1. Design selection

- System: **Apple Studio** (apple-studio)
- Selection confidence: high
- Selection evidence: job:executive-decision, tone:premium
- Communication job: executive-decision
- Audience: executive committee
- Tone: premium
- Density: airy
- Composition request: decision-overview

## 2. Design DNA

- Promise: Make a small number of important decisions feel inevitable and precise.
- Hierarchy: Large typography and spatial separation carry more weight than borders.
- Rhythm: Calm fields, decisive pauses and one controlled accent.
- Signature motifs: large statement field; quiet comparison table; single blue recommendation outline; spacious metric row
- Grid: 12-column grid with broad spans
- Asymmetry: medium
- Page rhythm: large claim, quiet evidence, singular recommendation
- Closing behavior: clear conclusion field with generous bottom breathing room

## 3. Color system

- canvas: #F5F5F7
- surface: #FFFFFF
- surfaceRaised: #FFFFFF
- surfaceSubtle: #F0F3F7
- ink: #1D1D1F
- inkSecondary: #6E6E73
- border: #D2D2D7
- divider: #E5E5EA
- brand: #0071E3
- brandStrong: #0058B0
- brandSoft: #E4F1FF
- info: #2B78C5
- success: #18836D
- warning: #8A5B20
- danger: #B53A3A
- highlight: #6E5DB7

- Peer data: blue plus neutral gray.
- Exceptions: one semantic accent only when materially important.
- Categorical sequence: #0071E3, #5AC8FA, #34C759, #AF52DE, #FF9F0A, #8E8E93.
- Sequential scale: #EAF4FF, #CBE5FF, #93C8F7, #4A9CE6, #0071E3.
- Labels: direct labels with generous offset.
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

- Outer margin: 80px; gutter: 32px; region gap: 40px.
- Panel padding: 32px; internal gap: 16px; title/subtitle gap: 12px.
- Target 2-4 major regions. Use 2 columns as a bias, not a forced grid.
- Keep at least 16px from text to container edge and 12px from text to rules.
- Wrap on semantic boundaries. Never shrink body text below 16px.

## 5. Geometry and component language

- Radius: 8px; border: 1px neutral-gray; connector: 1-2px neutral or blue.
- Enclosure: selective; rule character: minimal.
- Candidate components (not mandatory modules):
- **statement-block** — Make one source-supported conclusion or recommendation unmistakable. Variant: large unfilled field or white surface with one blue edge. Use only when the source contains the required semantic structure.
- **comparison-matrix** — Compare alternatives across shared criteria. Variant: quiet table with only the recommendation outlined in blue. Use only when the source contains the required semantic structure.
- **metric-card** — Expose a measured result, target, delta or operating state. Variant: border-light card with oversized neutral value. Use only when the source contains the required semantic structure.
- **risk-register** — Expose sourced uncertainty, impact and response. Variant: inherit the style foundations and semantic roles. Use only when the source contains the required semantic structure.
- Choose visual grammar from meaning. Metrics require measurements, progress requires a denominator, trends require ordered observations, and a variance bridge requires a start, signed contributors and an end.

## 6. Composition behavior

- Build one coherent overview from content-shaped regions; do not convert every section into a full-width row.
- Use both axes. Short modules share a row; dense modules receive more area; related evidence stays near the claim it supports.
- Vary grammar by meaning: narrative field, metric, chart, table, matrix, lane, topology, sequence or evidence rail.
- Do not create empty cells, stretched one-line bars, a narrow closing strip or a needlessly long canvas.
- Preserve important information by recomposing, nesting or widening. Never delete evidence to satisfy a visual ratio.

## 7. Style-specific prohibitions

- dense operating inventories
- many outlined cards
- multiple accent colors
- decorative badges

## 8. Feishu production and quality gate

- Use native editable text and shapes. Use solid colors only; forbid gradient, filter, blur, opacity, mask, clipPath.
- Attach directional connectors to node boundaries and preserve a clear reading path.
- Render and inspect locally, write to Feishu, query the live board back, and inspect the exported image.
- Reject text overflow, clipping, text on rules, accidental overlap, misaligned peers, unjustified whitespace, weak page closure, meaningless color variation and content loss.
