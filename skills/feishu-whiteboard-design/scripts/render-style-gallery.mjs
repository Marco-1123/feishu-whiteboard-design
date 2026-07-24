#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { readDesignSystem } from './design-system.mjs';

const outputIndex = process.argv.indexOf('--output');
const outputPath = outputIndex >= 0 ? process.argv[outputIndex + 1] : 'docs/style-gallery.svg';
const { catalog } = readDesignSystem();
const entries = Object.entries(catalog.styles);

const width = 2160;
const margin = 64;
const gap = 28;
const columns = 4;
const panelWidth = (width - margin * 2 - gap * (columns - 1)) / columns;
const panelHeight = 480;
const rows = Math.ceil(entries.length / columns);
const height = 150 + rows * panelHeight + (rows - 1) * gap + margin;

const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const wrapWords = (value, maxChars, maxLines = 2) => {
  const words = String(value).split(/\s+/);
  const lines = [];
  let line = '';
  for (let index = 0; index < words.length; index += 1) {
    const word = words[index];
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length <= maxChars || !line) line = candidate;
    else {
      lines.push(line);
      line = word;
      if (lines.length === maxLines - 1) {
        const remaining = words.slice(index + 1);
        for (const trailingWord of remaining) {
          const trailingCandidate = `${line} ${trailingWord}`;
          if (trailingCandidate.length > maxChars - 1) {
            line = `${line}…`;
            break;
          }
          line = trailingCandidate;
        }
        break;
      }
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines;
};
const svgTextLines = (lines, x, y, lineHeight, attrs) =>
  `<text x="${x}" y="${y}" ${attrs}>${lines.map((line, index) => `<tspan x="${x}" dy="${index === 0 ? 0 : lineHeight}">${esc(line)}</tspan>`).join('')}</text>`;
const parts = [
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
  `<rect width="${width}" height="${height}" fill="#EEF1F5"/>`,
  `<text x="${margin}" y="72" font-size="40" font-weight="700" fill="#1F2329">Feishu Whiteboard Design Systems</text>`,
  `<text x="${margin}" y="108" font-size="18" fill="#646A73">Nine complete visual languages: foundations, semantic color, components, data visualization and composition</text>`
];

entries.forEach(([id, style], index) => {
  const column = index % columns;
  const row = Math.floor(index / columns);
  const x = margin + column * (panelWidth + gap);
  const y = 150 + row * (panelHeight + gap);
  const p = style.palette;
  const titleSize = style.typography.scaleMultiplier >= 1.06 ? 27 : 24;
  parts.push(`<g transform="translate(${x} ${y})">`);
  parts.push(`<rect width="${panelWidth}" height="${panelHeight}" rx="${style.geometry.radius}" fill="${p.canvas}" stroke="${p.border}" stroke-width="2"/>`);
  parts.push(`<rect x="24" y="24" width="${panelWidth - 48}" height="72" rx="${style.geometry.radius}" fill="${id === 'graphite-boardroom' ? p.surfaceRaised : p.surface}" stroke="${p.border}"/>`);
  parts.push(`<rect x="24" y="24" width="8" height="72" rx="4" fill="${p.brand}"/>`);
  parts.push(`<text x="48" y="52" font-size="13" font-weight="700" fill="${p.brand}">${esc(style.family.toUpperCase())}</text>`);
  parts.push(`<text x="48" y="82" font-size="${titleSize}" font-weight="700" fill="${p.ink}">${esc(style.name)}</text>`);
  parts.push(svgTextLines(wrapWords(style.dna.promise, 56), 24, 125, 17, `font-size="14" fill="${p.inkSecondary}"`));

  parts.push(`<rect x="24" y="154" width="128" height="116" rx="${style.geometry.radius}" fill="${p.surface}" stroke="${p.border}"/>`);
  parts.push(`<text x="40" y="180" font-size="14" fill="${p.inkSecondary}">KEY SIGNAL</text>`);
  parts.push(`<text x="40" y="226" font-size="40" font-weight="700" fill="${p.brand}">78%</text>`);
  parts.push(`<text x="40" y="252" font-size="13" fill="${p.inkSecondary}">target progress</text>`);

  parts.push(`<rect x="166" y="154" width="${panelWidth - 190}" height="116" rx="${style.geometry.radius}" fill="${p.surfaceSubtle}" stroke="${p.border}"/>`);
  parts.push(`<text x="184" y="183" font-size="16" font-weight="650" fill="${p.ink}">Design rhythm</text>`);
  parts.push(svgTextLines(wrapWords(style.dna.rhythm, 34), 184, 207, 16, `font-size="13" fill="${p.inkSecondary}"`));
  parts.push(`<line x1="184" y1="238" x2="${panelWidth - 44}" y2="238" stroke="${p.divider}" stroke-width="2"/>`);
  parts.push(`<circle cx="200" cy="238" r="7" fill="${p.brand}"/><circle cx="${panelWidth - 66}" cy="238" r="7" fill="${p.success}"/>`);

  parts.push(`<rect x="24" y="288" width="${panelWidth - 48}" height="104" rx="${style.geometry.radius}" fill="${p.surface}" stroke="${p.border}"/>`);
  parts.push(`<text x="40" y="316" font-size="15" font-weight="650" fill="${p.ink}">Semantic palette</text>`);
  const colors = [p.brand, p.brandStrong, p.info, p.success, p.warning, p.danger, p.highlight];
  colors.forEach((color, colorIndex) => parts.push(`<rect x="${40 + colorIndex * 50}" y="336" width="38" height="30" rx="4" fill="${color}"/>`));
  parts.push(`<text x="40" y="382" font-size="12" fill="${p.inkSecondary}">structure · information · status · exception</text>`);

  parts.push(`<rect x="24" y="410" width="${panelWidth - 48}" height="42" rx="${style.geometry.radius}" fill="${p.brandSoft}"/>`);
  parts.push(`<text x="40" y="436" font-size="13" font-weight="650" fill="${id === 'graphite-boardroom' ? p.ink : p.brandStrong}">${esc(style.composition.preferredArchetypes.slice(0, 2).join('  ·  '))}</text>`);
  parts.push(`</g>`);
});

parts.push('</svg>');
fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
fs.writeFileSync(outputPath, parts.join('\n'), 'utf8');
console.log(`ok: ${entries.length} style specimens -> ${outputPath}`);
