# Style Profiles

A profile is a complete design language: hierarchy, rhythm, semantic color, type, spacing, geometry,
components and chart behavior. It never dictates the factual sections.

| Style | Design character | Best communication jobs |
|---|---|---|
| `semi-enterprise` | Semi Design enterprise workbench using the proven Feishu blue family and clear data semantics | Default reports, reviews, summaries, plans and management updates |
| `feishu-blue` | Familiar, formal, fast-scanning work platform | Reviews, plans, management updates, general reports |
| `apple-studio` | Premium minimalism driven by space and type | Executive decisions, recommendations, product strategy |
| `linear-command` | Precise technical grid and explicit topology | Architecture, workflows, Agent systems, operating models |
| `editorial-data` | Evidence-led editorial rhythm and tabular detail | Research, industry analysis, dense data narratives |
| `jade-operations` | Calm operating lanes, ownership and reuse | Operations, governance, capabilities, service flow |
| `cobalt-signal` | Controlled strategic energy and bold hierarchy | Innovation, transformation, launch and growth stories |
| `graphite-boardroom` | Dark, consequential and decision-focused | Board updates, portfolio reviews, material risk decisions |
| `signal-coral` | Human, expressive and editorially playful | Culture, campaigns, creative launches, change communication |

## Automatic selection

1. Honour an explicitly requested profile.
2. Match the dominant communication job, not isolated keywords.
3. Use audience and tone as secondary signals.
4. Prefer the more formal profile when candidates tie.
5. Default to `semi-enterprise` at low confidence.
6. Do not ask the user to choose unless comparison itself is requested.

Style selection is compiled inside the authoritative design contract. Run
`scripts/compile-design-contract.mjs` with a validated semantic brief, then inspect `style.id`,
`style.confidence` and `style.reasons`. There is no separate production entry point for style
selection. Full tokens and component variants live in `assets/styles.json`.

## Expression balance

- Restrained systems are the default for routine work.
- Bold systems require a matching communication job; do not select them merely for variety.
- A bold system still obeys the same alignment, contrast, type and content-completeness standards.
- Never mix motifs or palettes from two profiles on one board unless the user explicitly requests a hybrid.
