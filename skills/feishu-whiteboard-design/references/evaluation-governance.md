# Evaluation And Governance

Use `assets/evaluation-rubric.json` after the live Feishu board is queried back.

## Scoring

The passing score is 82/100. Content integrity, spatial composition, typography/layout and Feishu
fidelity are gates: failing any gate rejects the board even when the weighted total is high.

## Fatal failures

- a critical source reference is missing;
- text overflows, clips, collides with a rule or overlaps another element;
- the canvas aspect ratio falls outside the contract;
- an accidental structural hole or weak closing strip damages balance;
- color varies without semantic meaning;
- the live Feishu result was not queried and inspected.

## Review sequence

1. Compare semantic brief required references with the live board.
2. Verify the visual grammar matches the encoded relationships.
3. Inspect the board at overview scale for hierarchy, balance and closure.
4. Inspect at reading scale for typography, alignment, edge distance and labels.
5. Confirm style coherence and Feishu editability.
6. Record failures by rubric dimension, revise once through the native workflow and query again.

Do not accept a board because local rendering passed. The live board is the product.

## Feishu preview boundary

`whiteboard +query --output_as image` may return a fixed square preview even when the editable node
bounds are horizontal. Do not score the square letterbox as board aspect-ratio drift. Query the raw
nodes and calculate the union of their bounds:

- score the actual node bounds against the contract aspect ratio;
- score internal whitespace inside those bounds;
- report preview-only whitespace separately as an export behavior;
- reject the board if the raw node bounds themselves contain a structural void or exceed the
  contract.
