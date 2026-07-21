# Feishu Whiteboard Design Directive

This is a visual design contract, not a content template. Preserve the complete source meaning. The native lark-whiteboard Skill owns information architecture, diagram topology, coordinates and Feishu production.

## 1. Design selection

- System: **Feishu Blue** (feishu-blue)
- Selection confidence: high
- Selection evidence: job:stage-review, tone:formal
- Communication job: stage-review
- Audience: business management
- Tone: formal
- Density: compact
- Composition request: editorial-dashboard

## 2. Design DNA

- Promise: Fast comprehension in a familiar Feishu work context.
- Hierarchy: Blue navigation anchors, white content surfaces and quiet blue-gray dividers.
- Rhythm: Regular, aligned and operationally calm.
- Signature motifs: blue section rail; numbered tabs; soft-blue metric band; hairline dividers
- Grid: 12-column regular grid
- Asymmetry: low-to-medium
- Page rhythm: anchor statement, mixed evidence field, decisive close
- Closing behavior: full-width or visually balanced next-step region

## 3. Color system

- canvas: #F5F7FA
- surface: #FFFFFF
- surfaceRaised: #FFFFFF
- surfaceSubtle: #EEF3FF
- ink: #1F2329
- inkSecondary: #646A73
- border: #D9E1F2
- divider: #E5EAF2
- brand: #3370FF
- brandStrong: #1456D9
- brandSoft: #DCE7FF
- info: #2B6DEB
- success: #0F8F6F
- warning: #9A5B13
- danger: #C43A31
- highlight: #7356BF

- Peer data: single blue family.
- Exceptions: warning or danger only for sourced exception.
- Categorical sequence: #3370FF, #5B8FF9, #63B2EE, #5AD8A6, #9270CA, #F6BD16.
- Sequential scale: #E8F0FF, #C9DAFF, #91B4FF, #5B8CFF, #1456D9.
- Labels: direct labels in ink or inkSecondary.
- Never use color alone for status; pair it with direct text, shape or position.

## 4. Typography and spacing

- display: 44px / 54px, weight 700
- pageTitle: 34px / 44px, weight 700
- sectionTitle: 24px / 32px, weight 700
- cardTitle: 19px / 27px, weight 700
- body: 17px / 26px, weight 400
- caption: 15px / 22px, weight 400
- label: 14px / 20px, weight 600
- metricXL: 46px / 54px, weight 700
- metricL: 34px / 42px, weight 700

- Outer margin: 48px; gutter: 16px; region gap: 20px.
- Panel padding: 24px; internal gap: 12px; title/subtitle gap: 12px.
- Target 4-8 major regions. Use 4 columns as a bias, not a forced grid.
- Keep at least 16px from text to container edge and 12px from text to rules.
- Wrap on semantic boundaries. Never shrink body text below 16px.

## 5. Geometry and component language

- Radius: 6px; border: 1px blue-gray; connector: 2px blue with boundary attachment.
- Enclosure: light; rule character: hairline.
- Candidate components (not mandatory modules):
- **statement-block** — Make one source-supported conclusion or recommendation unmistakable. Variant: white field with blue left rail. Use only when the source contains the required semantic structure.
- **metric-card** — Expose a measured result, target, delta or operating state. Variant: white surface with blue value and quiet status tag. Use only when the source contains the required semantic structure.
- **trend-chart** — Show change over an ordered interval. Variant: inherit the style foundations and semantic roles. Use only when the source contains the required semantic structure.
- **variance-bridge** — Explain how a start value changes into an end value. Variant: inherit the style foundations and semantic roles. Use only when the source contains the required semantic structure.
- **action-plan** — Turn a decision into owned next steps. Variant: inherit the style foundations and semantic roles. Use only when the source contains the required semantic structure.
- Choose visual grammar from meaning. Metrics require measurements, progress requires a denominator, trends require ordered observations, and a variance bridge requires a start, signed contributors and an end.

## 6. Composition behavior

- Build one coherent overview from content-shaped regions; do not convert every section into a full-width row.
- Use both axes. Short modules share a row; dense modules receive more area; related evidence stays near the claim it supports.
- Vary grammar by meaning: narrative field, metric, chart, table, matrix, lane, topology, sequence or evidence rail.
- Do not create empty cells, stretched one-line bars, a narrow closing strip or a needlessly long canvas.
- Preserve important information by recomposing, nesting or widening. Never delete evidence to satisfy a visual ratio.

## 7. Style-specific prohibitions

- rainbow peer cards
- heavy dark panels
- oversized decorative headings
- floating status color

## 8. Feishu production and quality gate

- Use native editable text and shapes. Use solid colors only; forbid gradient, filter, blur, opacity, mask, clipPath.
- Attach directional connectors to node boundaries and preserve a clear reading path.
- Render and inspect locally, write to Feishu, query the live board back, and inspect the exported image.
- Reject text overflow, clipping, text on rules, accidental overlap, misaligned peers, unjustified whitespace, weak page closure, meaningless color variation and content loss.
