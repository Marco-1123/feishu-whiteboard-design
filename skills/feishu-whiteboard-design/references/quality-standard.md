# Quality Standard

The design is complete only after inspecting the live Feishu export, not merely generating valid SVG.

## Information integrity

- Important conclusions, evidence, metrics, risks, dependencies and actions present in the source remain visible.
- No metric, status, relationship or certainty level is invented.
- Visual emphasis matches source importance.

## Layout integrity

- No text overflow, clipping, rule collision, accidental overlap or connector through text.
- Peer components align to common baselines and have consistent internal padding.
- No unexplained empty hole, stretched one-line region or needlessly long canvas.
- The lower page has enough visual weight to close the composition.
- Reading order remains obvious at fit-to-screen zoom.

## Design-system integrity

- All colors map to a semantic role in the selected profile.
- Peer values share color semantics; exceptions are directly explained.
- Typography, radius, border and connector treatments remain coherent.
- Components vary by information meaning, not for visual novelty.
- Bold motifs remain limited enough to preserve work-context credibility.

## Required review loop

1. Render locally and run native whiteboard checks.
2. Inspect the whole composition at fit-to-screen scale.
3. Inspect dense regions at reading scale.
4. Write to Feishu and query the board image back.
5. Repeat both visual inspections because Feishu conversion can change wrapping and geometry.
6. Correct the source artifact and rewrite; never deliver with known defects.
