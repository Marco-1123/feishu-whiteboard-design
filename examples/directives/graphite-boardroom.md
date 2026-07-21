# Feishu Whiteboard Design Directive

This is a visual design contract, not a content template. Preserve the complete source meaning. The native lark-whiteboard Skill owns information architecture, diagram topology, coordinates and Feishu production.

## 1. Design selection

- System: **Graphite Boardroom** (graphite-boardroom)
- Selection confidence: high
- Selection evidence: job:board-update, tone:dark
- Communication job: board-update
- Audience: board and executives
- Tone: dark
- Density: airy
- Composition request: board-brief

## 2. Design DNA

- Promise: Concentrate attention on consequential signals in a high-stakes review.
- Hierarchy: Graphite surfaces, luminous labels and one cool-violet structural accent.
- Rhythm: Compressed, deliberate and cinematic without decoration.
- Signature motifs: graphite canvas; luminous metric; violet decision rail; high-contrast divider
- Grid: 12-column disciplined grid
- Asymmetry: medium
- Page rhythm: top signals, decision field, material risks and explicit close
- Closing behavior: strong decision or commitment band with full visual weight

## 3. Color system

- canvas: #17181B
- surface: #222327
- surfaceRaised: #292B30
- surfaceSubtle: #30323A
- ink: #F5F5F7
- inkSecondary: #B8BBC4
- border: #454851
- divider: #363941
- brand: #8B93FF
- brandStrong: #B8BDFF
- brandSoft: #303557
- info: #8CA5FF
- success: #58B89A
- warning: #D7A65A
- danger: #E27871
- highlight: #D3B7FF

- Peer data: cool violet family.
- Exceptions: amber and red only for decision-relevant risk.
- Categorical sequence: #8B93FF, #6FA8DC, #58B89A, #D7A65A, #E27871, #B997D6.
- Sequential scale: #303557, #414A78, #5864A2, #707BCB, #B8BDFF.
- Labels: light direct labels; no text on low-contrast chart fills.
- Never use color alone for status; pair it with direct text, shape or position.

## 4. Typography and spacing

- display: 46px / 56px, weight 700
- pageTitle: 35px / 46px, weight 700
- sectionTitle: 25px / 33px, weight 700
- cardTitle: 20px / 28px, weight 700
- body: 18px / 27px, weight 400
- caption: 16px / 23px, weight 400
- label: 15px / 21px, weight 600
- metricXL: 48px / 56px, weight 700
- metricL: 35px / 44px, weight 700

- Outer margin: 80px; gutter: 32px; region gap: 40px.
- Panel padding: 24px; internal gap: 14px; title/subtitle gap: 12px.
- Target 2-4 major regions. Use 2 columns as a bias, not a forced grid.
- Keep at least 16px from text to container edge and 12px from text to rules.
- Wrap on semantic boundaries. Never shrink body text below 16px.

## 5. Geometry and component language

- Radius: 4px; border: 1px graphite-light; connector: 2px cool-violet.
- Enclosure: selective; rule character: high-contrast.
- Candidate components (not mandatory modules):
- **statement-block** — Make one source-supported conclusion or recommendation unmistakable. Variant: graphite raised surface with violet rail. Use only when the source contains the required semantic structure.
- **metric-card** — Expose a measured result, target, delta or operating state. Variant: luminous value on dark surface with direct delta. Use only when the source contains the required semantic structure.
- **risk-register** — Expose sourced uncertainty, impact and response. Variant: severity labels and restrained amber or red markers. Use only when the source contains the required semantic structure.
- **action-plan** — Turn a decision into owned next steps. Variant: inherit the style foundations and semantic roles. Use only when the source contains the required semantic structure.
- Choose visual grammar from meaning. Metrics require measurements, progress requires a denominator, trends require ordered observations, and a variance bridge requires a start, signed contributors and an end.

## 6. Composition behavior

- Build one coherent overview from content-shaped regions; do not convert every section into a full-width row.
- Use both axes. Short modules share a row; dense modules receive more area; related evidence stays near the claim it supports.
- Vary grammar by meaning: narrative field, metric, chart, table, matrix, lane, topology, sequence or evidence rail.
- Do not create empty cells, stretched one-line bars, a narrow closing strip or a needlessly long canvas.
- Preserve important information by recomposing, nesting or widening. Never delete evidence to satisfy a visual ratio.

## 7. Style-specific prohibitions

- large black voids
- neon rainbow
- low-contrast gray text
- dark theme for routine notices

## 8. Feishu production and quality gate

- Use native editable text and shapes. Use solid colors only; forbid gradient, filter, blur, opacity, mask, clipPath.
- Attach directional connectors to node boundaries and preserve a clear reading path.
- Render and inspect locally, write to Feishu, query the live board back, and inspect the exported image.
- Reject text overflow, clipping, text on rules, accidental overlap, misaligned peers, unjustified whitespace, weak page closure, meaningless color variation and content loss.
