# Visual Design Directive

This directive controls visual language only. Preserve the complete source meaning and let the native lark-whiteboard workflow choose the information architecture and rendering route.

## Direction

- Style: **Feishu Blue** (feishu-blue)
- Audience: management
- Tone: formal
- Density: compact
- Composition bias: editorial-dashboard
- Geometry: clean white modules, 4-8px radius, thin blue-gray rules, occasional blue left rail
- Motifs: blue section rail; numbered tabs; soft-blue metric band; hairline dividers

## Color roles

- Canvas: #F5F7FA
- Surface: #FFFFFF
- Alternate surface: #EEF3FF
- Primary ink: #1F2329
- Secondary text: #646A73
- Rules and borders: #D9E1F2
- Primary structure: #3370FF
- Secondary structure: #1456D9
- Positive status: #0F8F6F
- Warning or unresolved status: #9A5B13

Color semantics: Use one blue scale for peers; reserve teal and amber only for explicit positive or warning semantics.

## Composition requirements

- Build a coherent overview from 2-5 major regions; nest supporting detail instead of stacking every topic as a full-width row.
- Use both horizontal and vertical space. Let content-rich regions span more area and short regions share a row.
- Select visual grammar by meaning: metrics, trends, matrices, lanes, timelines, connected flows, tables or narrative fields.
- Do not repeat one card pattern across the page. Do not create empty grid cells or narrow closing strips.
- Preserve important information. Expand or recompose rather than shrinking type or deleting content.

## Production requirements

Use native editable Feishu shapes and the lark-whiteboard route appropriate to the diagram. Apply solid colors only; no gradients, filters, blur or opacity. Keep body text at least 16px, wrap by meaning, and connect arrows to node boundaries. Render and inspect locally, write to Feishu, query the live board back, and correct overflow, clipping, overlap, weak alignment, unjustified whitespace and unbalanced page weight before delivery.
