# Complex-content stress evaluation

Date: 2026-07-24

## Scope

This suite verifies the two-skill workflow:

1. `feishu-whiteboard-design` produces the visual design contract.
2. `lark-whiteboard` applies the contract and creates the editable board.

The suite intentionally uses content that is substantially denser than the
basic examples.

## Cases

### Engineering chain

- Seven-stage system chain
- Six operational metrics
- Three risks
- Four follow-up actions
- Fourteen source references
- Explicit SLO and interface contract

Result:

- The board uses a topology spine rather than a generic card wall.
- Cross-cutting guardrails remain visually distinct from stage nodes.
- Metrics, risks, actions, and interface details remain present.
- Local and Feishu-side checks report no overflow or overlap.

### Stage review

- H1 results and H2 plan
- Seven metrics
- Six-week trend series
- Five-layer capability chain
- Three risks
- Three-stage roadmap

Result:

- The board combines KPI cards, a line trend, bars, driver cards, a capability
  chain, a roadmap, and a risk-closure panel.
- Important data and narrative relationships remain visible.
- Local and Feishu-side checks report no overflow or overlap.

## Validation

- Repository tests: 13/13 passing
- Design-system checks: passing
- Engineering SVG: 0 errors, 0 warnings
- Stage-report SVG: 0 errors, 0 warnings
- Feishu document:
  https://dcnc2b7w75vl.feishu.cn/docx/HIVodWgpWo2BTUxXTTacsqjun0G

## Semi Design adaptation

The design foundation now records a whiteboard-safe adaptation of Semi Design
and Semi DV:

- Stable spacing, typography, radius, and semantic-color defaults
- A restrained categorical data palette for charts
- Explicit boundaries that prevent direct copying of interactive UI patterns,
  dense small type, and shadow-heavy application chrome

Primary references:

- https://semi.design/en-US/start/introduction
- https://semi.design/en-US/basic/space
- https://semi.design/en-US/basic/typography
- https://semi.design/en-US/basic/grid
- https://semi.design/en-US/show/chart
- https://github.com/DouyinFE/semi-design

## Key finding

Complex content is viable when the design skill controls hierarchy, semantics,
spacing, typography, and palette while the native whiteboard skill retains
freedom to choose the appropriate diagram grammar. The workflow must not reduce
all content to a fixed set of cards.
