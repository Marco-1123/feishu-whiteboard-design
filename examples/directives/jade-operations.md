# Feishu Whiteboard Design Directive

This is a visual design contract, not a content template. Preserve the complete source meaning. The native lark-whiteboard Skill owns information architecture, diagram topology, coordinates and Feishu production.

## 1. Design selection

- System: **Jade Operations** (jade-operations)
- Selection confidence: high
- Selection evidence: job:operations-governance, tone:operational
- Communication job: operations-governance
- Audience: operations team
- Tone: operational
- Density: compact
- Composition request: operating-dashboard

## 2. Design DNA

- Promise: Turn complex operating responsibilities into a calm, reusable system.
- Hierarchy: Jade lanes and domain grouping make ownership and reuse visible.
- Rhythm: Steady, modular and process-aware.
- Signature motifs: jade lane header; capability chip; operating loop; owner label
- Grid: 12-column lane-friendly grid
- Asymmetry: medium
- Page rhythm: operating intent, domains or lanes, loop and accountability close
- Closing behavior: owner, cadence or reuse field that balances the composition

## 3. Color system

- canvas: #F3F6F4
- surface: #FFFFFF
- surfaceRaised: #FFFFFF
- surfaceSubtle: #E7F2EE
- ink: #1F2925
- inkSecondary: #66716C
- border: #CFDDD7
- divider: #DFE8E4
- brand: #1F8C72
- brandStrong: #356D61
- brandSoft: #DDF1EA
- info: #347C8B
- success: #167A5F
- warning: #9A6238
- danger: #B44343
- highlight: #5D65B3

- Peer data: jade family.
- Exceptions: amber only for unresolved operational constraint.
- Categorical sequence: #1F8C72, #4A9C89, #347C8B, #6F8A5E, #8B6F9D, #A87545.
- Sequential scale: #E7F4EF, #CBE7DD, #94CDBB, #58AD94, #1F8C72.
- Labels: direct labels with owner or cadence where relevant.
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

- Radius: 6px; border: 1px green-gray; connector: 2px deep-jade.
- Enclosure: domain-based; rule character: soft.
- Candidate components (not mandatory modules):
- **status-board** — Scan several named objects by explicit state. Variant: state rows with label plus jade or semantic marker. Use only when the source contains the required semantic structure.
- **swimlane** — Show responsibility and cross-role handoff. Variant: jade lane headers and explicit handoffs. Use only when the source contains the required semantic structure.
- **capability-map** — Show a system of abilities, layers or domains and their relationship. Variant: domain enclosures with compact capability chips. Use only when the source contains the required semantic structure.
- **action-plan** — Turn a decision into owned next steps. Variant: owner-aware operating cadence. Use only when the source contains the required semantic structure.
- Choose visual grammar from meaning. Metrics require measurements, progress requires a denominator, trends require ordered observations, and a variance bridge requires a start, signed contributors and an end.

## 6. Composition behavior

- Build one coherent overview from content-shaped regions; do not convert every section into a full-width row.
- Use both axes. Short modules share a row; dense modules receive more area; related evidence stays near the claim it supports.
- Vary grammar by meaning: narrative field, metric, chart, table, matrix, lane, topology, sequence or evidence rail.
- Do not create empty cells, stretched one-line bars, a narrow closing strip or a needlessly long canvas.
- Preserve important information by recomposing, nesting or widening. Never delete evidence to satisfy a visual ratio.

## 7. Style-specific prohibitions

- celebratory neon color
- anonymous lanes
- process without direction
- too many nested borders

## 8. Feishu production and quality gate

- Use native editable text and shapes. Use solid colors only; forbid gradient, filter, blur, opacity, mask, clipPath.
- Attach directional connectors to node boundaries and preserve a clear reading path.
- Render and inspect locally, write to Feishu, query the live board back, and inspect the exported image.
- Reject text overflow, clipping, text on rules, accidental overlap, misaligned peers, unjustified whitespace, weak page closure, meaningless color variation and content loss.
