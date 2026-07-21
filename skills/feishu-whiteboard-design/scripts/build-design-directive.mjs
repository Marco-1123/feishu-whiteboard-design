#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.resolve(here, '..');

function arg(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

const inputPath = arg('--input');
const outputPath = arg('--output');
if (!inputPath || !outputPath) {
  console.error('Usage: build-design-directive.mjs --input design-intent.json --output design-directive.md');
  process.exit(2);
}

const catalog = JSON.parse(fs.readFileSync(path.join(skillDir, 'assets', 'styles.json'), 'utf8'));
const intent = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
const style = catalog.styles[intent.style];
if (!style) {
  console.error(`Unknown style: ${intent.style}. Choose one of: ${Object.keys(catalog.styles).join(', ')}`);
  process.exit(2);
}

const allowedDensity = new Set(['airy', 'balanced', 'compact']);
const density = intent.density ?? 'balanced';
if (!allowedDensity.has(density)) {
  console.error(`Invalid density: ${density}`);
  process.exit(2);
}

const composition = intent.composition ?? 'auto';
const audience = intent.audience ?? 'internal';
const tone = intent.tone ?? 'formal';
const p = style.palette;

const text = `# Visual Design Directive\n\n` +
`This directive controls visual language only. Preserve the complete source meaning and let the native lark-whiteboard workflow choose the information architecture and rendering route.\n\n` +
`## Direction\n\n` +
`- Style: **${style.name}** (${intent.style})\n` +
`- Audience: ${audience}\n- Tone: ${tone}\n- Density: ${density}\n- Composition bias: ${composition}\n` +
`- Geometry: ${style.geometry}\n` +
`- Motifs: ${style.motifs.join('; ')}\n\n` +
`## Color roles\n\n` +
`- Canvas: ${p.canvas}\n- Surface: ${p.surface}\n- Alternate surface: ${p.surfaceAlt}\n` +
`- Primary ink: ${p.ink}\n- Secondary text: ${p.muted}\n- Rules and borders: ${p.line}\n` +
`- Primary structure: ${p.primary}\n- Secondary structure: ${p.secondary}\n` +
`- Positive status: ${p.positive}\n- Warning or unresolved status: ${p.warning}\n\n` +
`Color semantics: ${style.dataRule}\n\n` +
`## Composition requirements\n\n` +
`- Build a coherent overview from 2-5 major regions; nest supporting detail instead of stacking every topic as a full-width row.\n` +
`- Use both horizontal and vertical space. Let content-rich regions span more area and short regions share a row.\n` +
`- Select visual grammar by meaning: metrics, trends, matrices, lanes, timelines, connected flows, tables or narrative fields.\n` +
`- Do not repeat one card pattern across the page. Do not create empty grid cells or narrow closing strips.\n` +
`- Preserve important information. Expand or recompose rather than shrinking type or deleting content.\n\n` +
`## Production requirements\n\n` +
`Use native editable Feishu shapes and the lark-whiteboard route appropriate to the diagram. Apply solid colors only; no gradients, filters, blur or opacity. Keep body text at least 16px, wrap by meaning, and connect arrows to node boundaries. Render and inspect locally, write to Feishu, query the live board back, and correct overflow, clipping, overlap, weak alignment, unjustified whitespace and unbalanced page weight before delivery.\n`;

fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
fs.writeFileSync(outputPath, text, 'utf8');
console.log(`ok: ${style.name} directive -> ${outputPath}`);

