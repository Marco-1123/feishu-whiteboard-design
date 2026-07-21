# Visual Design Directive

This directive controls visual language only. Preserve the complete source meaning and let the native lark-whiteboard workflow choose the information architecture and rendering route.

## Direction

- Style: **Linear Command** (linear-command)
- Audience: technical leadership
- Tone: precise
- Density: compact
- Composition bias: system-map
- Geometry: precise grid, 4-6px radius, compact labels, strong alignment and explicit connectors
- Motifs: command header; violet node index; thin dependency line; compact status strip

## Color roles

- Canvas: #F7F7F8
- Surface: #FFFFFF
- Alternate surface: #EFF0F7
- Primary ink: #202124
- Secondary text: #696B73
- Rules and borders: #D7D8E0
- Primary structure: #5E6AD2
- Secondary structure: #3D45A5
- Positive status: #16856B
- Warning or unresolved status: #8A5A3B

Color semantics: Use violet consistently for active structure; semantic status colors appear only in status-bearing components.

## Composition requirements

- Build a coherent overview from 2-5 major regions; nest supporting detail instead of stacking every topic as a full-width row.
- Use both horizontal and vertical space. Let content-rich regions span more area and short regions share a row.
- Select visual grammar by meaning: metrics, trends, matrices, lanes, timelines, connected flows, tables or narrative fields.
- Do not repeat one card pattern across the page. Do not create empty grid cells or narrow closing strips.
- Preserve important information. Expand or recompose rather than shrinking type or deleting content.

## Production requirements

Use native editable Feishu shapes and the lark-whiteboard route appropriate to the diagram. Apply solid colors only; no gradients, filters, blur or opacity. Keep body text at least 16px, wrap by meaning, and connect arrows to node boundaries. Render and inspect locally, write to Feishu, query the live board back, and correct overflow, clipping, overlap, weak alignment, unjustified whitespace and unbalanced page weight before delivery.
