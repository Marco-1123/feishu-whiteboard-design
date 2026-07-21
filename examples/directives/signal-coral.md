# Feishu Whiteboard Design Directive

This is a visual design contract, not a content template. Preserve the complete source meaning. The native lark-whiteboard Skill owns information architecture, diagram topology, coordinates and Feishu production.

## 1. Design selection

- System: **Signal Coral** (signal-coral)
- Selection confidence: high
- Selection evidence: job:culture-story, tone:expressive
- Communication job: culture-story
- Audience: company-wide team
- Tone: expressive
- Density: balanced
- Composition request: story-arc

## 2. Design DNA

- Promise: Bring human energy and memorable emphasis to an internal story without losing structure.
- Hierarchy: Warm neutral canvas, coral anchors and blue counterpoints.
- Rhythm: Editorially playful, strongly aligned and information-first.
- Signature motifs: coral chapter slab; offset quote field; blue counterpoint; large direct label
- Grid: 12-column editorial grid with controlled offsets
- Asymmetry: high but grid-bound
- Page rhythm: human premise, vivid proof, contrasting voices and memorable close
- Closing behavior: substantial coral or blue synthesis field

## 3. Color system

- canvas: #FFF7F4
- surface: #FFFFFF
- surfaceRaised: #FFFFFF
- surfaceSubtle: #FFE9E3
- ink: #251B1A
- inkSecondary: #6F625F
- border: #E7CAC4
- divider: #F0DCD7
- brand: #E04B3F
- brandStrong: #A72F2A
- brandSoft: #FFE1DC
- info: #3D6FD9
- success: #16806A
- warning: #A8610B
- danger: #B92D38
- highlight: #7C5CE7

- Peer data: coral family or coral-versus-blue comparison.
- Exceptions: danger remains distinct from brand coral through label and shape.
- Categorical sequence: #E04B3F, #3D6FD9, #16806A, #E39A2D, #7C5CE7, #8A716B.
- Sequential scale: #FFF0EC, #FFD5CD, #F7A99F, #EB786D, #E04B3F.
- Labels: direct labels in ink; avoid white text on mid-tone coral.
- Never use color alone for status; pair it with direct text, shape or position.

## 4. Typography and spacing

- display: 47px / 57px, weight 700
- pageTitle: 36px / 47px, weight 700
- sectionTitle: 25px / 34px, weight 700
- cardTitle: 20px / 29px, weight 700
- body: 18px / 28px, weight 400
- caption: 16px / 23px, weight 400
- label: 15px / 21px, weight 600
- metricXL: 49px / 57px, weight 700
- metricL: 36px / 45px, weight 700

- Outer margin: 64px; gutter: 24px; region gap: 28px.
- Panel padding: 24px; internal gap: 14px; title/subtitle gap: 12px.
- Target 3-6 major regions. Use 3 columns as a bias, not a forced grid.
- Keep at least 16px from text to container edge and 12px from text to rules.
- Wrap on semantic boundaries. Never shrink body text below 16px.

## 5. Geometry and component language

- Radius: 4px; border: 1px warm-gray; connector: 2px coral or blue by relationship.
- Enclosure: mixed; rule character: editorial-bold.
- Candidate components (not mandatory modules):
- **statement-block** — Make one source-supported conclusion or recommendation unmistakable. Variant: warm field with coral chapter marker. Use only when the source contains the required semantic structure.
- **capability-map** — Show a system of abilities, layers or domains and their relationship. Variant: inherit the style foundations and semantic roles. Use only when the source contains the required semantic structure.
- **roadmap** — Show phases, milestones and evolving focus over time. Variant: alternating warm-neutral phases on one clear route. Use only when the source contains the required semantic structure.
- Choose visual grammar from meaning. Metrics require measurements, progress requires a denominator, trends require ordered observations, and a variance bridge requires a start, signed contributors and an end.

## 6. Composition behavior

- Build one coherent overview from content-shaped regions; do not convert every section into a full-width row.
- Use both axes. Short modules share a row; dense modules receive more area; related evidence stays near the claim it supports.
- Vary grammar by meaning: narrative field, metric, chart, table, matrix, lane, topology, sequence or evidence rail.
- Do not create empty cells, stretched one-line bars, a narrow closing strip or a needlessly long canvas.
- Preserve important information by recomposing, nesting or widening. Never delete evidence to satisfy a visual ratio.

## 7. Style-specific prohibitions

- random multicolor cards
- coral warning ambiguity
- playful layout without alignment
- dense audit material

## 8. Feishu production and quality gate

- Use native editable text and shapes. Use solid colors only; forbid gradient, filter, blur, opacity, mask, clipPath.
- Attach directional connectors to node boundaries and preserve a clear reading path.
- Render and inspect locally, write to Feishu, query the live board back, and inspect the exported image.
- Reject text overflow, clipping, text on rules, accidental overlap, misaligned peers, unjustified whitespace, weak page closure, meaningless color variation and content loss.
