#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { readDesignSystem, recommendComponents, selectStyle, validateIntent } from './design-system.mjs';

function arg(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const inputPath = arg('--input');
const outputPath = arg('--output');
if (!inputPath || !outputPath) {
  console.error('Usage: build-design-directive.mjs --input design-intent.json --output design-directive.md');
  process.exit(2);
}

try {
  const { foundations, components, catalog } = readDesignSystem();
  const intent = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  validateIntent(intent, catalog);
  const selection = selectStyle(intent, catalog);
  const style = selection.style;
  const densityName = intent.density ?? style.spacing.densityBias ?? 'balanced';
  const density = foundations.density[densityName];
  const type = foundations.typography.roles;
  const palette = style.palette;
  const recommended = recommendComponents(intent, style, components);

  const colorRows = foundations.semanticColorRoles
    .map((role) => `- ${role}: ${palette[role]}`)
    .join('\n');
  const typeRows = Object.entries(type)
    .map(([role, value]) => `- ${role}: ${Math.round(value.size * style.typography.scaleMultiplier)}px / ${Math.round(value.lineHeight * style.typography.scaleMultiplier)}px, weight ${role.includes('Title') || role === 'display' ? style.typography.titleWeight : value.weight}`)
    .join('\n');
  const componentRows = recommended.map(({ id, spec, styleVariant }) =>
    `- **${id}** — ${spec.purpose} Variant: ${styleVariant}. Use only when the source contains the required semantic structure.`
  ).join('\n');

  const text = `# Feishu Whiteboard Design Directive\n\n` +
`This is a visual design contract, not a content template. Preserve the complete source meaning. The native lark-whiteboard Skill owns information architecture, diagram topology, coordinates and Feishu production.\n\n` +
`## 1. Design selection\n\n` +
`- System: **${style.name}** (${selection.id})\n` +
`- Selection confidence: ${selection.confidence}\n` +
`- Selection evidence: ${selection.reasons.join(', ')}\n` +
`- Communication job: ${intent.job ?? 'general-report'}\n` +
`- Audience: ${intent.audience ?? 'internal'}\n` +
`- Tone: ${intent.tone ?? 'formal'}\n` +
`- Density: ${densityName}\n` +
`- Composition request: ${intent.composition ?? 'auto'}\n\n` +
`## 2. Design DNA\n\n` +
`- Promise: ${style.dna.promise}\n` +
`- Hierarchy: ${style.dna.hierarchy}\n` +
`- Rhythm: ${style.dna.rhythm}\n` +
`- Signature motifs: ${style.dna.signature.join('; ')}\n` +
`- Grid: ${style.composition.grid}\n` +
`- Asymmetry: ${style.composition.asymmetry}\n` +
`- Page rhythm: ${style.composition.pageRhythm}\n` +
`- Closing behavior: ${style.composition.closing}\n\n` +
`## 3. Color system\n\n${colorRows}\n\n` +
`- Peer data: ${style.dataViz.peerSeries}.\n` +
`- Exceptions: ${style.dataViz.exception}.\n` +
`- Categorical sequence: ${style.dataViz.categorical.join(', ')}.\n` +
`- Sequential scale: ${style.dataViz.sequential.join(', ')}.\n` +
`- Labels: ${style.dataViz.label}.\n` +
`- Never use color alone for status; pair it with direct text, shape or position.\n\n` +
`## 4. Typography and spacing\n\n${typeRows}\n\n` +
`- Outer margin: ${foundations.grid.outerMargin[densityName]}px; gutter: ${foundations.grid.gutter[densityName]}px; region gap: ${foundations.grid.regionGap[densityName]}px.\n` +
`- Panel padding: ${style.spacing.panelPadding}px; internal gap: ${style.spacing.internalGap}px; title/subtitle gap: ${foundations.spacing.titleSubtitleGap}px.\n` +
`- Target ${density.regions[0]}-${density.regions[1]} major regions. Use ${density.columnBias} columns as a bias, not a forced grid.\n` +
`- Keep at least ${foundations.spacing.textToEdgeMinimum}px from text to container edge and ${foundations.spacing.textToRuleMinimum}px from text to rules.\n` +
`- Wrap on semantic boundaries. Never shrink body text below ${foundations.medium.minimumReadableBodyPx}px.\n\n` +
`## 5. Geometry and component language\n\n` +
`- Radius: ${style.geometry.radius}px; border: ${style.geometry.border}; connector: ${style.geometry.connector}.\n` +
`- Enclosure: ${style.geometry.enclosure}; rule character: ${style.geometry.rule}.\n` +
`- Candidate components (not mandatory modules):\n${componentRows}\n` +
`- Choose visual grammar from meaning. Metrics require measurements, progress requires a denominator, trends require ordered observations, and a variance bridge requires a start, signed contributors and an end.\n\n` +
`## 6. Composition behavior\n\n` +
`- Build one coherent overview from content-shaped regions; do not convert every section into a full-width row.\n` +
`- Use both axes. Short modules share a row; dense modules receive more area; related evidence stays near the claim it supports.\n` +
`- Vary grammar by meaning: narrative field, metric, chart, table, matrix, lane, topology, sequence or evidence rail.\n` +
`- Do not create empty cells, stretched one-line bars, a narrow closing strip or a needlessly long canvas.\n` +
`- Preserve important information by recomposing, nesting or widening. Never delete evidence to satisfy a visual ratio.\n\n` +
`## 7. Style-specific prohibitions\n\n${style.avoid.map((item) => `- ${item}`).join('\n')}\n\n` +
`## 8. Feishu production and quality gate\n\n` +
`- Use native editable text and shapes. Use solid colors only; forbid ${foundations.medium.forbiddenEffects.join(', ')}.\n` +
`- Attach directional connectors to node boundaries and preserve a clear reading path.\n` +
`- Render and inspect locally, write to Feishu, query the live board back, and inspect the exported image.\n` +
`- Reject text overflow, clipping, text on rules, accidental overlap, misaligned peers, unjustified whitespace, weak page closure, meaningless color variation and content loss.\n`;

  fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
  fs.writeFileSync(outputPath, text, 'utf8');
  console.log(`ok: ${style.name} (${selection.confidence}) directive -> ${outputPath}`);
} catch (error) {
  console.error(error.message);
  process.exit(2);
}
