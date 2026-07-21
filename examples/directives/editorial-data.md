# Feishu Whiteboard Design Directive

This is a visual design contract, not a content template. Preserve the complete source meaning. The native lark-whiteboard Skill owns information architecture, diagram topology, coordinates and Feishu production.

## 1. Design selection

- System: **Editorial Data** (editorial-data)
- Selection confidence: high
- Selection evidence: job:research-analysis, tone:editorial
- Communication job: research-analysis
- Audience: research and strategy
- Tone: editorial
- Density: balanced
- Composition request: evidence-narrative

## 2. Design DNA

- Promise: Let evidence accumulate into a clear editorial argument.
- Hierarchy: Chapter numerals, strong headlines, tabular rhythm and restrained analytical color.
- Rhythm: Columnar, evidence-rich and intentionally paced.
- Signature motifs: chapter numeral; editorial column; data rail; evidence footline
- Grid: 12-column editorial grid with mixed spans
- Asymmetry: medium-to-high
- Page rhythm: thesis, evidence cadence, synthesis and sourced exception
- Closing behavior: summary implication or source rail, not a generic footer card

## 3. Color system

- canvas: #F7F3EA
- surface: #FFFCF6
- surfaceRaised: #FFFFFF
- surfaceSubtle: #E9EEF3
- ink: #17212B
- inkSecondary: #65717C
- border: #C9D2DA
- divider: #D9E0E5
- brand: #245B8A
- brandStrong: #173F63
- brandSoft: #DDE8F1
- info: #326D9D
- success: #387866
- warning: #A35F32
- danger: #A63D3D
- highlight: #725A9C

- Peer data: navy and desaturated companions.
- Exceptions: rust only for sourced decline, exception or risk.
- Categorical sequence: #245B8A, #4F789D, #6E8F72, #A35F32, #7B668F, #8C7A56.
- Sequential scale: #E7EEF4, #C7D7E4, #94B5CE, #5D89AA, #245B8A.
- Labels: direct labels and evidence footnotes.
- Never use color alone for status; pair it with direct text, shape or position.

## 4. Typography and spacing

- display: 45px / 55px, weight 700
- pageTitle: 35px / 45px, weight 700
- sectionTitle: 24px / 33px, weight 700
- cardTitle: 19px / 28px, weight 700
- body: 17px / 27px, weight 400
- caption: 15px / 22px, weight 400
- label: 14px / 20px, weight 600
- metricXL: 47px / 55px, weight 700
- metricL: 35px / 43px, weight 700

- Outer margin: 64px; gutter: 24px; region gap: 28px.
- Panel padding: 24px; internal gap: 14px; title/subtitle gap: 12px.
- Target 3-6 major regions. Use 3 columns as a bias, not a forced grid.
- Keep at least 16px from text to container edge and 12px from text to rules.
- Wrap on semantic boundaries. Never shrink body text below 16px.

## 5. Geometry and component language

- Radius: 2px; border: 1px desaturated-blue; connector: 1-2px navy.
- Enclosure: selective; rule character: editorial.
- Candidate components (not mandatory modules):
- **statement-block** — Make one source-supported conclusion or recommendation unmistakable. Variant: editorial lead paragraph with navy rule. Use only when the source contains the required semantic structure.
- **trend-chart** — Show change over an ordered interval. Variant: navy line or bar with direct annotations. Use only when the source contains the required semantic structure.
- **evidence-table** — Preserve dense factual comparison, source or audit detail. Variant: tabular field with sparse horizontal rules. Use only when the source contains the required semantic structure.
- **comparison-matrix** — Compare alternatives across shared criteria. Variant: dimension-first table with recommendation note. Use only when the source contains the required semantic structure.
- Choose visual grammar from meaning. Metrics require measurements, progress requires a denominator, trends require ordered observations, and a variance bridge requires a start, signed contributors and an end.

## 6. Composition behavior

- Build one coherent overview from content-shaped regions; do not convert every section into a full-width row.
- Use both axes. Short modules share a row; dense modules receive more area; related evidence stays near the claim it supports.
- Vary grammar by meaning: narrative field, metric, chart, table, matrix, lane, topology, sequence or evidence rail.
- Do not create empty cells, stretched one-line bars, a narrow closing strip or a needlessly long canvas.
- Preserve important information by recomposing, nesting or widening. Never delete evidence to satisfy a visual ratio.

## 7. Style-specific prohibitions

- marketing poster color
- large empty hero areas
- card-per-paragraph
- unsourced visual drama

## 8. Feishu production and quality gate

- Use native editable text and shapes. Use solid colors only; forbid gradient, filter, blur, opacity, mask, clipPath.
- Attach directional connectors to node boundaries and preserve a clear reading path.
- Render and inspect locally, write to Feishu, query the live board back, and inspect the exported image.
- Reject text overflow, clipping, text on rules, accidental overlap, misaligned peers, unjustified whitespace, weak page closure, meaningless color variation and content loss.
