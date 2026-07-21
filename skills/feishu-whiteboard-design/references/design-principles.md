# Universal Design Principles

## Hierarchy

- Establish one clear reading entry: title plus one high-value statement when the source supports it.
- Use 3-4 visible type levels. Keep equivalent information on the same baseline.
- Let size, position and whitespace establish importance before adding color or borders.
- Do not render every fact as an equal card.

## Spacing

- Use a consistent spacing rhythm derived from 8px units.
- Keep module padding visually balanced on all sides; account for text baseline, not only coordinates.
- Align neighboring modules to shared edges or intentional centers.
- Do not leave a single empty grid cell. Reflow, span or rebalance the row.
- Avoid head-heavy pages and narrow footer strips. The final region must have enough visual mass to close the composition.

## Color

- Give every color a stable role: structure, status, exception or recommendation.
- Parallel items share the same color unless a sourced semantic difference exists.
- Use the primary color for hierarchy and navigation, not decoration everywhere.
- Limit semantic accents to two per board region. Never alternate colors merely for variety.
- Use solid hex colors; never rely on opacity, gradients or blur.

## Typography

- Use the native Feishu font; never set `font-family`.
- Keep body text at least 16px in the logical SVG space; important body text should normally be 18-22px.
- Wrap by meaning. Do not force a short first line when horizontal room remains.
- Do not solve overflow by shrinking type. Widen, reflow or expand the owning region.

## Geometry

- Use native rectangles, circles, straight/right-angle connectors and text.
- Prefer 2-8px radii. Avoid a page made entirely from identical rounded cards.
- Vary visual grammar by meaning: metrics, lanes, matrices, timelines, flows, tables and narrative fields.
- Connectors must meet node boundaries and indicate real direction or dependency.

## Final inspection

Inspect both local rendering and the queried Feishu image. Reject:

- text outside its owner;
- text touching a rule or card edge;
- accidental overlap or clipping;
- repeated empty cards or stretched one-line bars;
- unjustified whitespace holes;
- needless vertical extension;
- decorative colors with no semantic explanation.

